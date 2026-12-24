
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="not-found">
      <div className="not-found-content">
        <span className="not-found-label">ERROR / 404</span>

        <h1>
          PAGE
          <br />
          NOT <span>FOUND.</span>
        </h1>

        <p>
          The page you're looking for doesn't exist
          or has been moved.
        </p>

        <Link to="/" className="not-found-button">
          <ArrowLeft size={17} />
          BACK TO HOME
        </Link>
      </div>

      <span className="not-found-number">404</span>
    </main>
  );
}
