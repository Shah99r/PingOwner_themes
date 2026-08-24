import { GlobeIcon, ArrowUpRight, ChevronRight } from "../ui/Icons";
import { ProfileData } from "@/data/profile";

interface LinksSectionProps {
  links: ProfileData["links"];
}

function LinkCard({ title, url }: { title: string; url: string }) {
  return (
    <a className="link-card" href="#" onClick={(e) => e.preventDefault()}>
      <span className="link-icon">
        <GlobeIcon />
      </span>
      <span className="link-copy">
        <strong>
          {title} <ArrowUpRight />
        </strong>
        <small>{url}</small>
      </span>
      <ChevronRight />
    </a>
  );
}

export function LinksSection({ links }: LinksSectionProps) {
  return (
    <section className="content-card">
      <h2>Links</h2>
      <div className="link-list">
        {links.map((link, index) => (
          <LinkCard key={index} title={link.title} url={link.url} />
        ))}
      </div>
    </section>
  );
}
