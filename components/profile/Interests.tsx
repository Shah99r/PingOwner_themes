import { ProfileData } from "@/data/profile";

interface InterestsProps {
  interests: ProfileData["interests"];
}

export function Interests({ interests }: InterestsProps) {
  return (
    <section className="content-card interests-card">
      <h2>Interests</h2>
      <div className="interest-list">
        {interests.map((interest, index) => (
          <span key={index}>{interest}</span>
        ))}
      </div>
    </section>
  );
}
