'use client';

import { useEffect, useState } from 'react';

const still = '/pets/clack-clack/still.webp';
const typing = '/pets/clack-clack/typing.webp';
const animationDuration = 5000;

export default function ClackClackAnimation({ reaction }: { reaction: number }) {
  const [finishedReaction, setFinishedReaction] = useState(0);
  const isTyping = reaction > finishedReaction;

  useEffect(() => {
    if (reaction === 0) return;
    const reset = window.setTimeout(() => setFinishedReaction(reaction), animationDuration);
    return () => window.clearTimeout(reset);
  }, [reaction]);

  return (
    <picture key={reaction} className="pointer-events-none block w-28 md:w-32">
      <source media="(prefers-reduced-motion: reduce)" srcSet={still} />
      <img
        src={isTyping ? typing : still}
        alt=""
        width={288}
        height={257}
        draggable={false}
        className="h-auto w-full rounded-2xl shadow-lg shadow-slate-950/20"
      />
    </picture>
  );
}
