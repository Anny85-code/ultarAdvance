import React from "react";
import "./LegalPages.css";

const CookiePolicy = () => {
  return (
    <main className="legal-page">
      <div className="legal-container">
        <p className="legal-eyebrow">LEGAL INFORMATION</p>
        <h1>Cookie Policy</h1>
        <p className="legal-updated">Last updated: 20 December 2026</p>

        <p>
          This Cookie Policy explains how UltraAdvance Integrated Services Ltd
          uses cookies and similar technologies on{" "}
          <a href="https://www.ultra-advance.com.ng">
            www.ultra-advance.com.ng
          </a>
          .
        </p>

        <section>
          <h2>1. What are cookies?</h2>
          <p>
            Cookies are small text files that websites may store on your device
            when you visit them. They help websites remember preferences,
            maintain functionality, understand visitor activity and support
            advertising.
          </p>
          <p>
            Similar technologies, such as browser local storage, may also store
            information on your device.
          </p>
        </section>

        <section>
          <h2>2. How we use cookies and similar technologies</h2>
          <p>
            We use a cookie consent interface that allows visitors to manage
            three categories of preferences:
          </p>

          <h3>Necessary technologies</h3>
          <p>
            These support essential website functions, security and remembering
            your privacy choices. They cannot be switched off through our
            optional cookie preference settings.
          </p>

          <h3>Analytics technologies</h3>
          <p>
            These help us understand how visitors use our website, including
            which pages they visit and how they interact with our content.
          </p>
          <p>
            We use Google Analytics 4 for website measurement. Its measurement
            ID is G-QSVS6QMRT4.
          </p>

          <h3>Marketing technologies</h3>
          <p>
            These support advertising and related measurement. We use Google
            AdSense to display advertisements. Google and its advertising
            partners may use cookies or similar identifiers to deliver, measure
            or personalise advertising, depending on available settings and
            applicable consent.
          </p>
        </section>

        <section>
          <h2>3. How consent works</h2>
          <p>
            When you first visit our website, our cookie consent interface
            allows you to choose how optional technologies may be used.
          </p>
          <ul>
            <li>
              <strong>Accept all:</strong> Enables all available categories,
              including analytics and marketing.
            </li>
            <li>
              <strong>Reject non-essential:</strong> Keeps necessary
              technologies enabled and rejects optional analytics and marketing
              technologies.
            </li>
            <li>
              <strong>Manage preferences:</strong> Allows you to select
              analytics and marketing preferences separately.
            </li>
          </ul>
          <p>
            We intend to load optional analytics and advertising scripts only
            after the relevant consent has been granted. You can change your
            preferences later through the cookie settings control, where
            available on our website.
          </p>
        </section>

        <section>
          <h2>4. Local storage and consent preferences</h2>
          <p>
            Our website uses your browser's local storage to remember your
            cookie choices. This helps prevent the consent interface from
            repeatedly appearing after you have made a selection.
          </p>
          <p>
            The consent preference record is stored under the browser storage
            key:
          </p>
          <p>
            <code>ultraAdvanceCookieConsent</code>
          </p>
          <p>
            Local storage is different from a cookie. It is stored by your
            browser for the website and can be cleared through your browser's
            site data or storage settings.
          </p>
        </section>

        <section>
          <h2>5. Third-party cookies and services</h2>
          <p>
            We use third-party services that may use cookies or similar
            technologies when enabled:
          </p>
          <ul>
            <li>
              <strong>Google Analytics:</strong>{" "}
              <a
                href="https://policies.google.com/privacy"
                target="_blank"
                rel="noreferrer"
              >
                Google Privacy Policy
              </a>{" "}
              and{" "}
              <a
                href="https://support.google.com/analytics/answer/6004245"
                target="_blank"
                rel="noreferrer"
              >
                Analytics data practices
              </a>
              .
            </li>
            <li>
              <strong>Google AdSense:</strong>{" "}
              <a
                href="https://policies.google.com/technologies/ads"
                target="_blank"
                rel="noreferrer"
              >
                How Google uses information for advertising
              </a>{" "}
              and{" "}
              <a
                href="https://support.google.com/adsense/answer/7549925"
                target="_blank"
                rel="noreferrer"
              >
                How AdSense uses cookies
              </a>
              .
            </li>
          </ul>
          <p>
            These third parties may process information under their own privacy
            policies. Their cookies and technologies may change as their
            services evolve.
          </p>
        </section>

        <section>
          <h2>6. Managing cookies in your browser</h2>
          <p>
            You can also manage or delete cookies through your browser settings.
            Most browsers allow you to block cookies, delete stored cookies and
            restrict certain tracking technologies.
          </p>
          <p>
            Blocking necessary cookies or clearing local storage may affect some
            website features and cause the consent interface to appear again.
          </p>
        </section>

        <section>
          <h2>7. Changes to this Cookie Policy</h2>
          <p>
            We may update this policy when our website, technologies or legal
            obligations change. Any revised version will be published on this
            page with an updated date.
          </p>
        </section>

        <section>
          <h2>8. Contact us</h2>
          <p>
            If you have questions about our use of cookies or your privacy
            preferences, contact:
          </p>
          <p>
            <strong>UltraAdvance Integrated Services Ltd</strong>
            <br />
            Email:{" "}
            <a href="mailto:ultraadvanceintegratedservice@gmail.com">
              ultraadvanceintegratedservice@gmail.com
            </a>
            <br />
            Website:{" "}
            <a href="https://www.ultra-advance.com.ng">
              www.ultra-advance.com.ng
            </a>
          </p>
        </section>

        <p className="legal-back">
          <a href="/privacy-policy">Read our Privacy Policy</a>
        </p>
      </div>
    </main>
  );
};

export default CookiePolicy;
