import { Link } from 'react-router-dom';
import { Link2, User } from 'lucide-react';

/**
 * BlogCard — Shadowed news card matching reference `.dl-blog-wrapper` / `.shadow-style`
 *
 * - 570×278 (~2.05:1) thumbnail aspect ratio
 * - Subtle hover overlay with Link icon
 * - Title + author meta (`By pakbusinessconsultants`)
 */
export default function BlogCard({ title, to, author, image, remoteFallback, alt }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded bg-white shadow-[0_6px_24px_rgba(0,0,0,0.08)] transition-transform duration-300 hover:-translate-y-1">
      <Link to={to} className="relative block aspect-[570/278] overflow-hidden bg-gray-100">
        <img
          src={image}
          alt={alt || title}
          loading="lazy"
          onError={(e) => {
            if (remoteFallback && e.currentTarget.src !== remoteFallback) {
              e.currentTarget.src = remoteFallback;
            }
          }}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span
          className="absolute inset-0 flex items-center justify-center bg-navy-900/40 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          aria-hidden="true"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-navy-900 shadow">
            <Link2 className="h-4 w-4" />
          </span>
        </span>
      </Link>

      <div className="flex flex-1 flex-col justify-between p-5">
        <h3 className="mb-3 text-base font-bold leading-snug text-text-primary transition-colors group-hover:text-brand-blue md:text-lg">
          <Link to={to}>{title}</Link>
        </h3>

        <div className="flex items-center gap-1.5 text-[13px] text-text-meta">
          <User className="h-3.5 w-3.5" aria-hidden="true" />
          <span>By {author}</span>
        </div>
      </div>
    </article>
  );
}
