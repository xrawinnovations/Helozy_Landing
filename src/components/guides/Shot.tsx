import Image from 'next/image';

type ShotProps = {
  /** Path under /public, e.g. "/guides/online-al-paper-class/board.png". Leave out until the screenshot exists. */
  src?: string;
  /** What the screenshot shows, written for someone who can't see it. */
  alt: string;
  caption?: string;
  width?: number;
  height?: number;
};

/**
 * A screenshot in a guide. Without `src` it renders a labelled empty slot, so a draft shows
 * exactly which screenshot is still missing. Published guides must have every `src` filled.
 */
export function Shot({ src, alt, caption, width = 1600, height = 1000 }: ShotProps) {
  return (
    <figure className="shot">
      {src ? (
        <Image src={src} alt={alt} width={width} height={height} sizes="(max-width: 760px) 100vw, 720px" />
      ) : (
        <div className="shot__slot" role="img" aria-label={`Screenshot to add: ${alt}`}>
          <span>Screenshot to add</span>
          <p>{alt}</p>
        </div>
      )}
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}
