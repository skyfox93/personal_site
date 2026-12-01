import { useState, useEffect, useRef } from 'react';
import { previewUrlFor } from './previewUrlFor';
import { prefersReducedMotion } from './ProjectCard';
export function CardImage({ imageURL, videoURL }) {
  const previewUrl = previewUrlFor(videoURL);
  return (
    <div
      className={`card-image${previewUrl ? ' card-preview' : ''}`}
      style={{ backgroundImage: `url(${imageURL})` }}
    >
        <iframe
          src={previewUrl}
          id={previewUrl}
          loading="lazy"
          title='Project video preview'
          allow='autoplay; fullscreen; picture-in-picture'
          allowFullScreen
          className="loaded"
        />
    </div>
  );
}
