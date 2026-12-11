import type { Metadata } from "next";
import { Prose } from "@/components/Prose";
import { Container, DraftBanner } from "@/components/ui";

export const metadata: Metadata = { title: "Privacy notice (draft)" };

// Based on the Global Baseline in architecture/01-platform-blueprint.md Section 7.1.1.
// Scope: waitlist + mentor applications only. Needs privacy-lawyer review before launch,
// and the India grievance officer details (launch plan IND-02) must be filled in.
// Bump PRIVACY_VERSION in both API routes when this text changes.

export default function PrivacyPage() {
  return (
    <Container className="max-w-3xl py-10 md:py-16">
      <h1 className="text-4xl font-display font-semibold tracking-tight text-slate-950 md:text-5xl">Privacy notice</h1>
      <p className="mt-2 text-slate-600">Draft · Waitlist stage · Version waitlist-draft-2026-12-11c</p>
      <div className="mt-6">
        <DraftBanner>
          This notice is a draft under legal review. It covers the waitlist and mentor applications only. A full privacy
          notice, with country-specific sections, will be published before bookings open.
        </DraftBanner>
      </div>
      <Prose>
        <h2>The short version</h2>
        <ul>
          <li>We only ask for what we need to match you with a mentor.</li>
          <li>We never sell your data, and we don&apos;t use advertising trackers.</li>
          <li>Your data is stored in the United States. You can ask us to see, fix or delete it at any time.</li>
          <li>We only email you launch news if you tick the box, and never if you are under 18.</li>
          <li>We ask for your date of birth to check your age and to send you a birthday message. Mentors never see it.</li>
        </ul>

        <h2>Who we are</h2>
        <p>
          Ment-a-Mentee (&quot;we&quot;) runs mentamentee.com. The legal entity, Ment-a-Mentee LLC (Arizona, USA), is
          being formed. Contact us at <a href="mailto:privacy@mentamentee.com">privacy@mentamentee.com</a>.
        </p>

        <h2>What we collect</h2>
        <ul>
          <li>
            <strong>Mentees:</strong> your name, email, optional WhatsApp number, date of birth, optional LinkedIn profile
            link (only if you are 18 or older), home country, country you
            live in, career goal, stage, target destinations, exams, your biggest
            question, optional budget range, languages, how you heard about us and your browser&apos;s time zone. If you
            are under 18, your parent or guardian&apos;s name and email. If you are 18 or older, we don&apos;t keep any
            parent or guardian details.
          </li>
          <li>
            <strong>Mentor applicants:</strong> your name, email, mobile number (and whether it is on WhatsApp), LinkedIn, home and current
            country, profession, stage, specialty, exams cleared, where you are registered, what you can
            mentor, availability, languages and motivation.
          </li>
        </ul>
        <p>
          Please don&apos;t send us health information, government ID numbers or other sensitive details. We don&apos;t
          ask for ID documents on this website. We collect them later, through a secure ID check provider, from
          mentors and from mentees before their first booking or message.
        </p>

        <h2>Why we use it</h2>
        <ul>
          <li>
            <strong>To match you with a mentor and tell you when one is ready</strong> (steps you asked for, before a
            contract).
          </li>
          <li>
            <strong>To review mentor applications and keep the platform safe</strong> (our legitimate interest in
            running a trusted service).
          </li>
          <li>
            <strong>To send launch news and tips</strong>, only if you tick the box (your consent, which you can
            withdraw at any time).
          </li>
          <li>
            <strong>To store your data in the United States</strong>, with your agreement, where your local law asks
            for consent to a cross-border transfer.
          </li>
        </ul>
        <h3>Why we ask for your date of birth</h3>
        <ul>
          <li>
            <strong>To check your age.</strong> You must be 16 or older to join. We work out your age from your date of
            birth, so you don&apos;t have to.
          </li>
          <li>
            <strong>To keep young people safe.</strong> If you are under 18, a parent or guardian must agree before you
            can book.
          </li>
          <li>
            <strong>To send you a birthday message.</strong> It is a short greeting with no ads. If you don&apos;t want
            it, email <a href="mailto:privacy@mentamentee.com">privacy@mentamentee.com</a> and we will stop.
          </li>
        </ul>
        <p>
          Only our team can see your date of birth. Mentors never see it. We don&apos;t use it for ads or share it with
          anyone else. Later, when you check your ID before a booking, we compare it with your ID.
        </p>
        <p>Our team may see your budget range. Mentors never see it.</p>

        <h2>When bookings open</h2>
        <p>
          The booking app is not live yet. When it opens, we will ask for more, and we will show you a full privacy
          notice first. Here is what we plan:
        </p>
        <ul>
          <li>
            <strong>Mobile number.</strong> You confirm it with a code by WhatsApp or SMS. We use it for sign-in codes,
            reminders and safety. Mentors never see it.
          </li>
          <li>
            <strong>ID check for everyone.</strong> Before you book or message a mentor, you show a government ID and
            take a live selfie. An ID check company (Didit) does the check. We ask for your consent before the selfie.
            We keep only the result, your name and date of birth, and a coded copy of your ID number that cannot be
            turned back into the number. We do not keep your ID photos or selfie. We never ask for Aadhaar. The check
            is free.
          </li>
          <li>
            <strong>Under 18.</strong> Your parent or guardian checks their own ID and shows a document that proves
            they are your parent. We delete that document after we check it.
          </li>
          <li>
            <strong>Payments.</strong> To stop fraud and answer bank disputes, we keep payment and session records
            (such as your IP address and when you joined a session) for 18 months.
          </li>
        </ul>

        <h2>Who we share it with</h2>
        <p>
          Only service providers who help us run the waitlist, under contract: Airtable (database, USA) and
          Cloudflare (website hosting and security, USA). When bookings open, we will tell you about any new providers before they process
          your data. Mentors never see a mentee&apos;s phone number, email, LinkedIn or date of birth. Before a booking is paid,
          each side sees only the other&apos;s first name and last initial. After a mentee books and pays, they see the
          mentor&apos;s full name and LinkedIn, and the mentor sees the mentee&apos;s 5-Year Roadmap form. You may choose to
          share your own phone or email on a paid call. Under-18s must not share contact details.
        </p>

        <h2>How long we keep it</h2>
        <p>
          We keep waitlist and application data for up to 24 months after our last contact with you, then delete it,
          unless you create an account. You can ask us to delete it sooner.
        </p>

        <h2>Under 18</h2>
        <p>
          You must be 16 or older to join. If you are under 16, we don&apos;t save anything you type in the form. If
          you are 16 or 17, we will email your parent or guardian to confirm. Before you can book a session, they must
          check their own ID and agree to our Terms for you. Your sessions are online only, and they can join any
          session. We don&apos;t send marketing to anyone under 18.
        </p>

        <h2>Your rights</h2>
        <p>
          Wherever you live, you can ask to access, correct, delete or download your data, object to how we use it, or
          withdraw your consent. Email <a href="mailto:privacy@mentamentee.com">privacy@mentamentee.com</a>; we
          reply within 30 days, or sooner where your local law requires. You can also complain to your local data
          protection authority. We treat the Global Privacy Control browser signal as an opt-out.
        </p>
        <p>
          <strong>India:</strong> Grievance Officer: [name to be confirmed], privacy@mentamentee.com.
        </p>

        <h2>Security</h2>
        <p>
          Data is encrypted in transit and at rest by our providers, and only our team can access it. If a breach
          affects you, we will tell you and the relevant authorities as the law requires.
        </p>

        <h2>Changes</h2>
        <p>If we change this notice in a way that matters, we&apos;ll tell you by email before the change applies.</p>
      </Prose>
    </Container>
  );
}
