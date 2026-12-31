'use client';

import Link from 'next/link';
import { useState } from 'react';
import type { Line } from '../lib/topics.ts';
import { Transcript } from './transcript.tsx';

const start: Line[] = [
  { from: 'instructions', text: 'You help customers of a small shop. Today is 20 June.' },
  { from: 'user', text: 'Can I still return order 4417? If so, please start it.' },
];
const policy: Line = { from: 'retrieved', text: 'Items can be returned within 30 days of delivery. Sale items are final.' };
const order: Line[] = [
  { from: 'model', text: 'get_order(id: 4417)' },
  { from: 'tool', text: 'delivered: 12 June, sale item: no' },
];

const modes: { name: string; topic: string; note: string; lines: Line[]; answer: string }[] = [
  {
    name: 'Model only',
    topic: 'models',
    note: 'It has never seen this shop’s policy or this order.',
    lines: start,
    answer: 'I can’t see the returns policy or your order. Many shops allow 14 to 30 days, so check your confirmation email.',
  },
  {
    name: 'Add search (RAG)',
    topic: 'rag',
    note: 'Now it has the policy, but still not the order.',
    lines: [...start, policy],
    answer: 'You can return it within 30 days of delivery, unless it was a sale item. I can’t see when yours arrived.',
  },
  {
    name: 'Add a lookup tool (MCP)',
    topic: 'mcp',
    note: 'Now it has the facts, but it can only read.',
    lines: [...start, policy, ...order],
    answer: 'Yes, you have until 12 July. I can look orders up but not change them, so please start the return on the website.',
  },
  {
    name: 'Let it act (agent)',
    topic: 'agents',
    note: 'It takes the last step too, once the customer approves.',
    lines: [
      ...start,
      policy,
      ...order,
      { from: 'model', text: 'create_return(id: 4417)' },
      { from: 'user', text: 'Approved' },
      { from: 'tool', text: 'return R-209 created, label emailed' },
    ],
    answer: 'Done. Your return is R-209, and the label is in your email. Please post it by 12 July.',
  },
];

export function Explorer() {
  const [current, setCurrent] = useState(0);
  const mode = modes[current];
  return (
    <div className="explorer">
      <div className="modes" role="group" aria-label="Choose what the model gets">
        {modes.map((m, i) => (
          <button key={m.name} type="button" aria-pressed={i === current} onClick={() => setCurrent(i)}>
            {m.name}
          </button>
        ))}
        <p>
          {mode.note} <Link href={`/learn/${mode.topic}`}>Read how this works</Link>
        </p>
      </div>
      <Transcript lines={mode.lines} answer={mode.answer} userLabel="Customer" answerFirst />
    </div>
  );
}
