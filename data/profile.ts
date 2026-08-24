export interface ProfileData {
  name: string;
  title: string;
  location: string;
  description: string;
  avatar: {
    initials: string;
  };
  links: Array<{
    title: string;
    url: string;
  }>;
  verifiedAccounts: Array<{
    title: string;
    url: string;
    icon: "linkedin" | "github";
  }>;
  interests: string[];
  metadata: {
    shareTitle: string;
    shareText: string;
  };
}

export const profileData: ProfileData = {
  name: "Zohaib Irshad",
  title: "MERN Stack and Devops Expertise",
  location: "Islamabad, Pakistan",
  description: "Building modern web applications and cloud-native solutions.",
  avatar: {
    initials: "ZI",
  },
  links: [
    {
      title: "Portfolio",
      url: "portfolio-dev-gamma-one.vercel.app",
    },
    {
      title: "My NPM Profile",
      url: "www.npmjs.com/~developerzohaib",
    },
    {
      title: "Resume",
      url: "portfolio-dev-gamma-one.vercel.app/Resume.pdf",
    },
  ],
  verifiedAccounts: [
    {
      title: "LinkedIn",
      url: "linkedin.com/in/developerzohaib",
      icon: "linkedin",
    },
    {
      title: "GitHub",
      url: "github.com/developerzohaib786",
      icon: "github",
    },
  ],
  interests: ["Cloud Computing", "DevOps", "blockchain"],
  metadata: {
    shareTitle: "Zohaib Irshad | PingOwner",
    shareText: "Zohaib Irshad - MERN Stack and Devops Expertise",
  },
};
