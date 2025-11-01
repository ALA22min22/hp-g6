
import React from "react";
import { FaShareNodes } from "react-icons/fa6";
import { Link } from "react-router-dom";

export default function NewsCard({ data }) {
  if (!data) return null;

  const {
    id,
    title,
    author = {},
    thumbnail_url,
    details,
    tags = [],
    rating = {},
    total_view,
    others = {},
  } = data;

  const formattedDate = author?.published_date
    ? new Date(author.published_date).toLocaleDateString(undefined, {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "";

  const truncate = (text, n = 300) =>
    text && text.length > n ? text.slice(0, n) + "..." : text;

  // star icons with orange color when filled
  const Star = ({ filled }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className={`w-5 h-5 inline-block ${filled ? "text-orange-400" : "text-gray-200"}`}
      viewBox="0 0 20 20"
      fill="currentColor"
    >
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.957a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.37 2.448a1 1 0 00-.364 1.118l1.287 3.957c.3.921-.755 1.688-1.54 1.118l-3.37-2.448a1 1 0 00-1.176 0l-3.37 2.448c-.785.57-1.84-.197-1.54-1.118l1.287-3.957a1 1 0 00-.364-1.118L2.063 9.384c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 00.95-.69l1.286-3.957z" />
    </svg>
  );

  const renderStars = (num) => {
    const n = Math.round(num || 0);
    return (
      <div className="flex items-center gap-1">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} filled={i < n} />
        ))}
      </div>
    );
  };

  return (
    <article className="max-w-3xl mx-auto bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden mt-5">
      {/* header */}
      <div className="bg-base-200 px-5 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full overflow-hidden">
            <img src={author?.img} alt={author?.name} className="w-full h-full object-cover" />
          </div>
          <div>
            <div className="text-sm font-medium text-gray-800">{author?.name}</div>
            <div className="text-xs text-gray-500">{formattedDate}</div>
          </div>
        </div>

        <div className="flex items-center gap-2 text-gray-500">
          <button aria-label="bookmark" className="p-2 rounded hover:bg-gray-100">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 5v14l7-5 7 5V5a2 2 0 00-2-2H7a2 2 0 00-2 2z" />
            </svg>
          </button>
          <button aria-label="share" className="p-2 rounded hover:bg-gray-100">
            <FaShareNodes />
          </button>
        </div>
      </div>

      {/* title */}
      <div className="px-6 pt-6">
        <h1 className="text-2xl md:text-3xl font-extrabold text-gray-800 leading-tight">{title}</h1>
      </div>

      {/* image */}
      <div className="px-6 pt-4">
        <img src={thumbnail_url || data.image_url} alt={title} className="w-full h-64 md:h-80 object-cover rounded-xl shadow-sm" />
      </div>

      {/* excerpt + read more */}
      <div className="px-6 py-4">
        <p className="text-sm text-gray-600 leading-relaxed">
          {/* Following the screenshot style: small meta line then excerpt and orange read more */}
          <span className="text-gray-500">{formattedDate} | Tag Cloud Tags: </span>
          {tags.join(", ")} — {truncate(details, 280)}{' '}
          <Link to={`/news/${id}`} className="text-orange-500 font-medium">
            Read More
          </Link>
        </p>
      </div>

      {/* divider */}
      <div className="border-t border-gray-100"></div>

      {/* footer: rating left, views right */}
      <div className="px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div>{renderStars(rating.number)}</div>
          <div className="text-sm font-medium text-gray-700">{(rating.number || 0).toFixed(1)}</div>
        </div>

        <div className="flex items-center gap-2 text-gray-500">
          <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 5c-7 0-11 7-11 7s4 7 11 7 11-7 11-7-4-7-11-7zm0 10a3 3 0 110-6 3 3 0 010 6z" />
          </svg>
          <div className="text-sm font-medium">{(total_view || 0).toLocaleString()}</div>
        </div>
      </div>
    </article>
  );
}

