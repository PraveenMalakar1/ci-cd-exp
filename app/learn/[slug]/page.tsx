import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Transcript } from '../../../components/transcript.tsx';
import { findTopic, topics } from '../../../lib/topics.ts';

export const dynamicParams = false;

export function generateStaticParams() {
  return topics.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<'/learn/[slug]'>): Promise<Metadata> {
  const topic = findTopic((await params).slug);
  return { title: topic?.title, description: topic?.summary };
}

export default async function TopicPage({ params }: PageProps<'/learn/[slug]'>) {
  const topic = findTopic((await params).slug);
  if (!topic) notFound();
  const next = topics[topics.indexOf(topic) + 1];

  return (
    <article>
      <header className="band hero topic">
        <div className="intro">
          <h1>{topic.title}</h1>
          <p className="question">{topic.question}</p>
          <p>{topic.summary}</p>
        </div>
        <figure>
          <Transcript lines={topic.example.lines} answer={topic.example.answer} />
          <figcaption>{topic.example.caption}</figcaption>
        </figure>
      </header>

      <div className="band reading">
        <nav aria-label="Topics">
          <ol>
            {topics.map((t) => (
              <li key={t.slug}>
                <Link href={`/learn/${t.slug}`} aria-current={t === topic ? 'page' : undefined}>
                  {t.title}
                </Link>
              </li>
            ))}
          </ol>
        </nav>
        <div className="prose">
          {topic.sections.map((s) => (
            <section key={s.heading}>
              <h2>{s.heading}</h2>
              {s.body.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </section>
          ))}
          <div className="verdict">
            <section>
              <h2>Use it when</h2>
              <ul>{topic.useWhen.map((x) => <li key={x}>{x}</li>)}</ul>
            </section>
            <section>
              <h2>Skip it when</h2>
              <ul>{topic.skipWhen.map((x) => <li key={x}>{x}</li>)}</ul>
            </section>
          </div>
          <section className="sources">
            <h2>Read more</h2>
            <ul>
              {topic.sources.map((s) => (
                <li key={s.url}><a href={s.url}>{s.label}</a></li>
              ))}
            </ul>
          </section>
        </div>
      </div>

      <Link className="band next" href={next ? `/learn/${next.slug}` : '/glossary'}>
        <span>Next</span>
        <strong>{next ? next.title : 'Glossary'}</strong>
        <span>{next ? next.question : 'Look up any term from this guide'}</span>
      </Link>
    </article>
  );
}
