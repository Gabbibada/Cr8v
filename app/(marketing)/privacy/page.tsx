import type { Metadata } from "next";
import Link from "next/link";
import { CompanyDetails, ContactEmail, LegalPage, LegalSection } from "@/components/legal/legal-page";
import { brand } from "@/lib/config/brand";
import { legal } from "@/lib/config/legal";

export const metadata: Metadata = {
  title: "Privacy",
  description: `What ${brand.name} collects about you, why, who can see it and the choices you have.`,
};

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy"
      lead={`What ${brand.name} collects about you, why, who can see it and the choices you have.`}
    >
      <LegalSection title="In short">
        <ul>
          <li>We only collect what we need to run {brand.name}.</li>
          <li>We don&apos;t sell your details, show adverts or track you around the web.</li>
          <li>If you&apos;re a creative, your approved profile is public. Your contact details are not.</li>
          <li>You can ask us for a copy of your details, or to delete your account, at any time.</li>
        </ul>
      </LegalSection>

      <LegalSection title="Who we are">
        <p>
          {brand.name} is run by {legal.company}, which decides how and why your personal details are used (the
          &ldquo;data controller&rdquo;).
        </p>
        <CompanyDetails />
      </LegalSection>

      <LegalSection title="What we collect">
        <ul>
          <li>
            <strong>Everyone with an account:</strong> your name, email address, password, whether you&apos;re here to
            create or hire, when you joined and when you last signed in. Your password is stored scrambled, so we
            can&apos;t read it.
          </li>
          <li>
            <strong>Creatives:</strong> what you write about yourself, your services and location, your photos and video
            link, and any phone number, contact email or website you choose to add. We also keep the outcome of our
            review and any changes we asked for.
          </li>
          <li>
            <strong>Messages from us:</strong> the notifications on your dashboard, and a delivery record of emails we
            send you.
          </li>
          <li>
            <strong>Technical details:</strong> your IP address, browser type and the pages requested, which our hosting
            providers record to keep the site working and secure.
          </li>
          <li>
            <strong>Anything you send us,</strong> such as an email asking for help.
          </li>
        </ul>
        <p>
          Nearly all of this comes from you. You need to give a name, email address and password to have an account.
          Creatives also need to fill in About me, Services and Location. The rest is up to you. Please don&apos;t put
          sensitive information, such as details about your health, in your profile.
        </p>
      </LegalSection>

      <LegalSection title="Why we use it">
        <p>The law says we need a reason, called a lawful basis, for each use.</p>
        <ul>
          <li>
            <strong>To provide the service you signed up for</strong> (our contract with you): running your account,
            reviewing and showing creative profiles, passing on contact details to signed-in people, and emailing you
            about your account or approval.
          </li>
          <li>
            <strong>To keep {brand.name} safe and working</strong> (our legitimate interests in running a trustworthy
            service): checking profiles, looking into reports, suspending accounts that break the rules, preventing
            misuse and fixing faults.
          </li>
          <li>
            <strong>To meet our legal duties:</strong> for example, answering a request about your details or a lawful
            demand from the authorities.
          </li>
        </ul>
        <p>
          A person makes the decision to approve a profile or suspend an account. We don&apos;t send marketing emails.
        </p>
      </LegalSection>

      <LegalSection title="Who can see it">
        <ul>
          <li>
            <strong>Anyone on the internet</strong> can see an approved creative&apos;s name, About me, services,
            location, photos and video link. Search engines may show them too. Photo files are stored at public web
            addresses, so don&apos;t upload anything you want to keep private, even before your profile is approved.
          </li>
          <li>
            <strong>Anyone signed in</strong> can see the phone number, contact email and website an approved creative
            has added.
          </li>
          <li>
            <strong>Our administrators</strong> can see account details and creative profiles, so they can approve and
            manage them.
          </li>
          <li>
            <strong>Companies that run parts of the site for us,</strong> under contract: Supabase (database, sign-in
            and photo storage), Vercel (website hosting) and Resend (sending email).
          </li>
          <li>
            <strong>Others, only when needed:</strong> the police, courts or regulators when the law requires it, our
            professional advisers, or a new owner if the business is ever sold.
          </li>
        </ul>
        <p>
          Once you contact someone through {brand.name}, you each decide how to use the details you&apos;ve shared, and
          they aren&apos;t covered by this page.
        </p>
      </LegalSection>

      <LegalSection title="Where it's kept">
        <p>
          Our database and photos are stored in Ireland. The companies that help us are based in, or have teams in,
          other countries including the United States, so some details may be handled there. When that happens, we rely
          on protections recognised by UK law, such as approved contract terms. Email us if you&apos;d like to know more
          about them.
        </p>
      </LegalSection>

      <LegalSection title="How long we keep it">
        <ul>
          <li>
            <strong>Your account and profile:</strong> for as long as you have an account. When it&apos;s deleted, your
            profile, photos, contact details and notifications are deleted with it.
          </li>
          <li>
            <strong>Technical and email delivery records:</strong> for the limited time our providers keep them.
          </li>
          <li>
            <strong>Emails you send us, and records of serious problems:</strong> for as long as we need them to deal
            with the matter or a legal claim.
          </li>
        </ul>
        <p>Search engines may take a little while to stop showing a deleted profile.</p>
      </LegalSection>

      <LegalSection title="Cookies">
        <p>
          We only use cookies that are needed to sign you in and keep you signed in. Your browser also remembers whether
          you chose the light or dark theme. We don&apos;t use advertising or analytics cookies, which is why you
          don&apos;t see a cookie banner.
        </p>
      </LegalSection>

      <LegalSection title="Your rights">
        <p>You can ask us to:</p>
        <ul>
          <li>give you a copy of your details, or pass them to another service</li>
          <li>correct anything that&apos;s wrong</li>
          <li>delete your details, or limit how we use them</li>
          <li>stop using them where we rely on our legitimate interests.</li>
        </ul>
        <p>
          Email <ContactEmail /> from the address on your account. It&apos;s free, and we&apos;ll reply within one
          month. Some rights have limits, and we&apos;ll explain if one applies.
        </p>
        <p>
          If you&apos;re unhappy with how we&apos;ve used your details, please tell us first so we can put it right. You
          can also complain to the{" "}
          <a href="https://ico.org.uk/make-a-complaint/" target="_blank" rel="noopener noreferrer">
            Information Commissioner&apos;s Office
          </a>
          , the UK&apos;s data protection regulator.
        </p>
      </LegalSection>

      <LegalSection title={`Under ${legal.minimumAge}s`}>
        <p>
          {brand.name} is only for people aged {legal.minimumAge} or over. If you think someone younger has an account,
          tell us and we&apos;ll look into it and delete it.
        </p>
      </LegalSection>

      <LegalSection title="Changes to this page">
        <p>
          If we change how we use your details, we&apos;ll update this page. If the change matters to you, we&apos;ll
          tell you before it happens. See also our <Link href="/terms">Terms</Link>.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
