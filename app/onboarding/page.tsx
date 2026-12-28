import { Suspense } from "react";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { chooseAccountType } from "@/features/auth/actions";
import { AccountTypeChoice } from "@/features/auth/components/account-type-choice";
import { ProfileForm } from "@/features/creatives/components/profile-form";
import { PhotoManager } from "@/features/creatives/components/photo-manager";
import { getCreativeProfile, getPhotos } from "@/features/creatives/queries";
import { getCurrentUser } from "@/lib/auth";

export const metadata: Metadata = { title: "Set up your profile" };

async function OnboardingContent() {
  const user = await getCurrentUser();
  if (!user) redirect("/sign-in?next=/onboarding");

  if (user.accountType !== "creative") {
    return (
      <div className="grid gap-8">
        <h1 className="text-display text-4xl sm:text-5xl">Welcome, {user.displayName.split(" ")[0]}.</h1>
        <form action={chooseAccountType} className="grid gap-6">
          <AccountTypeChoice defaultValue={user.accountType} />
          <Button type="submit" size="lg" className="w-full sm:w-fit">
            Continue
          </Button>
        </form>
      </div>
    );
  }

  const profile = await getCreativeProfile(user.id);
  if (profile && profile.status !== "changes_requested") redirect("/dashboard");

  const photos = profile ? await getPhotos(user.id) : [];

  return (
    <div className="grid gap-8">
      <div>
        <h1 className="text-display text-4xl sm:text-5xl">{profile ? "Update your profile." : "Tell us about you."}</h1>
        <p className="text-muted-foreground mt-3">
          Our team checks every profile. Once you&apos;re approved, you can add photos, videos and contact details.
        </p>
      </div>
      {profile?.review_note && (
        <div className="bg-muted rounded-2xl p-4 text-sm">
          <p className="font-semibold">What to change</p>
          <p className="mt-1 break-words whitespace-pre-line">{profile.review_note}</p>
        </div>
      )}
      {photos.length > 0 && (
        <section className="grid gap-3">
          <h2 className="text-sm font-medium">Your photos</h2>
          <p className="text-muted-foreground text-sm">
            Remove any you need to. You can add new ones once you&apos;re approved.
          </p>
          <PhotoManager userId={user.id} photos={photos} canAdd={false} />
        </section>
      )}
      <ProfileForm defaults={profile ?? undefined} />
      {!profile && (
        <form action={chooseAccountType}>
          <Button type="submit" name="accountType" value="client" variant="link" className="px-0">
            Not a creative? I want to hire one
          </Button>
        </form>
      )}
    </div>
  );
}

export default function OnboardingPage() {
  return (
    <Suspense fallback={<Skeleton className="h-96 rounded-2xl" />}>
      <OnboardingContent />
    </Suspense>
  );
}
