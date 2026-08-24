"use client";

import { Navbar } from "@/components/navigation/Navbar";
import { ProfileCard } from "@/components/profile/ProfileCard";
import { LinksSection } from "@/components/profile/LinksSection";
import { VerifiedAccounts } from "@/components/profile/VerifiedAccounts";
import { Interests } from "@/components/profile/Interests";
import { ProfileFooter } from "@/components/profile/ProfileFooter";
import { profileData } from "@/data/profile";

export default function Page() {
  return (
    <main>
      <Navbar />

      <div className="page-shell">
        <ProfileCard profile={profileData} />
        <LinksSection links={profileData.links} />
        <VerifiedAccounts accounts={profileData.verifiedAccounts} />
        <Interests interests={profileData.interests} />
      </div>

      <ProfileFooter />
    </main>
  );
}
