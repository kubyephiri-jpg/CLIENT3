import React from 'react';
import { MediaRef } from '../content/appContent';

interface Props {
  media?: MediaRef;
  fallback: React.ReactNode;
  className?: string;
}

/** Shows site-supplied image, or a muted looping video (the site limits clips to 5 s), else the fallback. */
export const MediaSlot: React.FC<Props> = ({ media, fallback, className = '' }) => {
  if (!media?.url) return <>{fallback}</>;
  if (media.type === 'video') {
    return (
      <video
        src={media.url}
        className={`object-cover ${className}`}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
      />
    );
  }
  return <img src={media.url} alt="" className={`object-cover ${className}`} loading="lazy" />;
};
