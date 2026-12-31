import type { Metadata } from 'next';
import Link from 'next/link';
import { glossary } from '../../lib/glossary.ts';
import { findTopic } from '../../lib/topics.ts';

export const metadata: Metadata = {
  title: 'Glossary',
  description: 'Short definitions of common AI terms, from agent to workflow.',
};

export default function Glossary() {
  return (
    <>
      <header className="band hero short">
        <h1>Glossary</h1>
        <p>The words you’ll meet most often, each in a sentence.</p>
      </header>
      <dl className="band glossary">
        {glossary.map((g) => (
          <div key={g.term}>
            <dt>{g.term}</dt>
            <dd>
              {g.meaning} <Link href={`/learn/${g.topic}`}>More in {findTopic(g.topic)?.title}</Link>
            </dd>
          </div>
        ))}
      </dl>
    </>
  );
}
