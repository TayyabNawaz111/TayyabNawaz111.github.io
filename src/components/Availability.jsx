import { profile } from "../data/profile.js";

export default function Availability({ className = "" }) {
  if (!profile.availability) return null;
  return (
    <p className={`flex items-center gap-2.5 font-semibold text-mint ${className}`}>
      <span aria-hidden="true" className="h-2.5 w-2.5 shrink-0 rounded-full bg-mint" />
      {profile.availability}
    </p>
  );
}
