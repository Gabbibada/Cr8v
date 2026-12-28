import type { Metadata } from "next";
import Link from "next/link";
import { CompanyDetails, ContactEmail, LegalPage, LegalSection } from "@/components/legal/legal-page";
import { brand } from "@/lib/config/brand";
import { legal } from "@/lib/config/legal";

export const metadata: Metadata = {
  title: "Terms",
  description: `The rules for using ${brand.name}, what we do and what we don't.`,
};

export default function TermsPage() {
  return (
    <LegalPage title="Terms" lead={`The rules for using ${brand.name}, what we do and what we don't.`}>
      <LegalSection title="In short">
        <ul>
          <li>{brand.name} helps clients and creatives find each other. It&apos;s free for the launch.</li>
          <li>Any work is agreed between the two of you. We&apos;re not part of that agreement.</li>
          <li>
            You pay each other directly. We don&apos;t handle, hold or protect payments, and can&apos;t refund them.
          </li>
          <li>You must be {legal.minimumAge} or over, be honest and treat people well.</li>
        </ul>
      </LegalSection>

      <LegalSection title="About these terms">
        <p>
          {brand.name} is run by {legal.company} (&ldquo;we&rdquo;, &ldquo;us&rdquo;). By creating an account you agree
          to these terms. Our <Link href="/privacy">Privacy page</Link> explains how we use your details.
        </p>
        <CompanyDetails />
      </LegalSection>

      <LegalSection title="Your account">
        <ul>
          <li>You must be {legal.minimumAge} or over.</li>
          <li>Give your real details and keep them up to date.</li>
          <li>Keep your password to yourself, and tell us if you think someone else has used your account.</li>
          <li>
            You can close your account at any time by emailing <ContactEmail />.
          </li>
        </ul>
      </LegalSection>

      <LegalSection title="What we do, and don't do">
        <p>We give creatives a place to show their work, and clients a way to find and contact them.</p>
        <p>
          We read each creative profile before it first goes public. That&apos;s a check of the profile itself. It
          isn&apos;t a check of someone&apos;s identity, qualifications, insurance or the quality of their work, and
          it&apos;s not a recommendation. Creatives can add photos, a video link and contact details after they&apos;re
          approved, and we may not have seen those.
        </p>
        <p>We don&apos;t employ creatives or act as an agent for either side.</p>
      </LegalSection>

      <LegalSection title="Agreeing and paying for work">
        <ul>
          <li>
            The agreement for any work is between the client and the creative. Each of you is responsible for keeping
            your side of it.
          </li>
          <li>
            Agree the price, what&apos;s included, the dates and who will own the finished work, in writing, before you
            start.
          </li>
          <li>
            You pay each other directly. We don&apos;t take, hold or protect payments, and can&apos;t refund or recover
            money. Be wary of paying a large sum up front.
          </li>
          <li>
            If you&apos;re a creative working as a business, you&apos;re responsible for your own tax, insurance and any
            licences, and for respecting your clients&apos; consumer rights.
          </li>
          <li>
            If something goes wrong, try to sort it out together first. You can tell us about it, and we may act on the
            account, but we can&apos;t decide disputes about the work or money.
          </li>
        </ul>
      </LegalSection>

      <LegalSection title="Cost">
        <p>
          {brand.name} is free for the launch, for everyone. If we introduce charges later, we&apos;ll tell you first,
          and you won&apos;t pay anything unless you choose to.
        </p>
      </LegalSection>

      <LegalSection title="Your profile and photos">
        <ul>
          <li>What you upload stays yours.</li>
          <li>
            You give us permission to store it, resize it and show it on {brand.name}, for free, so we can run the site.
            This ends when you remove it or your account is deleted.
          </li>
          <li>
            Only upload work that&apos;s yours or that you have permission to use, including from anyone who can be
            recognised in it.
          </li>
        </ul>
      </LegalSection>

      <LegalSection title="What's not allowed">
        <ul>
          <li>Anything illegal, or that encourages it.</li>
          <li>Pretending to be someone else, or misleading people about your skills, work or prices.</li>
          <li>Harassment, threats, hate or discrimination.</li>
          <li>Sexual or violent content, and anything that sexualises or harms children.</li>
          <li>Scams, spam, or using contact details for anything other than discussing work.</li>
          <li>
            Copying profiles or contact details in bulk, or trying to break or get around the site&apos;s security.
          </li>
        </ul>
      </LegalSection>

      <LegalSection title="Reporting a problem">
        <p>
          If you see something illegal, harmful or against these rules, or that uses your work without permission, email{" "}
          <ContactEmail /> with a link to the page. You don&apos;t need an account. We&apos;ll look into it and act
          quickly on anything illegal. If someone is in danger, call 999 first.
        </p>
      </LegalSection>

      <LegalSection title="If we act on your account">
        <p>
          We may ask for changes to a profile, take it down, or suspend or delete an account that breaks these terms,
          puts people at risk, or that the law requires us to act on. We&apos;ll tell you why by email, unless the law
          or someone&apos;s safety prevents it. For anything less than serious, we&apos;ll normally ask you to put it
          right first, and we&apos;ll give creatives at least 30 days&apos; notice before closing their account.
        </p>
        <p>
          If you think we&apos;ve got it wrong, or want to complain about how we handled something, reply or email{" "}
          <ContactEmail />. We&apos;ll look at it again and tell you the outcome.
        </p>
      </LegalSection>

      <LegalSection title="How creatives are listed">
        <p>
          The most recently approved creatives are shown first. If you search or filter, we show the ones that match, in
          the same order. Nobody can pay to appear higher.
        </p>
      </LegalSection>

      <LegalSection title="Our responsibility to you">
        <p>
          Nothing in these terms limits our responsibility where the law doesn&apos;t allow it, including for death or
          injury caused by our negligence, or for fraud. If you&apos;re a consumer, your legal rights aren&apos;t
          affected.
        </p>
        <p>
          We run {brand.name} with reasonable care, but can&apos;t promise it will always be available or free of
          faults. We&apos;re responsible for loss you suffer that&apos;s a foreseeable result of us breaking these terms
          or not taking reasonable care. We&apos;re not responsible for what other people on {brand.name} do, or for the
          work or payments you agree with them.
        </p>
        <p>
          If you use {brand.name} for business, we&apos;re not responsible for lost profits, lost business or indirect
          losses, and the most we&apos;d owe you in total is £100.
        </p>
      </LegalSection>

      <LegalSection title="Changes to these terms">
        <p>
          We may update these terms, for example when we add a feature or the law changes. If a change matters to you,
          we&apos;ll email you at least 15 days before it starts. If you don&apos;t agree, you can close your account.
        </p>
      </LegalSection>

      <LegalSection title="The law that applies">
        <p>
          These terms are under the law of England and Wales, and its courts can deal with any dispute. If you&apos;re a
          consumer in Scotland or Northern Ireland, you can also use your local courts and keep the protection of your
          local law.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
