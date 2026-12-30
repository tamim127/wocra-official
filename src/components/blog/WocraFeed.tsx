import { useBlogFeed } from '../../hooks/blog/useBlogFeed';
import { categoryPath, formatCount, postMetaLine, postPath } from '../../wix/blog/posts';
import { imgAttrs } from '../../wix/media';
import type { BlogCategory, BlogTag, PostPage, PostSummary } from '../../wix/blog/types';
import { EmptyState } from '@components/common/States';
import styles from './WocraBlog.module.css';

interface Props {
  initialPage?: PostPage;
  initialCategoryId?: string | null;
  initialTagId?: string | null;
  initialCategories?: BlogCategory[];
  initialTags?: BlogTag[];
  emptyTitle?: string;
  emptyBody?: string;
}

/** Insights feed: live Wix Blog posts in the WOCRA design. Filters and paging run on Wix. */
export default function WocraFeed({ emptyTitle, emptyBody, ...props }: Props) {
  const { posts, categories, activeCategoryId, hasMore, loadMore, loadingMore, error } = useBlogFeed(props);
  const withPosts = categories.filter((c) => c.postCount > 0);

  return (
    <div>
      {withPosts.length > 1 && (
        <nav className={styles.pills} aria-label="Insight categories">
          <a className={styles.pill} href="/blog" aria-current={activeCategoryId === null ? 'page' : undefined}>
            All
          </a>
          {withPosts.map((c) => (
            <a key={c.id} className={styles.pill} href={categoryPath(c.slug)} aria-current={activeCategoryId === c.id ? 'page' : undefined}>
              {c.label}
            </a>
          ))}
        </nav>
      )}

      {error && (
        <p className={styles.error} role="alert">
          The articles couldn’t load. Please try again in a moment.
        </p>
      )}

      {posts === null ? (
        <ul className={styles.grid} aria-busy="true" aria-label="Loading articles">
          {[0, 1, 2].map((i) => (
            <li key={i} className={styles.skeleton} />
          ))}
        </ul>
      ) : posts.length === 0 ? (
        !error && <EmptyState title={emptyTitle ?? 'The first insights are on the way'}>{emptyBody ?? 'New articles appear here as soon as they are published.'}</EmptyState>
      ) : (
        <ul className={styles.grid}>
          {posts.map((p) => (
            <li key={p.id}>
              <WocraPostCard post={p} />
            </li>
          ))}
        </ul>
      )}

      {hasMore && (
        <div className={styles.more}>
          <button type="button" className="btn btn--line-ink" disabled={loadingMore} onClick={loadMore}>
            {loadingMore ? 'Loading…' : 'More articles'}
          </button>
        </div>
      )}
    </div>
  );
}

/** One post as a WOCRA card — only what the DTO carries (no invented bylines or counts). */
export function WocraPostCard({ post }: { post: PostSummary }) {
  const meta = postMetaLine(post);
  return (
    <a className={styles.card} href={postPath(post.slug)}>
      <div className={`ph ${styles.media}`}>
        {post.coverUrl ? <img {...imgAttrs(post.coverUrl, '(min-width: 1024px) 33vw, 100vw', 9 / 16)} alt={post.coverAlt} /> : <span className={styles.noImage} aria-hidden="true" />}
      </div>
      <div className={styles.body}>
        {meta && (
          <time className={styles.meta} dateTime={post.dateISO}>
            {meta}
          </time>
        )}
        <h3 className={styles.title}>{post.title}</h3>
        {post.excerpt && <p className={styles.excerpt}>{post.excerpt}</p>}
        {(post.authorName || post.viewCount !== undefined) && (
          <p className={styles.byline}>
            {post.authorName}
            {post.authorName && post.viewCount !== undefined && ' · '}
            {post.viewCount !== undefined && `${formatCount(post.viewCount)} views`}
          </p>
        )}
      </div>
    </a>
  );
}
