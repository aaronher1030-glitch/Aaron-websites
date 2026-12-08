import { useCallback, useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useAuth } from "../auth";
import { Avatar } from "../components/Avatar";
import { CopyButton } from "../components/CopyButton";
import { EmptyState } from "../components/EmptyState";
import { PageMeta } from "../components/PageMeta";
import { SignInPanel } from "../components/SignInPanel";
import { QUESTIONS, SUBJECTS, questionsForSubject } from "../data/curriculum";
import {
  ApiError,
  getGroup,
  leaveGroup,
  type GroupDetail,
  type GroupMember,
} from "../lib/api";

type LoadState =
  | "waiting"
  | "loading"
  | "ready"
  | "signed-out"
  | "missing"
  | "error";

function describe(error: unknown): string {
  if (error instanceof ApiError) return error.message;
  return "Could not reach the server. Try again.";
}

function relativeTime(timestamp: number): string {
  if (!timestamp) return "No answers yet";
  const minutes = Math.floor(Math.max(0, Date.now() - timestamp) / 60000);
  if (minutes < 1) return "Active just now";
  if (minutes < 60) return `Active ${minutes} min ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `Active ${hours} hr ago`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `Active ${days} day${days === 1 ? "" : "s"} ago`;
  return `Active ${new Date(timestamp).toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
  })}`;
}

function MemberCard({ member }: { member: GroupMember }) {
  const summary = member.summary;

  return (
    <li className="board-card">
      <div className="board-person">
        <Avatar name={member.name} url={member.picture} size={38} />
        <div className="board-id">
          <span className="board-name">
            {member.name}
            {member.isYou && <span className="you-tag">You</span>}
            {member.role === "owner" && <span className="owner-tag">Owner</span>}
          </span>
          <span className="board-meta">
            {relativeTime(summary.lastActiveAt)} &middot; {summary.streak} day
            streak
          </span>
        </div>
        <div className="board-score">
          <strong>{summary.accuracy}%</strong>
          <span>
            {summary.seen} seen &middot; {summary.answered} answers
          </span>
        </div>
      </div>
      <div className="board-subjects" aria-label={`Subject coverage for ${member.name}`}>
        {SUBJECTS.map((subject) => {
          const stats = summary.subjects[subject.id];
          const total = questionsForSubject(subject.id).length;
          return (
            <span
              className="coverage-pill"
              key={subject.id}
              title={`${subject.name}: ${stats.seen} of ${total} questions seen`}
            >
              <span className="coverage-sigil">{subject.sigil}</span>
              <span>
                {stats.seen}/{total}
              </span>
            </span>
          );
        })}
      </div>
    </li>
  );
}

export default function GroupPage() {
  const { groupId } = useParams();
  const { user, configured, ready, syncNow } = useAuth();
  const navigate = useNavigate();
  const [detail, setDetail] = useState<GroupDetail | null>(null);
  const [status, setStatus] = useState<LoadState>("waiting");
  const [error, setError] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);
  const [leaving, setLeaving] = useState(false);

  const load = useCallback(async () => {
    if (!groupId) {
      setStatus("missing");
      return;
    }
    const data = await getGroup(groupId);
    setDetail(data);
    setStatus("ready");
  }, [groupId]);

  function classify(cause: unknown) {
    if (cause instanceof ApiError && cause.status === 404) {
      setStatus("missing");
      return;
    }
    if (cause instanceof ApiError && cause.status === 401) {
      setStatus("signed-out");
      return;
    }
    setStatus("error");
    setError(describe(cause));
  }

  useEffect(() => {
    if (!ready) {
      setStatus("waiting");
      return;
    }
    if (!user) {
      setDetail(null);
      setStatus("signed-out");
      return;
    }

    let alive = true;
    setDetail(null);
    setStatus("loading");
    setError(null);

    load()
      .catch((cause) => {
        if (alive) classify(cause);
      });

    return () => {
      alive = false;
    };
    // `classify` and `load` are stable enough for this one request; the inputs
    // that matter are the signed-in user and the route.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready, user, groupId, load]);

  async function refresh() {
    setRefreshing(true);
    setError(null);
    try {
      // Make sure the board reads this browser's latest answers.
      await syncNow().catch(() => undefined);
      await load();
    } catch (cause) {
      classify(cause);
    } finally {
      setRefreshing(false);
    }
  }

  async function leave() {
    if (!detail) return;
    const group = detail.group;
    const message =
      group.role === "owner"
        ? group.memberCount <= 1
          ? "You are the last member. Leaving deletes this group and its board. Continue?"
          : "You created this group. Ownership passes to the member who joined earliest. Leave anyway?"
        : `Leave "${group.name}"? You can rejoin later with the same code.`;
    if (!window.confirm(message)) return;

    setLeaving(true);
    setError(null);
    try {
      await leaveGroup(group.id);
      navigate("/groups");
    } catch (cause) {
      setError(describe(cause));
      setLeaving(false);
    }
  }

  if (status === "waiting" || (status === "loading" && !detail)) {
    return (
      <>
        <PageMeta title="Study group" description="A shared study group board." path="/groups" />
        <p className="panel panel-empty">Opening the group board&hellip;</p>
      </>
    );
  }

  if (status === "signed-out") {
    return (
      <>
        <PageMeta title="Study group" description="A shared study group board." path="/groups" />
        <header className="page-head">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link to="/groups">Groups</Link>
          </nav>
          <p className="eyebrow">Study group</p>
          <h1>Sign in to see this board</h1>
          <p className="page-lede">
            Group boards are visible only to their members. Signing in also keeps
            the progress already saved in this browser.
          </p>
        </header>
        <section className="panel cloud-gate">
          <SignInPanel returnTo={groupId ? `/groups/${groupId}` : "/groups"} />
          {!configured && (
            <p className="cloud-fine">
              Accounts are not switched on for this copy of the site. You can
              still <Link className="text-link" to="/practice">practice as a guest</Link>.
            </p>
          )}
        </section>
      </>
    );
  }

  if (status === "missing" || !detail) {
    return (
      <>
        <PageMeta title="Group not found" description="This study group is not available." path="/groups" />
        <EmptyState
          title="This group is not available"
          action={
            <Link className="btn btn-primary" to="/groups">
              Back to groups
            </Link>
          }
        >
          <p>
            The code may have changed, the group may have been deleted, or your
            account may no longer be a member.
          </p>
        </EmptyState>
      </>
    );
  }

  if (status === "error") {
    return (
      <>
        <PageMeta title="Study group" description="A shared study group board." path="/groups" />
        <header className="page-head">
          <p className="eyebrow">Study group</p>
          <h1>Could not open the board</h1>
        </header>
        <section className="panel">
          <p className="cloud-error" role="alert">
            {error ?? "Try again in a moment."}
          </p>
          <div className="group-error-actions">
            <button type="button" className="btn btn-primary" onClick={() => void refresh()}>
              Try again
            </button>
            <Link className="btn btn-ghost" to="/groups">
              Back to groups
            </Link>
          </div>
        </section>
      </>
    );
  }

  const group = detail.group;
  const memberLabel = `${group.memberCount} member${group.memberCount === 1 ? "" : "s"}`;

  return (
    <>
      <PageMeta
        title={`${group.name} · Study group`}
        description={`Progress board for ${group.name}: questions seen, accuracy, and subject coverage.`}
        path={`/groups/${group.id}`}
      />

      <header className="page-head group-head">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span aria-hidden="true">/</span>
          <Link to="/groups">Groups</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{group.name}</span>
        </nav>
        <p className="eyebrow">Study group</p>
        <h1>{group.name}</h1>
        <div className="group-code-row">
          <span className="group-code">
            <span>Join code</span>
            <strong>{group.joinCode}</strong>
          </span>
          <CopyButton value={group.joinCode} />
          <span className="group-meta">
            {memberLabel} &middot; {group.role === "owner" ? "You created it" : "You are a member"}
          </span>
        </div>
        <p className="page-lede">
          Share the code with classmates. Each person signs in, joins once, and
          their board fills in as they review.
        </p>
      </header>

      {error && (
        <p className="cloud-error" role="alert">
          {error}
        </p>
      )}

      <div className="group-layout">
        <section className="panel board-panel">
          <div className="panel-head">
            <div>
              <h2>Group board</h2>
              <p className="panel-note">
                {memberLabel} &middot; {QUESTIONS.length} questions in the bank
              </p>
            </div>
            <button
              type="button"
              className="text-button"
              onClick={() => void refresh()}
              disabled={refreshing}
            >
              {refreshing ? "Refreshing\u2026" : "Refresh"}
            </button>
          </div>

          <ul className="board-list">
            {detail.members.map((member) => (
              <MemberCard key={member.id} member={member} />
            ))}
          </ul>

          <p className="cloud-fine board-note">
            Totals refresh when each member&rsquo;s browser saves. Individual
            answers and email addresses stay private.
          </p>
        </section>

        <aside className="group-side">
          <section className="panel">
            <h2>Reading the board</h2>
            <ul className="cloud-list cloud-list-tight">
              <li>
                <strong>Seen</strong> counts distinct questions attempted. A
                question answered twice counts once.
              </li>
              <li>
                <strong>Accuracy</strong> is correct answers divided by all
                answers, not just the latest try.
              </li>
              <li>
                <strong>Coverage</strong> is per subject, so you can see which
                subject the group has not opened yet.
              </li>
            </ul>
          </section>

          <section className="panel group-side-actions">
            <h2>Your membership</h2>
            <p className="cloud-fine">
              {group.role === "owner"
                ? "If you leave, ownership passes to the member who joined earliest. If you are the last one, the group is deleted."
                : "Leaving removes your row from this board. Your own progress stays in your account."}
            </p>
            <Link className="btn btn-ghost btn-small" to="/progress">
              Open your progress
            </Link>
            <button
              type="button"
              className="btn btn-danger btn-small"
              onClick={() => void leave()}
              disabled={leaving}
            >
              {leaving ? "Leaving\u2026" : "Leave group"}
            </button>
          </section>
        </aside>
      </div>
    </>
  );
}
