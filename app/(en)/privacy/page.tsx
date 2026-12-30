export const metadata = {
  title: "Privacy | LentivirusVector.com",
  alternates: { canonical: "/privacy" },
};
export default function Page() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-16 space-y-6 leading-relaxed">
      <h1 className="text-4xl font-bold">Privacy notice</h1>
      <p>
        The newsletter form submits your email address to Kit (ConvertKit) for
        subscription management. You can unsubscribe using the link in
        newsletter emails. Kit independently handles its platform data according
        to its own{" "}
        <a className="underline" href="https://kit.com/privacy">
          privacy policy
        </a>
        .
      </p>
      <p>
        The form identifies the delivery service before you send an inquiry.
        Your browser sends your contact details, inquiry type and message directly to{" "}
        <a className="underline" href="https://web3forms.com/privacy">Web3Forms</a>
        {" "}when that service is shown. If the form shows{" "}
        <a className="underline" href="https://resend.com/legal/privacy-policy">Resend</a>,
        our server forwards the inquiry through Resend and uses temporary request
        counters to limit spam. The delivery service and our receiving mailbox
        process the message. The website keeps no separate submissions database.
        Sending an inquiry does not subscribe you to the newsletter.
        “Copy draft” only copies text on your device. Please omit confidential,
        sensitive and patient information.
      </p>
      <h2 className="text-2xl font-semibold">Free membership</h2>
      <p>When membership is enabled, Supabase Auth processes your email address and sends a one-time verification code through our configured transactional email provider. We use essential, HTTP-only session cookies for sign-in. Your account stores saved comparisons, supplier shortlists and clinical update preferences. These records are intended to be private to your account, subject to authorized service administration, and can be removed from your account dashboard. Do not include confidential project, personal health or patient information. Membership does not subscribe you to marketing email. Clinical updates appear in your member dashboard when published tracker data changes. To request account deletion or access, use our <a href="/collaborate?type=editorial" className="underline">contact form</a>. See the <a href="https://supabase.com/privacy" className="underline">Supabase privacy policy</a>.</p>
      <h2 className="text-2xl font-semibold">Optional website analytics</h2>
      <p>
        If you allow analytics, Google Analytics 4 uses cookies and similar
        identifiers to measure visits, pages viewed, approximate geography,
        device information, referral sources, engagement, newsletter submission attempts, provider-accepted collaboration inquiries and successful member sign-ins, saves and downloads. We do not include email addresses, inquiry message contents, account identifiers or saved project details in these analytics events. Google processes
        this information as described in its{" "}
        <a className="underline" href="https://policies.google.com/privacy">
          privacy policy
        </a>
        . Advertising personalization and Google signals are disabled in our tag
        configuration.
      </p>
      <p>
        With your permission, we also use Vercel Web Analytics to measure
        visitors, page views, traffic sources and approximate location and device
        information. Vercel describes this service as cookieless and storing
        anonymized analytics data. We remove query strings and fragments from
        page-view URLs and do not send form contents or conversion events to
        Vercel Web Analytics. See Vercel&apos;s{" "}
        <a className="underline" href="https://vercel.com/docs/analytics/privacy-policy">
          analytics privacy information
        </a>
        .
      </p>
      <p>
        You may decline analytics or change your choice at any time using
        Analytics preferences in the footer. Withdrawal stops future site
        analytics collection; it does not automatically delete previously
        collected data.
      </p>
      <p>
        Hosting and external services may process technical request information.
        For questions or requests regarding your data, use the{" "}
        <a className="underline" href="/collaborate?type=editorial">
          contact pathway
        </a>
        .
      </p>
    </main>
  );
}
