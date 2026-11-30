import { HomePage } from '@/components/home/HomePage';
import { portfolioMetadata } from '@/lib/metadata';

export const metadata = portfolioMetadata('en');

export default function EntryPage() {
  return <HomePage locale="en" />;
}
