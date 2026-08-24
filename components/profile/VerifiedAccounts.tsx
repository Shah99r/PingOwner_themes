import { BriefcaseIcon, CodeIcon, CheckIcon } from "../ui/Icons";
import { ProfileData } from "@/data/profile";

interface VerifiedAccountsProps {
  accounts: ProfileData["verifiedAccounts"];
}

function VerifiedAccountCard({
  title,
  url,
  icon,
}: {
  title: string;
  url: string;
  icon: "linkedin" | "github";
}) {
  return (
    <a className="verified-card" href="#" onClick={(e) => e.preventDefault()}>
      <span className="account-icon">
        {icon === "linkedin" ? <BriefcaseIcon /> : <CodeIcon />}
      </span>
      <span className="account-copy">
        <strong>{title}</strong>
        <small>{url}</small>
      </span>
      <CheckIcon />
    </a>
  );
}

export function VerifiedAccounts({ accounts }: VerifiedAccountsProps) {
  return (
    <section className="content-card">
      <h2>Verified Accounts</h2>
      <div className="verified-grid">
        {accounts.map((account, index) => (
          <VerifiedAccountCard
            key={index}
            title={account.title}
            url={account.url}
            icon={account.icon}
          />
        ))}
      </div>
    </section>
  );
}
