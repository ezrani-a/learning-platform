// app/layout.tsx
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import NavBar from '@/components/NavBar';
import { ProgressProvider } from '../components/ProgressProvider';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'LearnPlatform - Interactive Coding Education',
  description: 'Master programming with interactive exercises, real-time feedback, and AI-powered learning',
  keywords: 'programming, coding, learn to code, interactive learning, JavaScript, Python, HTML, CSS',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <ProgressProvider>
          <NavBar />
          <main>{children}</main>
        </ProgressProvider>
      </body>
    </html>
  );
}