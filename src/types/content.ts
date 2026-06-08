export interface NavLink {
  label: string;
  href: string;
  active?: boolean;
}

export interface Navigation {
  links: NavLink[];
  cta: { label: string; href: string };
}

export interface ValueProp {
  icon: string;
  title: string;
  description: string;
  highlight?: string;
}

export interface HeroContent {
  eyebrow: string;
  headline: [string, string];
  subtitle: string;
  backgroundImage: string;
  backgroundAlt: string;
  valueProps: ValueProp[];
  form: {
    title: string;
    subtitle: string;
    securityNote: string;
  };
}

export interface CarModel {
  id: string;
  name: string;
  year: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface ModelsSection {
  title: string;
  subtitle: string;
  models: CarModel[];
}

export interface LeasingSection {
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  benefits: string[];
  ctaLabel: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
}

export interface TestimonialsSection {
  title: string;
  testimonials: Testimonial[];
}

export interface FooterLinkGroup {
  title: string;
  links: { label: string; href: string }[];
}

export interface ContactInfo {
  address: string[];
  phone: string;
  email: string;
}

export interface FooterContent {
  tagline: string;
  social: { icon: string; href: string; label: string }[];
  linkGroups: FooterLinkGroup[];
  contact: ContactInfo;
  copyright: string;
  legal: { label: string; href: string }[];
}

export interface SiteContent {
  brand: {
    name: string;
    logo: string;
    logoAlt: string;
  };
  navigation: Navigation;
  hero: HeroContent;
  models: ModelsSection;
  leasing: LeasingSection;
  testimonials: TestimonialsSection;
  footer: FooterContent;
}

export interface QuoteFormData {
  fullName: string;
  email: string;
  phone: string;
  company?: string;
  model: string;
}

export interface ValidationError {
  field: keyof QuoteFormData;
  message: string;
}

export interface LeadSubmissionResult {
  success: boolean;
  message: string;
}
