import type { Line, Source } from '../lib/topics.ts';

const labels: Record<Source, string> = {
  instructions: 'Instructions',
  user: 'You',
  retrieved: 'Found by search',
  tool: 'Tool result',
  model: 'Model asks for a tool',
};

type Props = { lines: Line[]; answer: string; userLabel?: string; answerFirst?: boolean };

export function Transcript({ lines, answer, userLabel = labels.user, answerFirst = false }: Props) {
  const seen = (
    <div className="seen">
      <h2>What the model sees</h2>
      <ul>
        {lines.map((line) => (
          <li key={line.from + line.text}>
            <span className="from">{line.from === 'user' ? userLabel : labels[line.from]}</span>
            <mark className={line.from}>{line.text}</mark>
          </li>
        ))}
      </ul>
    </div>
  );
  const answered = (
    <div className="answer" aria-live="polite">
      <h2>What it answers</h2>
      <p>{answer}</p>
    </div>
  );
  return (
    <div className="transcript">
      {answerFirst ? answered : seen}
      {answerFirst ? seen : answered}
    </div>
  );
}
