import { pageMetadata } from "../siteMetadata";

export const metadata = pageMetadata(
  "Privacy Policy",
  "How FrameWink protects your photos and handles purchases and support.",
  "/privacy",
);

export default function PrivacyPage() {
  return (
    <main className="document-page" id="main-content" tabIndex={-1}>
      <header className="document-hero">
        <p className="section-kicker">Updated December 27, 2026</p>
        <h1>Privacy Policy</h1>
        <p>FrameWink is provided by Jenny Media LLC and is designed to keep your photo experience on your device.</p>
      </header>
      <article className="document-content">
        <section>
          <h2>The short version</h2>
          <p>
            FrameWink never uploads your photos. It does not automatically send app activity, device details, or purchase
            information to Jenny Media LLC. You do not need an account, and the app has no
            ads, tracking, or third-party analytics.
          </p>
        </section>
        <section>
          <h2>Photos</h2>
          <p>
            In the free version, Apple’s photo picker shares only the photos you choose;
            you do not need to give full access to your Photos library.
          </p>
          <p>
            Automatic album updates with FrameWink Lifetime ask for full Photos access.
            This is permission to access your library, not permission limited to one album.
            FrameWink shows album names, photo counts, and cover photos to help you choose.
            It uses the album you select for your automatic frame, skips hidden photos and
            screenshots, and never changes anything in your Photos library.
          </p>
          <p>
            If a photo you chose is stored in iCloud, Apple Photos may download it to your device
            before FrameWink can show it. FrameWink does not upload it or send it to Jenny Media LLC.
          </p>
        </section>
        <section>
          <h2>Local storage and deletion</h2>
          <p>
            FrameWink keeps screen-sized copies and the information it needs to choose, arrange,
            and rotate photos inside the app on your device. These copies and records are not
            included in device backups.
          </p>
          <p>
            <strong>Free Up Unused Space</strong> removes unused album downloads and temporary
            files while keeping your selected photos, current reel, and chosen album.{" "}
            <strong>Delete All FrameWink Photos</strong> removes the app’s photo copies,
            selections, and related records after confirmation. Neither action deletes or changes
            originals in Apple Photos. Removing FrameWink from your device removes its local data.
          </p>
        </section>
        <section>
          <h2>Purchases and Family Sharing</h2>
          <p>
            Apple handles FrameWink Lifetime purchases, restoring purchases, and Family Sharing.
            Jenny Media LLC never receives your payment-card details. Apple’s handling of purchase
            information is covered by <a href="https://www.apple.com/legal/privacy/">Apple’s Privacy Policy</a>.
          </p>
        </section>
        <section>
          <h2>This website</h2>
          <p>
            We use Vercel Web Analytics to count visits to public pages without cookies.
            The FrameWink app does not use this service. No photos or app activity are sent to it.
            Vercel also processes requests to deliver and protect the site under its{" "}
            <a href="https://vercel.com/legal/privacy-policy">privacy policy</a>. If you contact us by email or GitHub, those services
            handle your message under their own privacy terms.
          </p>
        </section>
        <section>
          <h2>Contact and support</h2>
          <p>
            Choose <strong>Send Feedback</strong> to open an email draft you can review in Apple Mail. It includes the app
            version and build, device model, and iOS or iPadOS version. You can edit or remove
            those details before sending. FrameWink does not attach photos or logs automatically
            or send the message itself. If Mail is unavailable, you can copy the email address
            and use your preferred mail app. We receive only the information you choose to send;
            your email provider handles the message under its own privacy terms.
          </p>
          <p>
            For privacy questions or support, email <a href="mailto:framewink@jenny.media">framewink@jenny.media</a>
            {" "}or open a <a href="https://github.com/Jenny-Media/FrameWink/issues">FrameWink support issue</a>.
            GitHub issues are public, so please do not include private photos, purchase receipts, or sensitive
            personal information.
          </p>
        </section>
      </article>
    </main>
  );
}
