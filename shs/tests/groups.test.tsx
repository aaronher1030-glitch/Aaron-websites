import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { AuthProvider } from "../src/auth";
import GroupPage from "../src/pages/GroupPage";
import Groups from "../src/pages/Groups";
import { StoreProvider } from "../src/store";

function json(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json" },
  });
}

const user = {
  id: "u_1",
  name: "Ana Reyes",
  email: "ana@example.com",
  picture: null,
};

const summary = {
  seen: 120,
  answered: 200,
  correct: 120,
  accuracy: 60,
  streak: 4,
  lastActiveAt: Date.now(),
  subjects: {
    genmath: { seen: 30, answered: 50, correct: 30, accuracy: 60 },
    stats: { seen: 30, answered: 50, correct: 30, accuracy: 60 },
    gensci: { seen: 30, answered: 50, correct: 30, accuracy: 60 },
    chem: { seen: 30, answered: 50, correct: 30, accuracy: 60 },
  },
};

function renderPage(node: React.ReactNode, path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <StoreProvider>
        <AuthProvider>{node}</AuthProvider>
      </StoreProvider>
    </MemoryRouter>,
  );
}

beforeEach(() => {
  window.localStorage.clear();
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("study groups", () => {
  it("keeps the guest route honest when accounts are off", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => json({ user: null, configured: false })),
    );

    renderPage(<Groups />, "/groups");

    expect(
      await screen.findByRole("heading", { name: "Sign in to open a group board" }),
    ).toBeTruthy();
    expect(screen.getByText(/Sign-in is not configured/i)).toBeTruthy();
    expect(screen.getByText(/Everything else still works/i)).toBeTruthy();
  });

  it("asks a guest to sign in before showing a board", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => json({ user: null, configured: true })),
    );

    renderPage(
      <Routes>
        <Route path="/groups/:groupId" element={<GroupPage />} />
      </Routes>,
      "/groups/g_1",
    );

    expect(
      await screen.findByRole("heading", { name: "Sign in to see this board" }),
    ).toBeTruthy();
    expect(screen.getByRole("button", { name: /Continue with Google/i })).toBeTruthy();
  });

  it("renders the group totals without exposing answers", async () => {
    const fetchMock = vi.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
      const url = String(input);
      if (url === "/api/me") return json({ user, configured: true });
      if (url === "/api/progress" && init?.method === "PUT") {
        return json({ ok: true, summary });
      }
      if (url === "/api/progress") return json({ progress: null });
      if (url === "/api/groups/g_1") {
        return json({
          group: {
            id: "g_1",
            name: "STEM A",
            joinCode: "ABC123",
            ownerId: user.id,
            createdAt: Date.now(),
            role: "owner",
            memberCount: 1,
          },
          members: [
            {
              id: user.id,
              name: user.name,
              picture: null,
              role: "owner",
              joinedAt: Date.now(),
              isYou: true,
              updatedAt: Date.now(),
              summary,
            },
          ],
        });
      }
      throw new Error(`Unexpected request: ${url}`);
    });
    vi.stubGlobal("fetch", fetchMock);

    renderPage(
      <Routes>
        <Route path="/groups/:groupId" element={<GroupPage />} />
      </Routes>,
      "/groups/g_1",
    );

    expect(await screen.findByRole("heading", { name: "STEM A" })).toBeTruthy();
    expect(await screen.findByText("Ana Reyes")).toBeTruthy();
    expect(screen.getByText("60%")).toBeTruthy();
    expect(screen.getByText("ABC123")).toBeTruthy();
    expect(screen.getByText(/Individual\s+answers and email addresses stay private/i)).toBeTruthy();
  });
});
