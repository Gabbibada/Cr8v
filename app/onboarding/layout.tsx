import { SiteHeader } from "@/components/layout/site-header";

export default function OnboardingLayout({ children }: LayoutProps<"/onboarding">) {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto w-full max-w-2xl flex-1 px-4 py-12 sm:px-6">{children}</main>
    </>
  );
}
