import { useAuth } from "../auth";

export function SyncBadge() {
  const { user, syncState } = useAuth();
  if (!user) return null;

  const labels = {
    idle: "Saved",
    syncing: "Saving\u2026",
    synced: "Saved",
    error: "Save failed",
  } as const;

  return (
    <span
      className="sync-status"
      data-state={syncState}
      title={
        syncState === "error"
          ? "The last cloud save did not finish. Your browser copy is safe."
          : "Progress is saved to your account."
      }
    >
      <span className="sync-dot" />
      {labels[syncState]}
    </span>
  );
}
