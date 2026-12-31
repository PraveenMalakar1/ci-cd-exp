import { greet } from '../lib/greet.ts';

export default async function Home({ searchParams }: PageProps<'/'>) {
  const { name } = await searchParams;
  return (
    <main>
      <h1>{greet(typeof name === 'string' ? name : undefined)}</h1>
      <p>This page was tested, packaged and deployed by a CI/CD pipeline.</p>
      <p>
        Running commit <code>{process.env.COMMIT_SHA?.slice(0, 7) ?? 'unknown'}</code>
      </p>
    </main>
  );
}
