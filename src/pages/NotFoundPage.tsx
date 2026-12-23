import { SubpageLayout } from "../components/SubpageLayout";

export function NotFoundPage() {
  return (
    <SubpageLayout>
      <h1>Page not found.</h1>
      <p>The page you were looking for doesn't exist or has moved.</p>
      <a className="btn" href="/">
        Go to the homepage
      </a>
    </SubpageLayout>
  );
}
