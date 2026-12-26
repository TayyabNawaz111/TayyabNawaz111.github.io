import { Download } from "lucide-react";
import { profile } from "../data/profile.js";
import { asset } from "../lib/assets.js";

export default function ResumeLink({ className = "btn-primary", children = "Download resume" }) {
  return (
    <a href={asset(profile.resume)} download className={className}>
      <Download size={18} aria-hidden="true" /> {children}
    </a>
  );
}
