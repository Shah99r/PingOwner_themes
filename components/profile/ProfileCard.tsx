"use client";

import { useState } from "react";
import { BriefcaseIcon, CodeIcon, LocationIcon, CheckIcon, ShareIcon, MailIcon } from "../ui/Icons";
import { ProfileData } from "@/data/profile";

interface ProfileCardProps {
  profile: ProfileData;
}

export function ProfileCard({ profile }: ProfileCardProps) {
  const [showMore, setShowMore] = useState(false);

  const shareProfile = async () => {
    const url = window.location.href;

    if (navigator.share) {
      await navigator.share({
        title: profile.metadata.shareTitle,
        text: profile.metadata.shareText,
        url,
      });
      return;
    }

    await navigator.clipboard?.writeText(url);
    alert("Profile link copied.");
  };

  return (
    <section className="profile-card">
      <div className="profile-banner">
        <div className="banner-glow" />
      </div>

      <div className="profile-body">
        <div className="avatar-wrap">
          <div className="avatar-placeholder">{profile.avatar.initials}</div>
          <CheckIcon />
        </div>

        <h1>{profile.name}</h1>
        <p className="headline">{profile.title}</p>

        <div className="location">
          <LocationIcon />
          <span>{profile.location}</span>
        </div>

        <div className="role-icons">
          <BriefcaseIcon />
          <CodeIcon />
        </div>

        <p className="job-title">Software and Cloud Engineer</p>

        {showMore && (
          <div className="expanded-copy">
            <p>{profile.description}</p>
          </div>
        )}

        <button className="show-more" onClick={() => setShowMore((v) => !v)}>
          {showMore ? "Show less" : "Show more"}
        </button>

        <div className="profile-actions">
          <button className="outline-button" onClick={shareProfile}>
            <ShareIcon />
            Share
          </button>
          <button
            className="outline-button"
            onClick={() => window.open("mailto:", "_self")}
          >
            <MailIcon />
            Contact
          </button>
        </div>
      </div>
    </section>
  );
}
