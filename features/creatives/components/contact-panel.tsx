import Link from "next/link";
import { Globe, Mail, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getCurrentUser } from "@/lib/auth";
import { getPublicContact } from "../queries";

// Reads the session — render inside <Suspense>.
export async function ContactPanel({ creativeId, name }: { creativeId: string; name: string }) {
  const user = await getCurrentUser();

  if (!user) {
    const next = encodeURIComponent(`/creatives/${creativeId}`);
    return (
      <>
        <p className="text-muted-foreground text-sm">Join free to see how to contact {name}.</p>
        <div className="flex flex-wrap gap-2">
          <Button asChild>
            <Link href={`/sign-up?as=client&next=${next}`}>Join free</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href={`/sign-in?next=${next}`}>Sign in</Link>
          </Button>
        </div>
      </>
    );
  }

  const contact = await getPublicContact(creativeId);
  const links = [
    contact?.phone && { icon: Phone, label: contact.phone, href: `tel:${contact.phone.replace(/[^\d+]/g, "")}` },
    contact?.email && { icon: Mail, label: contact.email, href: `mailto:${contact.email}` },
    contact?.website && {
      icon: Globe,
      label: contact.website.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, ""),
      href: contact.website,
    },
  ].filter((link) => !!link);

  if (links.length === 0) {
    return <p className="text-muted-foreground text-sm">{name} hasn&apos;t added contact details yet.</p>;
  }

  return (
    <>
      <ul className="grid gap-3">
        {links.map(({ icon: Icon, label, href }) => (
          <li key={href}>
            <a
              href={href}
              className="flex items-center gap-3 text-sm font-medium underline-offset-4 hover:underline"
              {...(href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer nofollow ugc" })}
            >
              <Icon className="size-4 shrink-0" aria-hidden />
              <span className="min-w-0 break-words">{label}</span>
            </a>
          </li>
        ))}
      </ul>
      <p className="text-muted-foreground text-xs">
        You agree the work and the price together, and pay {name} directly.
      </p>
    </>
  );
}
