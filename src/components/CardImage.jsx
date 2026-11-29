import { useState, useEffect, useRef } from 'react';
import { previewUrlFor } from './previewUrlFor';
import { prefersReducedMotion } from './ProjectCard';

// True while the element is on (or near) screen. Previews only load then,
// and unloading them when they leave pauses them.
function useNearViewport(ref, enabled) {
  const [near, setNear] = useState(false);
  useEffect(() => {
    if (!enabled || !ref.current || !('IntersectionObserver' in window) || prefersReducedMotion()) return;
    const observer = new IntersectionObserver(
      ([entry]) => setNear(entry.isIntersecting),
      { rootMargin: '200px 0px' }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref, enabled]);
  return near;
}
export function CardImage({ imageURL, videoURL }) {
  const previewUrl = previewUrlFor(videoURL);
  const ref = useRef(null);
  const showPreview = useNearViewport(ref, Boolean(previewUrl));
  const [loaded, setLoaded] = useState(false);

  useEffect(() => { if (!showPreview) setLoaded(false); }, [showPreview]);

  return (
    <div
      ref={ref}
      className={`card-image${previewUrl ? ' card-preview' : ''}`}
      style={{ backgroundImage: `url(${imageURL})` }}
    >
      {showPreview && (
        <iframe
          src={previewUrl}
          title='Project video preview'
          allow='autoplay; fullscreen; picture-in-picture'
          allowFullScreen
          className={loaded ? 'loaded' : undefined}
          onLoad={() => setLoaded(true)} />
      )}
    </div>
  );
}
