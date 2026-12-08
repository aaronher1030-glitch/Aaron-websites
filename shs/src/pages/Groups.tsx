import { useCallback, useEffect, useState, type FormEvent } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useAuth } from "../auth";
import { PageMeta } from "../components/PageMeta";
import { SignInPanel } from "../components/SignInPanel";
import {
  ApiError,
  createGroup,
  joinGroup,
  listGroups,
  type GroupSummary,
} from "../lib/api";

function describe(error: unknown): string {
  if (error instanceof ApiError) return error.message;
  return "Something went wrong. Try again.";
}

function authMessage(value: string | null): string | null {
  if (value === "denied") return "Google sign-in was cancelled. You can try again or keep using guest mode.";
  if (value === "failed") return "Sign-in did not finish. Try again in a moment.";
  return null;
}

export default function Groups() {
  const { user, configured, ready } = useAuth();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const notice = authMessage(params.get("auth"));

  const [groups, setGroups] = useState<GroupSummary[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState<"create" | "join" | null>(null);

  const refresh = useCallback(async () => {
    if (!user) {
      setGroups([]);
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const data = await listGroups();
      setGroups(data.groups);
    } catch (cause) {
      setError(describe(cause));
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  async function handleCreate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = name.replace(/\s+/g, " ").trim();
    if (trimmed.length < 2) {
      setError("Give the group a name first.");
      return;
    }
    setBusy("create");
    setError(null);
    try {
      const { group } = await createGroup(trimmed);
      navigate(`/groups/${group.id}`);
    } catch (cause) {
      setError(describe(cause));
      setBusy(null);
    }
  }

  async function handleJoin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const normalised = code.trim().toUpperCase().replace(/[^A-Z0-9]/g, "");
    if (normalised.length !== 6) {
      setError("The group code is six letters or numbers.");
      return;
    }
    setBusy("join");
    setError(null);
    try {
      const { group } = await joinGroup(normalised);
      navigate(`/groups/${group.id}`);
    } catch (cause) {
      setError(describe(cause));
      setBusy(null);
    }
  }

  return (
    <>
      <PageMeta
        title="Study groups"
        description="Join a class study group, share a six-character code, and see how everyone's review is going."
        path="/groups"
      />

      <header className="page-head">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Groups</span>
        </nav>
        <p className="eyebrow">Optional &middot; only if you want it</p>
        <h1>Study groups</h1>
        <p className="page-lede">
          One shared board for your class or barkada: who has seen what, who is
          accurate, and who needs a nudge. No chat, no pressure, no individual
          answers on display.
        </p>
      </header>

      {notice && (
        <p className="cloud-error" role="status">
          {notice}
        </p>
      )}
      {error && (
        <p className="cloud-error" role="alert">
          {error}
        </p>
      )}

      {!ready ? (
        <p className="panel panel-empty">Checking your account&hellip;</p>
      ) : !user ? (
        <div className="groups-gate">
          <section className="panel cloud-gate">
            <p className="eyebrow">Google sign-in</p>
            <h2>Sign in to open a group board</h2>
            <p>
              The lessons, questions, and progress page stay free without an
              account. Groups need a sign-in so classmates know whose board is
              whose.
            </p>
            <SignInPanel returnTo="/groups" />
          </section>

          <section className="panel group-how">
            <h2>How a group works</h2>
            <ol className="group-steps">
              <li>
                <strong>One person creates it.</strong> They get a six-character
                code and send it to the group.
              </li>
              <li>
                <strong>Everyone joins with the code.</strong> Signing in merges
                the progress already saved in each browser.
              </li>
              <li>
                <strong>The board updates as you study.</strong> It shows
                questions seen, accuracy, streak, last active, and subject
                coverage.
              </li>
            </ol>
            <p className="cloud-fine">
              Not ready to sign in?{" "}
              <Link className="text-link" to="/practice">
                Practice as a guest
              </Link>{" "}
              or read more in <Link to="/about">About</Link>.
            </p>
          </section>
        </div>
      ) : (
        <div className="groups-layout">
          <section className="panel groups-main">
            <div className="panel-head">
              <h2>Your groups</h2>
              <button
                type="button"
                className="text-button"
                onClick={() => void refresh()}
                disabled={loading}
              >
                {loading ? "Refreshing\u2026" : "Refresh"}
              </button>
            </div>

            {loading && groups.length === 0 ? (
              <p className="panel-empty">Loading your groups&hellip;</p>
            ) : groups.length === 0 ? (
              <div className="group-empty">
                <p>
                  You are not in a group yet. Create one for your section, or
                  ask a classmate for their six-character code.
                </p>
              </div>
            ) : (
              <ul className="group-list">
                {groups.map((group) => (
                  <li key={group.id}>
                    <Link className="group-row" to={`/groups/${group.id}`}>
                      <span className="group-row-main">
                        <span className="group-row-name">{group.name}</span>
                        <span className="group-row-meta">
                          {group.memberCount} member
                          {group.memberCount === 1 ? "" : "s"} &middot;{" "}
                          {group.role === "owner" ? "You created it" : "Member"}
                        </span>
                      </span>
                      <span className="group-row-code" aria-label={`Code ${group.joinCode}`}>
                        {group.joinCode}
                      </span>
                      <span className="group-row-arrow" aria-hidden="true">
                        &rarr;
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}

            <p className="cloud-fine groups-privacy">
              Members see your name, picture, questions seen, accuracy, streak,
              last active, and per-subject coverage. They never see your email or
              which answer you picked.
            </p>
          </section>

          <div className="groups-side">
            <section className="panel">
              <h2>Join with a code</h2>
              <p className="cloud-fine">
                Six characters, no spaces. Case does not matter.
              </p>
              <form className="stack-form" onSubmit={handleJoin}>
                <label className="field">
                  <span>Group code</span>
                  <input
                    className="code-input"
                    value={code}
                    onChange={(event) => setCode(event.target.value.toUpperCase())}
                    maxLength={6}
                    inputMode="text"
                    autoCapitalize="characters"
                    autoComplete="off"
                    spellCheck={false}
                    placeholder="ABC123"
                    required
                  />
                </label>
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={busy !== null}
                >
                  {busy === "join" ? "Joining\u2026" : "Join group"}
                </button>
              </form>
            </section>

            <section className="panel">
              <h2>Create a group</h2>
              <p className="cloud-fine">
                For a section, a study circle, or just the people you review with.
              </p>
              <form className="stack-form" onSubmit={handleCreate}>
                <label className="field">
                  <span>Group name</span>
                  <input
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    maxLength={60}
                    placeholder="e.g. Grade 12 STEM A"
                    required
                  />
                </label>
                <button
                  type="submit"
                  className="btn btn-ghost"
                  disabled={busy !== null}
                >
                  {busy === "create" ? "Creating\u2026" : "Create group"}
                </button>
              </form>
            </section>
          </div>
        </div>
      )}

      {ready && !configured && (
        <section className="panel cloud-band">
          <div>
            <p className="eyebrow">Guest mode</p>
            <h2>Everything else still works</h2>
            <p>
              This copy does not have accounts switched on. Lessons and practice
              questions are fully usable, and progress stays in this browser.
            </p>
          </div>
          <div className="cloud-band-actions">
            <Link className="btn btn-primary" to="/practice">
              Start practicing
            </Link>
            <Link className="btn btn-ghost" to="/progress">
              See progress
            </Link>
          </div>
        </section>
      )}
    </>
  );
}
