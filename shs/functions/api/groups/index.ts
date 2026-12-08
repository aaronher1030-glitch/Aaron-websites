import {
  cleanName,
  currentUser,
  groupPayload,
  json,
  randomCode,
  randomToken,
  readJson,
  unauthorized,
  type GroupRow,
} from "../_shared";
import type { PagesFunction } from "../_types";

export const onRequestGet: PagesFunction = async ({ request, env }) => {
  const db = env.DB;
  if (!db) return unauthorized();

  const user = await currentUser(request, env, db);
  if (!user) return unauthorized();

  const result = await db
    .prepare(
      `SELECT g.id, g.name, g.join_code, g.owner_id, g.created_at, m.role,
         (SELECT COUNT(*) FROM group_members x WHERE x.group_id = g.id) AS member_count
       FROM groups g
       JOIN group_members m ON m.group_id = g.id
       WHERE m.user_id = ?
       ORDER BY g.created_at DESC`,
    )
    .bind(user.id)
    .all<GroupRow>();

  return json({ groups: (result.results ?? []).map(groupPayload) });
};

export const onRequestPost: PagesFunction = async ({ request, env }) => {
  const db = env.DB;
  if (!db) return unauthorized();

  const user = await currentUser(request, env, db);
  if (!user) return unauthorized();

  const body = await readJson(request);
  const name = cleanName((body as { name?: unknown } | null)?.name, 60);
  if (name.length < 2) {
    return json({ error: "bad_request", message: "Give the group a name first." }, 400);
  }

  const now = Date.now();

  for (let attempt = 0; attempt < 5; attempt += 1) {
    const code = randomCode();
    const groupId = `g_${randomToken(9)}`;
    try {
      await db.batch([
        db
          .prepare(
            "INSERT INTO groups (id, name, join_code, owner_id, created_at) VALUES (?, ?, ?, ?, ?)",
          )
          .bind(groupId, name, code, user.id, now),
        db
          .prepare(
            "INSERT INTO group_members (group_id, user_id, role, joined_at) VALUES (?, ?, 'owner', ?)",
          )
          .bind(groupId, user.id, now),
      ]);
    } catch {
      continue;
    }

    return json(
      {
        group: {
          id: groupId,
          name,
          joinCode: code,
          ownerId: user.id,
          createdAt: now,
          role: "owner",
          memberCount: 1,
        },
      },
      201,
    );
  }

  return json(
    { error: "code_collision", message: "Could not make a join code. Try again." },
    500,
  );
};
