import { legal } from "@/lib/config/legal";

const dateFormat = new Intl.DateTimeFormat("en-GB", { dateStyle: "long", timeZone: "UTC" });

export function LegalPage({ title, lead, children }: { title: string; lead: string; children: React.ReactNode }) {
  return (
    <article className="mx-auto w-full max-w-3xl px-4 py-16 sm:px-6 sm:py-24">
      <h1 className="text-display text-5xl sm:text-6xl">{title}</h1>
      <p className="text-muted-foreground mt-5 text-lg">{lead}</p>
      <p className="text-muted-foreground mt-3 text-sm">Last updated {dateFormat.format(new Date(legal.version))}</p>
      <div className="mt-12 grid gap-10">{children}</div>
    </article>
  );
}

export function LegalSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="[&_a]:underline [&_a]:underline-offset-4 [&_li]:pl-1 [&_ul]:grid [&_ul]:list-disc [&_ul]:gap-2 [&_ul]:pl-5">
      <h2 className="text-2xl font-semibold tracking-tight">{title}</h2>
      <div className="mt-4 grid gap-4 leading-relaxed">{children}</div>
    </section>
  );
}

export function ContactEmail() {
  return legal.email.includes("@") ? <a href={`mailto:${legal.email}`}>{legal.email}</a> : legal.email;
}

export function CompanyDetails() {
  return (
    <p>
      {legal.company} is registered in {legal.registeredIn}, company number {legal.companyNumber}. Registered office:{" "}
      {legal.address}. Email: <ContactEmail />.
    </p>
  );
}
