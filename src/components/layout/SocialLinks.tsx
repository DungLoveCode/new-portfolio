import { FaFacebook, FaGithub } from "react-icons/fa6";
import { site } from "@/config/site";

const links = [
  { label: "GitHub", href: site.github, icon: FaGithub },
  { label: "Facebook", href: site.facebook, icon: FaFacebook },
];

export function SocialLinks() {
  return (
    <div className="flex gap-6">
      {links.map(({ href, label, icon: Icon }) => (
        <a className="social" key={label} href={href} aria-label={label}>
          <Icon aria-hidden className="size-5" />
          <span>{label}</span>
        </a>
      ))}
    </div>
  );
}
