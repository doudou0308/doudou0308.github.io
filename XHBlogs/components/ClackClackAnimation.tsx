'use client';

import { useEffect, useState } from 'react';

const still = '/pets/clack-clack/still.webp';
const typing = '/pets/clack-clack/typing.webp';
const animationDuration = 5000;
const backgroundFilterId = 'clack-clack-transparent';
const backgroundRgb = [226, 229, 222];
const backgroundTolerance = 4;
const feather = 12;

function backgroundDistance(direction: 1 | -1) {
  const scale = (255 * direction) / feather;
  return backgroundRgb.map((channel, index) => [
    ...backgroundRgb.map((_, rgbIndex) => (rgbIndex === index ? scale : 0)),
    0,
    (-channel * direction - backgroundTolerance) / feather,
  ].join(' ')).concat('0 0 0 1 0').join(' ');
}

export default function ClackClackAnimation({ reaction }: { reaction: number }) {
  const [finishedReaction, setFinishedReaction] = useState(0);
  const isTyping = reaction > finishedReaction;

  useEffect(() => {
    if (reaction === 0) return;
    const reset = window.setTimeout(() => setFinishedReaction(reaction), animationDuration);
    return () => window.clearTimeout(reset);
  }, [reaction]);

  return (
    <>
      <svg aria-hidden="true" width="0" height="0" className="absolute">
        <defs>
          {/* Keep the original colors and key out the backdrop on every frame. */}
          <filter id={backgroundFilterId} colorInterpolationFilters="sRGB">
            <feColorMatrix in="SourceGraphic" values={backgroundDistance(1)} result="lighter" />
            <feColorMatrix in="SourceGraphic" values={backgroundDistance(-1)} result="darker" />
            <feBlend in="lighter" in2="darker" mode="lighten" result="distance" />
            <feColorMatrix in="distance" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  1 1 1 0 0" result="matte" />
            <feComposite in="SourceGraphic" in2="matte" operator="in" />
          </filter>
        </defs>
      </svg>
      <picture key={reaction} className="pointer-events-none block w-28 md:w-32">
        <source media="(prefers-reduced-motion: reduce)" srcSet={still} />
        <img
          src={isTyping ? typing : still}
          alt=""
          width={288}
          height={257}
          draggable={false}
          className="h-auto w-full"
          style={{ filter: 'url(#' + backgroundFilterId + ')' }}
        />
      </picture>
    </>
  );
}
