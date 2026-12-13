import type { Metadata } from 'next';
import { AboutPageClient } from '@/components/sections/about/AboutPageClient';

export const metadata: Metadata = {
  title: 'About Merraki',
  description:
    'Why Merraki exists, how we work, and a note from founder Parag Bhutani. Financial models, daily P&Ls and fractional CFO support for ecommerce brands and SaaS companies.',
};

export default function AboutPage() {
  return <AboutPageClient />;
}