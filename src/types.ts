export type Tab = "overview" | "discover" | "leaderboard" | "profile";

export type Game = {
  id: string;
  title: string;
  studio: string;
  genre: string;
  description: string;
  accent: string;
  icon: string;
  players: string;
  rating: string;
  progress?: number;
  featured?: boolean;
};

export type LeaderboardEntry = {
  rank: number;
  name: string;
  score: number;
  initials: string;
  tone: string;
};
