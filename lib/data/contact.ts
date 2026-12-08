export const contactEmail = "contact@theredwoodschool.com";
export const enquiriesEmail = "enquiries@theredwoodschool.com";

export const socialProfiles = [
  { id: "youtube", name: "YouTube", url: process.env.REDWOOD_YOUTUBE_URL },
  { id: "linkedin", name: "LinkedIn", url: process.env.REDWOOD_LINKEDIN_URL },
  { id: "instagram", name: "Instagram", url: process.env.REDWOOD_INSTAGRAM_URL },
  { id: "x", name: "X (Twitter)", url: process.env.REDWOOD_TWITTER_URL },
] as const;
