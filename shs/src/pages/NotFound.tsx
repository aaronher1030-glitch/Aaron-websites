import { Link } from "react-router-dom";
import { PageMeta } from "../components/PageMeta";

export default function NotFound() {
  return (
    <>
      <PageMeta title="Page not found" description="That page does not exist." />
      <div className="not-found">
        <p className="eyebrow">404</p>
        <h1>This page skipped class.</h1>
        <p>
          The link is broken, or the page moved. The question bank and lessons
          are still where you left them.
        </p>
        <div className="page-actions">
          <Link className="btn btn-primary" to="/">
            Go home
          </Link>
          <Link className="btn btn-ghost" to="/bank">
            Open the question bank
          </Link>
        </div>
      </div>
    </>
  );
}
