import type { Metadata } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { StoreProvider } from '@/lib/store';
import { RouteProgressBar } from '@/components/RouteProgressBar';
import { WebLogger } from '@/components/WebLogger';

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-jakarta',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Jobscrafter — Find the Right Job & Hire Top Talent',
  description:
    'Jobscrafter connects job seekers with verified employers across India. Search jobs, build ATS-friendly resumes, and hire faster.',
  icons: {
    icon: '/favicon.png?v=4',
    shortcut: '/favicon.png?v=4',
    apple: '/favicon.png?v=4',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={jakarta.variable}>
      <body className={jakarta.className}>
        <RouteProgressBar />
        <WebLogger />
        <StoreProvider>{children}</StoreProvider>
      </body>
    </html>
  );
}
