import type { IconName } from "@/components/ui/Icon";

export interface NavItem {
  label: string;
  href: string;
}

export interface ActionLink {
  label: string;
  href: string;
}

export interface ImageAsset {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface HeroContent {
  badge: string;
  titleLines: [string, string, string];
  subtitle: string;
  pillars: Array<{ icon: IconName; label: string }>;
  primaryCta: ActionLink;
  secondaryCta: ActionLink;
  mainImage: ImageAsset;
  stat: { value: string; label: string; description: string };
  imageTags: string[];
  sideTitle: string;
  sideText: string;
  sideImage: ImageAsset;
}

export interface AboutContent {
  badge: string;
  title: string;
  markLabel: string;
  paragraphs: string[];
  cta: ActionLink;
  stats: Array<{ value: string; label: string }>;
  statsNote: string;
  leftImage: ImageAsset;
  rightImage: ImageAsset;
  valuesLabel: string;
  values: string[];
}

export interface Program {
  id: string;
  meta: string;
  title: string;
  description: string;
  focus: string;
  cta: ActionLink;
  image: ImageAsset;
}

export interface ProgramsContent {
  badge: string;
  title: string;
  description: string;
  items: Program[];
}

export interface DonationCampaign {
  id: string;
  status: string;
  title: string;
  description: string;
  target: string;
  collected: string;
  cta: ActionLink;
}

export interface FeaturedDonationCampaign extends DonationCampaign {
  image: ImageAsset;
}

export interface DonationContent {
  badge: string;
  title: string;
  description: string;
  notice: string;
  featured: FeaturedDonationCampaign;
  items: DonationCampaign[];
}

export interface Principle {
  title: string;
  label: string;
  description: string;
  icon: IconName;
}

export interface PrinciplesContent {
  badge: string;
  title: string;
  description: string;
  items: Principle[];
}

export interface Article {
  tag: string;
  title: string;
  description?: string;
  cta: ActionLink;
  image: ImageAsset;
}

export interface JournalContent {
  badge: string;
  title: string;
  description: string;
  allCta: ActionLink;
  featured: Article;
  items: [Article, Article, Article];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface FaqContent {
  badge: string;
  title: string;
  description: string;
  cta: ActionLink;
  items: FaqItem[];
}

export interface ConnectContent {
  badge: string;
  title: string;
  description: string;
  cta: ActionLink;
  background: ImageAsset;
}

export interface FooterContent {
  title: string;
  description: string;
  cta: ActionLink;
  columns: Array<{ title: string; links: NavItem[] }>;
  disclaimer: string;
  copyright: string;
  backToTop: string;
}
