import { Badge } from "@/components/ui/badge";
import type { AdminUser } from "../queries";

const CREATIVE_STATUS: Record<string, string> = {
  pending: "Awaiting approval",
  approved: "Approved",
  changes_requested: "Changes requested",
};

type UserBadgesProps = Pick<
  AdminUser,
  "account_type" | "creative_status" | "email_confirmed" | "is_admin" | "suspended_at"
>;

export function UserBadges({
  account_type,
  creative_status,
  email_confirmed,
  is_admin,
  suspended_at,
}: UserBadgesProps) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {suspended_at && <Badge variant="destructive">Suspended</Badge>}
      {is_admin && <Badge>Admin</Badge>}
      <Badge variant="secondary">
        {account_type === "creative" ? "Creative" : account_type === "client" ? "Client" : "Type not chosen"}
      </Badge>
      {creative_status && <Badge variant="outline">{CREATIVE_STATUS[creative_status]}</Badge>}
      {!email_confirmed && <Badge variant="outline">Email not confirmed</Badge>}
    </div>
  );
}
