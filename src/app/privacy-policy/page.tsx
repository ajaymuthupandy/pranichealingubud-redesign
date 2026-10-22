import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: { absolute: `Privacy Policy — ${site.name}` },
  description: `How ${site.name} handles the details you share when you contact us.`,
  alternates: { canonical: "/privacy-policy" },
};

const sections = [
  {
    title: "What this website collects",
    body: "Nothing on its own. The site has no forms or accounts and uses no cookies, analytics or advertising trackers.",
  },
  {
    title: "When you contact us",
    body: "If you message us on WhatsApp or by email, we receive the details you choose to share — such as your name, number or email address and your message. We use them only to reply and to arrange your session.",
  },
  {
    title: "Other services",
    body: "WhatsApp, your email provider and Google Maps handle data under their own privacy policies. Videos load from YouTube (privacy-enhanced mode) only after you press play.",
  },
  {
    title: "Your details",
    body: `To ask what we hold about you, or to have it removed, email ${site.email}.`,
  },
];

export default function PrivacyPolicy() {
  return (
    <>
      <Header />
      <main id="main" className="section-y bg-white">
        <div className="container-site max-w-3xl">
          <h1 className="heading-section text-brand">Privacy policy</h1>
          <p className="mt-3 text-sm text-muted">Last updated 22 October 2026</p>
          <div className="mt-8 space-y-6">
            {sections.map((s) => (
              <section key={s.title}>
                <h2 className="heading-card text-xl text-brand">{s.title}</h2>
                <p className="mt-2 text-lg leading-relaxed">{s.body}</p>
              </section>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
