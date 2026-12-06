import { siFacebook, siGithub, siInstagram, siTiktok, siX, siYoutube } from "simple-icons";
import { site } from "@/lib/site";

type Network = keyof typeof site.social;

// LinkedIn is not in simple-icons, so it is drawn here (rounded square with "in" cut out).
const linkedinPath =
  "M3 1h18a2 2 0 0 1 2 2v18a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2ZM4.75 6.5a1.75 1.75 0 1 0 3.5 0 1.75 1.75 0 1 0-3.5 0ZM5 9.5V19h3V9.5Zm5 0V19h3v-5.1c0-1.4.7-2.3 2-2.3 1.2 0 1.5.8 1.5 2.1V19h3v-5.7c0-2.5-.9-4.1-3.5-4.1-1.5 0-2.6.7-3.1 1.6V9.5Z";

const networks: Record<Network, { label: string; path: string }> = {
  linkedin: { label: "LinkedIn", path: linkedinPath },
  github: { label: "GitHub", path: siGithub.path },
  instagram: { label: "Instagram", path: siInstagram.path },
  x: { label: "X", path: siX.path },
  youtube: { label: "YouTube", path: siYoutube.path },
  tiktok: { label: "TikTok", path: siTiktok.path },
  facebook: { label: "Facebook", path: siFacebook.path },
};

const order: Network[] = ["linkedin", "github", "instagram", "x", "youtube", "tiktok", "facebook"];

export function SocialLinks({ className = "" }: { className?: string }) {
  return (
    <ul className={`-mx-2 flex flex-wrap items-center gap-1 ${className}`}>
      {order.map((key) => {
        const { label, path } = networks[key];
        return (
          <li key={key}>
            <a
              href={site.social[key]}
              rel="me noopener"
              className="inline-flex size-10 items-center justify-center rounded-full text-muted transition-colors hover:bg-fg/5 hover:text-accent"
            >
              <svg
                aria-hidden="true"
                focusable="false"
                viewBox="0 0 24 24"
                className="size-[1.125rem]"
                fill="currentColor"
                fillRule="evenodd"
              >
                <path d={path} />
              </svg>
              <span className="sr-only">
                {site.name} on {label}
              </span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
