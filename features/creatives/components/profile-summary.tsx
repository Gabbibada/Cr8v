import { MapPin } from "lucide-react";

type ProfileSummaryProps = { about: string; services: string[]; location: string };

export function ProfileSummary({ about, services, location }: ProfileSummaryProps) {
  return (
    <div className="grid gap-4">
      <p className="flex items-center gap-1.5 text-sm font-medium">
        <MapPin className="size-4" aria-hidden /> {location}
      </p>
      <p className="text-sm break-words whitespace-pre-line">{about}</p>
      <ul className="flex flex-wrap gap-2" aria-label="Services">
        {services.map((service) => (
          <li key={service} className="bg-muted rounded-full px-3 py-1 text-sm font-medium">
            {service}
          </li>
        ))}
      </ul>
    </div>
  );
}
