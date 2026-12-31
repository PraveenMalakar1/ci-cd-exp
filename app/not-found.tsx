import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="band hero short">
      <h1>This page doesn’t exist</h1>
      <p>
        The address may be mistyped, or the page may have moved. <Link href="/#topics">See all topics</Link>
      </p>
    </section>
  );
}
