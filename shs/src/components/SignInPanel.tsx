import { useAuth } from "../auth";

function GoogleMark() {
  return (
    <svg className="google-mark" viewBox="0 0 18 18" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M17.64 9.2c0-.64-.06-1.25-.16-1.84H9v3.48h4.84a4.14 4.14 0 0 1-1.8 2.72v2.26h2.91c1.7-1.57 2.69-3.88 2.69-6.62Z"
      />
      <path
        fill="#34A853"
        d="M9 18c2.43 0 4.47-.81 5.96-2.18l-2.91-2.26c-.81.54-1.84.86-3.05.86a5.36 5.36 0 0 1-5.03-3.7H.96v2.33A9 9 0 0 0 9 18Z"
      />
      <path
        fill="#FBBC05"
        d="M3.97 10.72a5.4 5.4 0 0 1 0-3.44V4.95H.96a9 9 0 0 0 0 8.1l3.01-2.33Z"
      />
      <path
        fill="#EA4335"
        d="M9 3.58c1.32 0 2.51.45 3.44 1.35l2.58-2.58C13.46.89 11.43 0 9 0A9 9 0 0 0 .96 4.95l3.01 2.33A5.36 5.36 0 0 1 9 3.58Z"
      />
    </svg>
  );
}

export function SignInPanel({ returnTo = "/groups" }: { returnTo?: string }) {
  const { configured, ready, signIn } = useAuth();

  if (!configured) {
    return (
      <div className="signin-panel">
        <p className="cloud-note">
          <strong>Sign-in is not configured on this copy of the site yet.</strong>{" "}
          Everything still works as a guest, with progress kept in this browser.
        </p>
      </div>
    );
  }

  return (
    <div className="signin-panel">
      <button
        type="button"
        className="btn btn-google btn-large"
        onClick={() => signIn(returnTo)}
        disabled={!ready}
      >
        <GoogleMark />
        Continue with Google
      </button>
      <p className="cloud-fine">
        We ask Google for your name, email, and profile picture. Your email stays
        private. Group members see your name, picture, and progress totals &mdash;
        never your individual answers.
      </p>
    </div>
  );
}
