import { SubpageLayout } from "../components/SubpageLayout";

export function ThanksPage() {
  return (
    <SubpageLayout>
      <h1>Thank you.</h1>
      <p>Your message reached both partners. We'll reply by email with a clear yes or no, and the reason.</p>
      <a className="btn" href="/">
        Back to Konatio
      </a>
    </SubpageLayout>
  );
}
