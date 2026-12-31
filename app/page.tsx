import Link from 'next/link';
import { Explorer } from '../components/explorer.tsx';
import { topics } from '../lib/topics.ts';

const choices = [
  { need: 'The tone, length or format is wrong', use: 'Better instructions', slug: 'context' },
  { need: 'It doesn’t know what’s in your documents', use: 'RAG', slug: 'rag' },
  { need: 'It needs live data from another system', use: 'A tool, perhaps through MCP', slug: 'mcp' },
  { need: 'The next step depends on what it finds', use: 'An agent', slug: 'agents' },
  { need: 'You can’t tell whether a change helped', use: 'Evals', slug: 'testing-and-safety' },
];

export default function Home() {
  return (
    <>
      <section className="band hero">
        <div className="intro">
          <h1>An AI model only knows what’s in front of it</h1>
          <p>
            Search, tools and agents are all ways to put the right text there. Give this one more to work with, and watch
            its answer change.
          </p>
        </div>
        <Explorer />
      </section>

      <section className="band" id="topics">
        <h2>Learn it in order</h2>
        <ol className="path">
          {topics.map((t) => (
            <li key={t.slug}>
              <Link href={`/learn/${t.slug}`}>
                <h3>{t.title}</h3>
                <p>{t.question}</p>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <section className="band choose">
        <h2>Start from your problem</h2>
        <dl>
          {choices.map((c) => (
            <div key={c.slug}>
              <dt>{c.need}</dt>
              <dd>
                <Link href={`/learn/${c.slug}`}>{c.use}</Link>
              </dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  );
}
