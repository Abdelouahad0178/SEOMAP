export interface AuditIssue {
  severity: "high" | "medium" | "low";
  title: string;
  description: string;
  action: string;
}

export interface GmbOptimization {
  title: string;
  description: string;
  categories: string[];
  keywords: string[];
  attributes: string[];
}

export interface AuditData {
  overallScore: number;
  gmbScore: number;
  socialScore: number;
  seoScore: number;
  issues: AuditIssue[];
  strengths: string[];
  gmbOptimization: GmbOptimization;
  quickWins: string[];
}

export interface InstagramPost {
  day: number;
  date: string;
  type: "promotional" | "educational" | "engagement" | "behind_scenes" | "seasonal";
  caption: string;
  hashtags: string[];
  emoji: string;
  bestTime: string;
}

export interface BusinessForm {
  businessName: string;
  businessType: string;
  address: string;
}

export type AppPage = "landing" | "loading" | "audit" | "content" | "pricing";
