import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import HeroDarkBackdrop from "@/components/HeroDarkBackdrop";
import { siteConfig } from "@/lib/content";

// The public homepage of the Leads Portal (leads.fynix.digital). Google's OAuth review needs a page
// that explains the app without a sign-in and links the privacy policy, so keep both on this page.
const PORTAL_URL = "https://leads.fynix.digital";

export const metadata: Metadata = {
  title: "Leads Portal",
  description:
    "The Fynix Leads Portal is where our lead generation clients review the sales meetings we book for them, and where our team books and tracks those meetings.",
  alternates: { canonical: "/leads-portal" },
};

type Section = { id: string; heading: string; body: string[] };

const sections: Section[] = [
  {
    id: "what-it-is",
    heading: "What the Leads Portal is",
    body: [
      `The Leads Portal is a private web app run by ${siteConfig.name} for clients of our lead generation service. When our team finds a prospect who wants to talk to a client, we book a sales meeting and record the lead in the portal.`,
      "The client reviews each lead, sees when the meeting is, accepts the invitation, and approves or rejects the lead after the meeting with a note. Both sides track progress against the monthly target in the same place.",
    ],
  },
  {
    id: "who-can-use-it",
    heading: "Who can use it",
    body: [
      "Access is by invitation only. There is no public sign-up. Fynix invites the people at each client and at the teams that work on its campaigns, and every person signs in with their own account.",
    ],
  },
  {
    id: "calendar",
    heading: "Why it asks for your calendar",
    body: [
      "Connecting a Google or Microsoft calendar is optional. The portal asks to read events and, if you allow it, to add the meetings you accept to your calendar. It changes only the events it added and never edits or deletes any other event.",
      "It uses that access for three things. First, so meetings are not booked over times you are busy: the people booking see only that a time is busy, never the title, place or guests of an event. Second, to show you your own events beside the portal's calendar, read when you open the page and not stored. Third, when you accept a meeting in the portal, it is added to your calendar with its time, the company name and the join link, and moved or removed if the meeting changes. These events have no guests, so Google and Microsoft send no invitations.",
      "You can disconnect at any time from your profile page in the portal, which deletes the stored access and busy times. The privacy policy below sets out exactly what is stored and for how long.",
    ],
  },
  {
    id: "contact",
    heading: "Questions",
    body: [`Write to ${siteConfig.email} with any question about the portal or your data.`],
  },
];

export default function LeadsPortalPage() {
  return (
    <>
      <section
        data-nav-theme="dark"
        className="relative isolate overflow-hidden -mt-20 md:-mt-24 pt-32 md:pt-40 pb-14 md:pb-20 bg-primary text-white"
      >
        <HeroDarkBackdrop />
        <div className="relative max-w-6xl mx-auto px-6 md:px-12">
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-[64px] text-white font-medium leading-tight max-w-3xl">
            Leads Portal
          </h1>
          <p className="mt-6 max-w-[55ch] text-base md:text-lg text-white/75 leading-relaxed">
            Where Fynix clients review the sales meetings we book for them, and track every lead to a decision.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <a
              href={PORTAL_URL}
              className="inline-flex items-center justify-center px-8 py-4 bg-white text-primary hover:bg-background-soft font-medium rounded-full shadow-sm transition-colors duration-200 active:scale-[0.98]"
            >
              Sign in
            </a>
            <Link
              href="/privacy#calendar-access"
              className="text-sm font-medium text-accent underline underline-offset-4 hover:text-white transition-colors duration-200"
            >
              Privacy policy
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-3xl mx-auto px-6 md:px-12 space-y-14">
          {sections.map((section, idx) => (
            <Reveal key={section.id} delay={idx * 40}>
              <article id={section.id} className="scroll-mt-28">
                <h2 className="font-serif text-2xl md:text-3xl text-primary font-medium leading-tight">
                  {section.heading}
                </h2>
                <div className="mt-4 space-y-4">
                  {section.body.map((paragraph) => (
                    <p key={paragraph} className="text-base text-text-muted leading-relaxed">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
          <p className="text-sm text-text-muted">
            Read the full{" "}
            <Link href="/privacy" className="text-primary underline underline-offset-4">
              privacy policy
            </Link>{" "}
            and{" "}
            <Link href="/terms" className="text-primary underline underline-offset-4">
              terms
            </Link>
            .
          </p>
        </div>
      </section>
    </>
  );
}
