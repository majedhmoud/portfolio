'use client';

import Image from 'next/image';
import { useCallback, useState } from 'react';
import type { ReactNode } from 'react';

export function ProjectMedia({
  children,
  cover,
  demo,
  demoLabel,
  loadingLabel,
  title,
  puzzleLab,
}: {
  children: ReactNode;
  cover: string;
  demo: string | null;
  demoLabel: string;
  loadingLabel: string;
  title: string;
  puzzleLab: boolean;
}) {
  const [playing, setPlaying] = useState(false);
  const [frameLoaded, setFrameLoaded] = useState(false);
  const focusPlayer = useCallback((player: HTMLIFrameElement | null) => player?.focus(), []);
  const videoId = demo?.match(/^https:\/\/youtu\.be\/([\w-]{11})(?:[?#]|$)/)?.[1];
  const label = `${demoLabel} · ${title}`;

  return (
    <div className="project-media">
      <Image
        className="project-cover"
        src={cover}
        alt=""
        fill
        sizes="(max-width: 850px) 90vw, (max-width: 1440px) 48vw, 680px"
      />
      {playing && videoId ? (
        <>
          <iframe
            className="project-player"
            data-loaded={frameLoaded || undefined}
            ref={focusPlayer}
            onLoad={() => setFrameLoaded(true)}
            src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&playsinline=1`}
            title={label}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
          />
          {!frameLoaded && (
            <div className="project-player-loading" role="status">
              <span className="project-player-spinner" aria-hidden="true" />
              {loadingLabel}
            </div>
          )}
        </>
      ) : (
        <>
          {puzzleLab && (
            <div className="project-puzzle-logo" role="img" aria-label="Puzzle Lab" dir="ltr">
              <span className="project-puzzle-word">
                <span className="project-puzzle-element">
                  P<sup>15</sup>
                </span>
                uzzle
              </span>
              <span className="project-puzzle-word">
                <span className="project-puzzle-element">
                  La<sup>57</sup>
                </span>
                b
              </span>
            </div>
          )}
          {children}
          {videoId && (
            <button
              type="button"
              className="project-play"
              aria-label={label}
              onClick={() => setPlaying(true)}
            >
              <span className="project-play-icon">
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M9 5.5v13l10-6.5z" />
                </svg>
              </span>
              <span className="project-play-label">{demoLabel}</span>
            </button>
          )}
        </>
      )}
    </div>
  );
}
