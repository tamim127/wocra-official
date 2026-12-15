import type { MediaAsset, MosaicTile } from '@app-types/content';
import { InstagramIcon, ArrowRight } from '@components/ui/Icons';
import styles from './CommunityMosaic.module.css';

interface CommunityMosaicProps {
  id?: string;
  heading: string;
  headingAccent: string;
  instagramUrl: string;
  instagramHandle: string;
  whoBelongsHref: string;
  whoBelongsLabel?: string;
  rowA: MosaicTile[];
  rowB: MosaicTile[];
  media: Record<string, MediaAsset>;
}

/**
 * "A community for professionals, founders, and the leaders who open doors."
 * Two infinite marquee rows of community photos and pillar words (CSS
 * animation; paused by the motion toggle; static under reduced motion).
 */
export function CommunityMosaic({ id, heading, headingAccent, instagramUrl, instagramHandle, whoBelongsHref, whoBelongsLabel = 'Who belongs', rowA, rowB, media }: CommunityMosaicProps) {
  return (
    <section id={id} className={styles.section}>
      <div className={styles.head} data-reveal>
        <h2 className={styles.heading}>
          {heading} <em className={styles.accent}>{headingAccent}</em>
        </h2>
        <div className={styles.links}>
          <a className="tlink" href={instagramUrl} target="_blank" rel="noopener noreferrer">
            <InstagramIcon />
            Follow {instagramHandle}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          <a className="tlink" href={whoBelongsHref}>
            {whoBelongsLabel} <ArrowRight />
          </a>
        </div>
      </div>

      <div className={styles.rows} role="group" aria-label={`Latest from ${instagramHandle} on Instagram`}>
        <Row tiles={rowA} media={media} height={300} direction="left" instagramUrl={instagramUrl} />
        <Row tiles={rowB} media={media} height={220} direction="right" instagramUrl={instagramUrl} />
      </div>
    </section>
  );
}

interface RowProps {
  tiles: MosaicTile[];
  media: Record<string, MediaAsset>;
  height: number;
  direction: 'left' | 'right';
  instagramUrl: string;
}

function Row({ tiles, media, height, direction, instagramUrl }: RowProps) {
  // Duplicate the list for a seamless loop; copies are hidden from assistive tech and tab order.
  const loop = [...tiles.map((t) => ({ tile: t, copy: false })), ...tiles.map((t) => ({ tile: t, copy: true }))];
  return (
    <div className={styles.viewport}>
      <div className={`${styles.track} ${direction === 'left' ? styles.left : styles.right}`}>
        {loop.map(({ tile, copy }, i) => (
          <Tile key={`${tile.id}-${i}`} tile={tile} media={media} height={height} copy={copy} instagramUrl={instagramUrl} />
        ))}
      </div>
    </div>
  );
}

function Tile({ tile, media, height, copy, instagramUrl }: { tile: MosaicTile; media: Record<string, MediaAsset>; height: number; copy: boolean; instagramUrl: string }) {
  const style = { width: tile.width, height };
  const a11y = copy ? { 'aria-hidden': true as const, tabIndex: -1 } : { 'aria-label': `Instagram post: ${tile.label}` };

  if (tile.kind === 'word') {
    return (
      <a className={`${styles.tile} ${styles.word}`} href={instagramUrl} target="_blank" rel="noopener noreferrer" style={{ ...style, background: tile.background }} {...a11y}>
        <span className={styles.wordText} style={{ color: tile.foreground }}>
          {tile.word}
        </span>
        <Overlay />
      </a>
    );
  }

  const asset = media[tile.imageId];
  return (
    <a className={styles.tile} href={instagramUrl} target="_blank" rel="noopener noreferrer" style={style} {...a11y}>
      {asset && (
        <img
          src={asset.src}
          alt=""
          width={asset.width}
          height={asset.height}
          loading="lazy"
          decoding="async"
          style={{ objectPosition: tile.focalPoint ?? asset.focalPoint }}
        />
      )}
      <Overlay />
    </a>
  );
}

function Overlay() {
  return (
    <span className={styles.overlay} aria-hidden="true">
      <InstagramIcon width={18} height={18} />
      View on Instagram
    </span>
  );
}
