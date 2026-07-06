import React, { useState } from 'react';
import Modal from '../components/Modal';
import { Calendar, User, Eye, BookOpen, RefreshCw } from 'lucide-react';
import { useApi, uploadsUrl } from '../hooks/useApi';

// Fallback placeholder image (inline SVG data URI)
const PLACEHOLDER =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='250' viewBox='0 0 400 250'%3E%3Crect width='400' height='250' fill='%23f1f5f9'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%2394a3b8' font-size='14' font-family='sans-serif'%3ENo Image%3C/text%3E%3C/svg%3E";

function SkeletonCard() {
  return (
    <div className="glass-card bg-white flex flex-col h-full animate-pulse">
      <div className="h-48 bg-slate-200 rounded-t-2xl" />
      <div className="p-5 flex flex-col gap-3 flex-1">
        <div className="flex gap-3">
          <div className="h-3 w-20 bg-slate-200 rounded-full" />
          <div className="h-3 w-24 bg-slate-200 rounded-full" />
        </div>
        <div className="h-4 w-3/4 bg-slate-200 rounded-full" />
        <div className="h-3 w-full bg-slate-100 rounded-full" />
        <div className="h-3 w-5/6 bg-slate-100 rounded-full" />
        <div className="mt-auto h-9 bg-slate-200 rounded-xl" />
      </div>
    </div>
  );
}

export default function Blogs() {
  const [activePost, setActivePost] = useState(null);
  const { data: posts, loading, error } = useApi('/public/blogs');

  return (
    <div className="flex flex-col">
      {/* Banner */}
      <section className="bg-gradient-to-r from-brand-green-dark to-brand-green text-white py-16 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight uppercase">Our Blogs</h1>
          <p className="text-slate-200 text-xs md:text-sm mt-3 max-w-xl mx-auto leading-relaxed">
            Stay informed with our direct project reviews, field updates, and events news.
          </p>
        </div>
      </section>

      {/* Main Grid */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Loading skeletons */}
          {loading && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3].map((i) => <SkeletonCard key={i} />)}
            </div>
          )}

          {/* Error state */}
          {!loading && error && (
            <div className="text-center py-16 flex flex-col items-center gap-4">
              <RefreshCw size={32} className="text-slate-300" />
              <p className="text-slate-500 font-bold text-sm">Could not load blog posts. Please try again later.</p>
            </div>
          )}

          {/* Empty state */}
          {!loading && !error && posts.length === 0 && (
            <div className="text-center py-16 flex flex-col items-center gap-3">
              <BookOpen size={40} className="text-slate-300" />
              <p className="text-slate-500 font-bold text-sm">No blog posts published yet — check back soon!</p>
            </div>
          )}

          {/* Blog cards grid */}
          {!loading && !error && posts.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {posts.map((post) => {
                const imgSrc = uploadsUrl(post.FeaturedImage) || PLACEHOLDER;
                const publishedDate = post.PublishedAt
                  ? new Date(post.PublishedAt).toLocaleDateString('en-PK', { year: 'numeric', month: 'short', day: 'numeric' })
                  : post.CreatedAt
                  ? new Date(post.CreatedAt).toLocaleDateString('en-PK', { year: 'numeric', month: 'short', day: 'numeric' })
                  : '—';

                return (
                  <div key={post.BlogId} className="glass-card bg-white flex flex-col h-full group">
                    {/* Image Cover */}
                    <div className="relative h-48 overflow-hidden rounded-t-2xl bg-slate-100">
                      <img
                        src={imgSrc}
                        alt={post.Title}
                        onError={(e) => { e.target.src = PLACEHOLDER; }}
                        className="w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-110"
                      />
                      {post.Category && (
                        <span className="absolute top-4 left-4 bg-brand-green text-white text-[9px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
                          {post.Category}
                        </span>
                      )}
                    </div>

                    {/* Details */}
                    <div className="p-5 flex flex-col flex-1">
                      <div className="flex items-center gap-3 text-[10px] text-slate-400 font-bold mb-3">
                        <span className="flex items-center gap-1">
                          <Calendar size={12} />
                          <span>{publishedDate}</span>
                        </span>
                        {post.AuthorName && (
                          <span className="flex items-center gap-1">
                            <User size={12} />
                            <span>{post.AuthorName}</span>
                          </span>
                        )}
                      </div>

                      <h3 className="font-bold text-slate-800 text-sm leading-snug mb-3 group-hover:text-brand-green transition-colors min-h-[40px]">
                        {post.Title}
                      </h3>
                      <p className="text-slate-500 text-xs leading-relaxed mb-6 flex-1 line-clamp-3">
                        {post.Excerpt || post.Content?.substring(0, 150) + '...'}
                      </p>

                      <button
                        onClick={() => setActivePost(post)}
                        className="w-full inline-flex items-center justify-center gap-1.5 bg-slate-100 hover:bg-brand-green hover:text-white text-slate-700 text-xs font-bold py-2.5 rounded-xl border border-slate-200 hover:border-brand-green transition-all"
                      >
                        <Eye size={14} />
                        <span>Read Full Article</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

        </div>
      </section>

      {/* Article Detail Modal */}
      {activePost && (
        <Modal
          isOpen={!!activePost}
          onClose={() => setActivePost(null)}
          title={activePost.Title}
        >
          <div className="flex flex-col gap-4">
            {/* Meta */}
            <div className="flex flex-wrap items-center gap-4 text-[11px] text-slate-400 font-semibold border-b border-slate-100 pb-2">
              {activePost.Category && (
                <span className="bg-brand-green/10 text-brand-green px-2 py-0.5 rounded-md text-[10px] uppercase">
                  {activePost.Category}
                </span>
              )}
              {activePost.PublishedAt && (
                <span>Published: {new Date(activePost.PublishedAt).toLocaleDateString('en-PK', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
              )}
              {activePost.AuthorName && <span>Author: {activePost.AuthorName}</span>}
            </div>

            {/* Banner image */}
            {uploadsUrl(activePost.FeaturedImage) && (
              <div className="w-full h-56 rounded-xl overflow-hidden shadow-inner bg-slate-100">
                <img
                  src={uploadsUrl(activePost.FeaturedImage)}
                  alt={activePost.Title}
                  onError={(e) => { e.target.style.display = 'none'; }}
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            {/* Content */}
            <div className="text-slate-650 text-xs sm:text-sm leading-relaxed whitespace-pre-line">
              {activePost.Content}
            </div>

            <button
              onClick={() => setActivePost(null)}
              className="mt-4 bg-slate-800 hover:bg-slate-900 text-white font-bold text-xs py-2 px-4 rounded-xl self-end"
            >
              Close Story
            </button>
          </div>
        </Modal>
      )}

    </div>
  );
}
