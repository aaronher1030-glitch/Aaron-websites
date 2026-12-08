import {
  currentUser,
  groupPayload,
  json,
  readJson,
  unauthorized,
  type GroupRow,
} from "../_shared";
import type { PagesFunction } from "../_types";

export const onRequestPost: PagesFunction = async ({ request, env }) => {
  const db = env.DB;
  if (!db) return unauthorized();

  const user = await currentUser(request, env, db);
  if (!user) return unauthorized();

  const body = await readJson(request);
  const raw = (body as { code?: unknown } | null)?.code;
  const code = typeof raw === "string" ? raw.trim().toUpperCase().replace(/[^A-Z0-9]/g, "") : "";

  if (code.length !== 6) {
    return json({ error: "bad_request", message: "Enter the six-character group code." }, 400);
  }

  const group = await db
    .prepare(
      `SELECT g.id, g.name, g.join_code, g.owner_id, g.created_at,
         (SELECT COUNT(*) FROM group_members x WHERE x.group_id = g.id) AS member_count
       FROM groups g
       WHERE g.join_code = ?`,
    )
    .bind(code)
    .first<GroupRow>();

  if (!group) {
    return json({ error: "not_found", message: "No group uses that code." }, 404);
  }

  const membership = await db
    .prepare("SELECT role FROM group_members WHERE group_id = ? AND user_id = ?")
    .bind(group.id, user.id)
    .first<{ role: string }>();

  if (!membership) {
    await db
      .prepare(
        "INSERT INTO group_members (group_id, user_id, role, joined_at) VALUES (?, ?, 'member', ?)",
      )
      .bind(group.id, user.id, Date.now())
      .run();
  }

  const count = await db
    .prepare("SELECT COUNT(*) AS count FROM group_members WHERE group_id = ?")
    .bind(group.id)
    .first<{ count: number }>();

  return json({
    group: {
      ...groupPayload({ ...group, member_count: count?.count ?? group.member_count ?? 0 }),
      role: membership?.role === "owner" ? "owner" : "member",
    },
    alreadyMember: Boolean(membership),
  });
};
