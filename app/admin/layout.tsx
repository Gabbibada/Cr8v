import { Suspense } from "react";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { Logo } from "@/components/layout/logo";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { UserNav } from "@/components/layout/user-nav";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { AdminNav } from "@/features/admin/components/admin-nav";

// Each page checks for an admin itself: layouts don't re-run on every navigation.
export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return (
    <>
      <header className="bg-background/90 sticky top-0 z-40 border-b backdrop-blur-xl">
        <div className="mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <Logo />
            <Badge>Admin</Badge>
          </div>
          <div className="order-last w-full sm:order-none sm:mr-auto sm:w-auto">
            <Suspense fallback={<Skeleton className="h-8 w-40 rounded-full" />}>
              <AdminNav />
            </Suspense>
          </div>
          <div className="flex items-center gap-1.5">
            <Link
              href="/creatives"
              className="text-muted-foreground hover:text-foreground hidden items-center gap-1.5 px-2 text-sm md:flex"
            >
              View site <ExternalLink className="size-3.5" aria-hidden />
            </Link>
            <ThemeToggle />
            <Suspense fallback={<Skeleton className="h-9 w-20 rounded-full" />}>
              <UserNav />
            </Suspense>
          </div>
        </div>
      </header>
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-10 sm:px-6">{children}</main>
    </>
  );
}
