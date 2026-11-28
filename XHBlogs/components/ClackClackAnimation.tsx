'use client';

import { useEffect, useRef } from 'react';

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
  const image = useRef<HTMLImageElement>(null);
  const clip = useRef<Promise<Blob> | null>(null);

  useEffect(() => {
    const element = image.current;
    if (!element || reaction === 0 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let disposed = false;
    let playbackUrl: string | undefined;
    let resetTimer: number | undefined;

    const stopPlayback = () => {
      window.clearTimeout(resetTimer);
      if (!playbackUrl) return;
      element.src = still;
      URL.revokeObjectURL(playbackUrl);
      playbackUrl = undefined;
    };

    const onLoad = () => {
      if (playbackUrl && element.currentSrc === playbackUrl) {
        window.clearTimeout(resetTimer);
        resetTimer = window.setTimeout(stopPlayback, animationDuration);
      }
    };

    const download = clip.current ??= fetch(typing).then(response => {
      if (!response.ok) throw new Error('Could not load the cat animation');
      return response.blob();
    });
    download.then(blob => {
      if (disposed) return;
      // A new URL restarts the one-shot image without downloading it again.
      playbackUrl = URL.createObjectURL(blob);
      element.src = playbackUrl;
    }).catch(() => {
      if (clip.current === download) clip.current = null;
    });

    element.addEventListener('load', onLoad);
    element.addEventListener('error', stopPlayback);
    return () => {
      disposed = true;
      element.removeEventListener('load', onLoad);
      element.removeEventListener('error', stopPlayback);
      stopPlayback();
    };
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
      <picture className="pointer-events-none block w-28 md:w-32">
        <source media="(prefers-reduced-motion: reduce)" srcSet={still} />
        <img
          ref={image}
          src={still}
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
