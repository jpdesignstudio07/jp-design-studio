import { ReactNode } from 'react';

export interface NavItem {
  label: string;
  href: string;
}

export interface StatItem {
  value: string;
  label: string;
}

export interface ServiceItem {
  title: string;
  description: string;
  icon: ReactNode;
}

export interface PortfolioItem {
  id: number;
  title: string;
  category: string;
  image: string;
}

export interface TestimonialItem {
  id: number;
  text: string;
  author: string;
  role: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}