import type { Attempt, Drill, SubjectId } from "../data/types";

export interface ApiUser {
  id: string;
  name: string;
  email: string;
  picture: string | null;
}

export interface CloudProgress {
  attempts: Attempt[];
  drills: Drill[];
  createdAt: number;
  /** Minutes east of UTC, so the group board uses the learner's local day. */
  tzOffset?: number;
}

export interface SubjectSummary {
  seen: number;
  answered: number;
  correct: number;
  accuracy: number;
}

export interface ProgressSummary {
  seen: number;
  answered: number;
  correct: number;
  accuracy: number;
  streak: number;
  lastActiveAt: number;
  subjects: Record<SubjectId, SubjectSummary>;
}

export interface GroupSummary {
  id: string;
  name: string;
  joinCode: string;
  ownerId: string;
  createdAt: number;
  role: "owner" | "member";
  memberCount: number;
}

export interface GroupMember {
  id: string;
  name: string;
  picture: string | null;
  role: "owner" | "member";
  joinedAt: number;
  isYou: boolean;
  updatedAt: number | null;
  summary: ProgressSummary;
}

export interface GroupDetail {
  group: GroupSummary;
  members: GroupMember[];
}

export class ApiError extends Error {
  status: number;
  code: string;

  constructor(message: string, status: number, code = "request_failed") {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.code = code;
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  let response: Response;
  try {
    response = await fetch(path, {
      credentials: "same-origin",
      ...init,
    });
  } catch (error) {
    if (error instanceof DOMException && error.name === "AbortError") throw error;
    throw new ApiError("The server could not be reached.", 0, "network");
  }

  const text = await response.text();
  let data: unknown = null;
  if (text.length > 0) {
    try {
      data = JSON.parse(text);
    } catch {
      data = null;
    }
  }

  if (!response.ok) {
    const code = isRecord(data) && typeof data.error === "string" ? data.error : "request_failed";
    const message =
      isRecord(data) && typeof data.message === "string"
        ? data.message
        : response.status === 401
          ? "Sign in first."
          : "Something went wrong. Try again.";
    throw new ApiError(message, response.status, code);
  }

  return data as T;
}

export async function getMe(): Promise<{ user: ApiUser | null; configured: boolean }> {
  return request<{ user: ApiUser | null; configured: boolean }>("/api/me");
}

export async function logout(): Promise<void> {
  await request<{ ok: boolean }>("/api/auth/logout", { method: "POST" });
}

export async function getCloudProgress(): Promise<{ progress: CloudProgress | null }> {
  return request<{ progress: CloudProgress | null }>("/api/progress");
}

export async function saveCloudProgress(
  payload: CloudProgress,
  signal?: AbortSignal,
): Promise<{ ok: boolean; summary: ProgressSummary }> {
  return request<{ ok: boolean; summary: ProgressSummary }>("/api/progress", {
    method: "PUT",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(payload),
    signal,
  });
}

export async function listGroups(): Promise<{ groups: GroupSummary[] }> {
  return request<{ groups: GroupSummary[] }>("/api/groups");
}

export async function createGroup(name: string): Promise<{ group: GroupSummary }> {
  return request<{ group: GroupSummary }>("/api/groups", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ name }),
  });
}

export async function joinGroup(
  code: string,
): Promise<{ group: GroupSummary; alreadyMember: boolean }> {
  return request<{ group: GroupSummary; alreadyMember: boolean }>("/api/groups/join", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ code }),
  });
}

export async function getGroup(groupId: string): Promise<GroupDetail> {
  return request<GroupDetail>(`/api/groups/${encodeURIComponent(groupId)}`);
}

export async function leaveGroup(
  groupId: string,
): Promise<{ ok: boolean; deleted: boolean }> {
  return request<{ ok: boolean; deleted: boolean }>(
    `/api/groups/${encodeURIComponent(groupId)}`,
    { method: "DELETE" },
  );
}
