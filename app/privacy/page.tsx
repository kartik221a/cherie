import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How the Writing With Cherie website collects, uses, and protects your information.",
  alternates: { canonical: `${site.url}/privacy` },
};

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Reveal>
      <div className="mt-10">
        <h2 className="font-display text-2xl font-semibold text-espresso sm:text-3xl">{title}</h2>
        <div className="mt-4 space-y-4 leading-[1.8] text-ink-soft">{children}</div>
      </div>
    </Reveal>
  );
}

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        label="07 · Fine print"
        title="Privacy"
        italic="policy."
        description="The short version: this is a friendly little corner of the internet, and your inbox is treated like one too."
      />

      <section className="paper-texture px-6 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <p className="rounded-lg bg-sage/20 px-5 py-4 text-sm leading-relaxed text-sage-deep">
              Last updated: December 2026. Questions about anything below? Write to{" "}
              <a href={`mailto:${site.contactEmail}`} className="font-semibold underline decoration-dotted underline-offset-2">
                {site.contactEmail}
              </a>
              . (EDIT: replace the placeholder contact address before launch.)
            </p>
          </Reveal>

          <Section title="What we collect">
            <p>
              The only personal information this website collects is what you type into the <em>Letters from Cherie</em>{" "}
              newsletter form: your email address, and optionally your first name. No account is created, no tracking
              profile is built, and no other personal data is requested.
            </p>
          </Section>

          <Section title="Why we collect it">
            <p>
              Email addresses are collected for one purpose only: to send you the newsletter you explicitly opted into
              (book updates, writing adventures, behind-the-scenes notes, and occasional surprises). You must actively
              tick the consent box to subscribe — nobody is silently signed up.
            </p>
          </Section>

          <Section title="Where your information is stored">
            <p>
              Newsletter subscriptions are stored in a <strong>private Google Sheets spreadsheet</strong>, written
              through a Google Apps Script web app that acts as the go-between for the website. The spreadsheet is not
              publicly accessible. No traditional database, advertising service, or third-party marketing platform is
              used to store or process subscriber information.
            </p>
          </Section>

          <Section title="How to unsubscribe or be deleted">
            <p>
              Every newsletter includes an unsubscribe option, and you can also write to{" "}
              <a href={`mailto:${site.contactEmail}`} className="underline decoration-dotted underline-offset-2">
                {site.contactEmail}
              </a>{" "}
              at any time to be removed. When you ask for deletion, your subscriber row is removed from the Google
              Sheet — the information is not retained after removal.
            </p>
            <p>
              If you previously unsubscribed and re-submit the form, you are only re-added after a fresh, explicit
              consent action on your part.
            </p>
          </Section>

          <Section title="What we never do">
            <p>
              Your information is never sold, rented, or traded. It is never shared with advertisers. It is used
              exclusively to send the newsletter you asked for.
            </p>
          </Section>

          <Section title="Third-party services this site links to or embeds">
            <p>
              This site contains links to, and occasional embeds from, external platforms: Amazon (book purchase
              links), YouTube (video embeds), and Instagram (profile links). When you interact with those services,
              their own privacy policies apply — we encourage you to read them.
            </p>
            <p>
              Google provides the infrastructure for the newsletter storage (Google Sheets and Apps Script); Google&#39;s
              handling of data within its own services is governed by Google&#39;s privacy policy.
            </p>
          </Section>

          <Section title="Other notes">
            <p>
              The contact form on this site does not store your message anywhere — it simply opens your own email
              application with the letter pre-written, so the message is sent by you, from your email provider.
            </p>
            <p>
              This policy describes the site&#39;s practices as implemented today. If the newsletter or site tooling
              changes in a way that affects your information, this page will be updated first.
            </p>
          </Section>
        </div>
      </section>
    </>
  );
}
