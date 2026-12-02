// Combined social media numbers shown on the Home and Outreach pages.
// Sources (update all of these together, then change STATS_UPDATED):
//   Instagram  @shcarobotics   (team)      115 followers, ~49K Reel views
//   Instagram  @robocodex_     (RoboCodex) 1,517 followers, ~569K Reel views
//   TikTok     robocodexyt     (RoboCodex) 127 followers
//   YouTube    RoboCodex       (RoboCodex) 1,320 subscribers, ~196K views (Shorts + videos)
//   Top video: swerve drive Reel on @robocodex_, 197K views
export const STATS_UPDATED = "December 2026";

export const socialStats = [
  { key: "followers", value: "3,000+", label: "Combined Followers" },
  { key: "views", value: "810K+", label: "Video Views" },
  { key: "top", value: "197K+", label: "Views on Top Video" },
  { key: "subs", value: "1,320+", label: "YouTube Subscribers" },
] as const;

export const STATS_SOURCE =
  "Combined across @shcarobotics and @robocodex_ on Instagram, robocodexyt on TikTok and RoboCodex on YouTube. " +
  "Views count YouTube videos and Instagram Reels. Updated " + STATS_UPDATED + ".";
