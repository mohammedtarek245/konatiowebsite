import { SubpageLayout } from "../components/SubpageLayout";

export function PrivacyPage() {
  return (
    <SubpageLayout>
      <h1>Privacy notice</h1>
      <p>Last updated: 17 December 2026</p>
      <p>
        This notice explains what personal data Konatio collects through this website, why, and what rights
        you have under the EU General Data Protection Regulation (GDPR).
      </p>
      <h2>Who is responsible</h2>
      <p>
        Konatio, with bases in Budapest, Hungary and Delaware, USA, is the controller of your personal data.
        For any privacy question or request, email <a href="mailto:info@konatio.com">info@konatio.com</a>.
      </p>
      <h2>What we collect</h2>
      <p>
        We only collect what you choose to send us through the contact form or by email: your name, email
        address, industry, stage, an optional LinkedIn or website link, and your message. We don't use
        cookies, analytics, advertising trackers or third-party fonts on this website.
      </p>
      <h2>Why we use it, and on what legal basis</h2>
      <p>
        We use your details only to read your enquiry, reply to you and, if we both decide to talk further, to
        prepare a possible partnership. The legal basis is your consent (Article 6(1)(a) GDPR) and steps taken
        at your request before entering into a contract (Article 6(1)(b) GDPR).
      </p>
      <h2>Who processes it for us</h2>
      <ul>
        <li>Netlify, Inc. hosts this website and receives contact form submissions on our behalf.</li>
        <li>Our email provider stores the messages we send and receive.</li>
      </ul>
      <p>
        Some of these providers may process data outside the European Economic Area. Where they do, they rely
        on safeguards approved under the GDPR, such as the EU Standard Contractual Clauses.
      </p>
      <p>We never sell your data or share it for marketing.</p>
      <h2>How long we keep it</h2>
      <p>
        We keep enquiries for up to 24 months after our last contact with you, then delete them, unless a
        partnership agreement requires us to keep them longer.
      </p>
      <h2>Your rights</h2>
      <p>
        You can ask to access, correct or delete your data, restrict or object to its use, receive it in a
        portable format, and withdraw your consent at any time. Email{" "}
        <a href="mailto:info@konatio.com">info@konatio.com</a> and we'll respond within one month.
      </p>
      <p>
        You also have the right to complain to the Hungarian National Authority for Data Protection and
        Freedom of Information (NAIH),{" "}
        <a href="https://naih.hu" rel="noopener noreferrer" target="_blank">
          naih.hu
        </a>
        , or to the data protection authority in your own country.
      </p>
      <h2>Security</h2>
      <p>
        The website is served only over HTTPS, the form is protected against spam, and access to enquiries is
        limited to the two partners.
      </p>
    </SubpageLayout>
  );
}
