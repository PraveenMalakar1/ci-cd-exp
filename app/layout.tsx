import type { Metadata } from 'next';
import { Atkinson_Hyperlegible_Mono, Atkinson_Hyperlegible_Next } from 'next/font/google';
import Link from 'next/link';
import type { ReactNode } from 'react';
import './globals.css';

const sans = Atkinson_Hyperlegible_Next({ subsets: ['latin'], variable: '--sans', adjustFontFallback: false });
const mono = Atkinson_Hyperlegible_Mono({ subsets: ['latin'], variable: '--mono', adjustFontFallback: false });

export const metadata: Metadata = {
  title: { default: 'In Context: how AI systems fit together', template: '%s | In Context' },
  description: 'A plain-language guide to AI models, context, RAG, MCP and agents.',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <header className="site">
          <Link className="name" href="/">In Context</Link>
          <nav aria-label="Main">
            <Link href="/#topics">Topics</Link>
            <Link href="/glossary">Glossary</Link>
          </nav>
        </header>
        <main id="main">{children}</main>
        <footer className="site">
          <p>In Context is a plain-language guide to how AI systems work. The shop and its orders are made up.</p>
          <p>AI changes quickly. Last checked in December 2026.</p>
        </footer>
      </body>
    </html>
  );
}
