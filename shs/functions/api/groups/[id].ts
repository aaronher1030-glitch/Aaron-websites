import {
  currentUser,
  groupPayload,
  json,
  notFound,
  parseSummary,
  unauthorized,
  type GroupMemberRow,
  type GroupRow,
} from "../_shared";
import type { Env, PagesFunction } from "../_types";
import type { D1Database } from "../_types";

async function loadGroup(db: D1Database, groupId: string) {
  return db
    .prepare(
      `SELECT g.id, g.name, g.join_code, g.owner_id, g.created_at,
         (SELECT COUNT(*) FROM group_members x WHERE x.group_id = g.id) AS member_count
       FROM groups g
       WHERE g.id = ?`,
    )
    .bind(groupId)
    .first<GroupRow>();
}

export const onRequestGet: PagesFunction<Env, "id"> = async ({ request, env, params }) => {
  const db = env.DB;
  if (!db) return unauthorized();

  const user = await currentUser(request, env, db);
  if (!user) return unauthorized();

  const group = await loadGroup(db, params.id);
  if (!group) return notFound("That group does not exist.");

  const membership = await db
    .prepare("SELECT role FROM group_members WHERE group_id = ? AND user_id = ?")
    .bind(group.id, user.id)
    .first<{ role: string }>();

  if (!membership) {
    return notFound("That group does not exist, or you are not a member.");
  }

  const result = await db
    .prepare(
      `SELECT u.id, u.name, u.picture, m.role, m.joined_at, p.summary, p.updated_at
       FROM group_members m
       JOIN users u ON u.id = m.user_id
       LEFT JOIN progress p ON p.user_id = u.id
       WHERE m.group_id = ?
       ORDER BY m.joined_at ASC`,
    )
    .bind(group.id)
    .all<GroupMemberRow>();

  const members = (result.results ?? []).map((row) => ({
    id: row.id,
    name: row.name,
    picture: row.picture,
    role: row.role === "owner" ? "owner" : "member",
    joinedAt: row.joined_at,
    isYou: row.id === user.id,
    updatedAt: row.updated_at,
    summary: parseSummary(row.summary),
  }));

  const groupWithRole = await db
    .prepare(
      `SELECT g.id, g.name, g.join_code, g.owner_id, g.created_at, m.role,
         (SELECT COUNT(*) FROM group_members x WHERE x.group_id = g.id) AS member_count
       FROM groups g
       JOIN group_members m ON m.group_id = g.id AND m.user_id = ?
       WHERE g.id = ?`,
    )
    .bind(user.id, group.id)
    .first<GroupRow>();

  return json({
    group: groupPayload(groupWithRole ?? { ...group, role: membership.role }),
    members,
  });
};

export const onRequestDelete: PagesFunction<Env, "id"> = async ({ request, env, params }) => {
  const db = env.DB;
  if (!db) return unauthorized();

  const user = await currentUser(request, env, db);
  if (!user) return unauthorized();

  const group = await loadGroup(db, params.id);
  if (!group) return notFound("That group does not exist.");

  const membership = await db
    .prepare("SELECT role FROM group_members WHERE group_id = ? AND user_id = ?")
    .bind(group.id, user.id)
    .first<{ role: string }>();

  if (!membership) {
    return notFound("That group does not exist, or you are not a member.");
  }

  if (membership.role === "owner") {
    const next = await db
      .prepare(
        `SELECT user_id FROM group_members
         WHERE group_id = ? AND user_id != ?
         ORDER BY joined_at ASC
         LIMIT 1`,
      )
      .bind(group.id, user.id)
      .first<{ user_id: string }>();

    if (next) {
      await db.batch([
        db.prepare("UPDATE groups SET owner_id = ? WHERE id = ?").bind(next.user_id, group.id),
        db
          .prepare("UPDATE group_members SET role = 'owner' WHERE group_id = ? AND user_id = ?")
          .bind(group.id, next.user_id),
        db
          .prepare("DELETE FROM group_members WHERE group_id = ? AND user_id = ?")
          .bind(group.id, user.id),
      ]);
      return json({ ok: true, deleted: false });
    }

    await db.batch([
      db.prepare("DELETE FROM group_members WHERE group_id = ?").bind(group.id),
      db.prepare("DELETE FROM groups WHERE id = ?").bind(group.id),
    ]);
    return json({ ok: true, deleted: true });
  }

  await db
    .prepare("DELETE FROM group_members WHERE group_id = ? AND user_id = ?")
    .bind(group.id, user.id)
    .run();

  return json({ ok: true, deleted: false });
};
