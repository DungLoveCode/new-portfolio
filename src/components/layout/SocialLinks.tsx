import { Mail } from "lucide-react";
import { FaFacebook, FaGithub } from "react-icons/fa6";
import { site } from "@/config/site";

const links = [
  { label: "GitHub", href: site.github, icon: FaGithub },
  { label: "Facebook", href: site.facebook, icon: FaFacebook },
  { label: "Email", href: `mailto:${site.email}`, icon: Mail },
];

export function SocialLinks() {
  return (
    <div className="flex md:gap-6">
      {links.map(({ href, label, icon: Icon }) => (
        <a className="social" key={label} href={href} aria-label={label}>
          <Icon aria-hidden className="size-5" />
          <span className="hidden md:inline">{label}</span>
        </a>
      ))}
    </div>
  );
}
