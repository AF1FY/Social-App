import React from 'react'
import './PostSkeleton.module.css'
const PostSkeleton = () => {
  return (
    // We define CSS variables for our skeleton colors here.
    // Tailwind's `dark:` variant changes these variables when dark mode is active.
    <div className="duck rounded-xl p-6 pb-4 dark:bg-slate-800 my-4 bg-white shadow-md
                    [--skeleton-bg:theme(colors.slate.200)] [--skeleton-highlight:theme(colors.slate.100)]
                    dark:[--skeleton-bg:theme(colors.slate.700)] dark:[--skeleton-highlight:theme(colors.slate.600)]">
      {/* --- Skeleton for Postpublisher --- */}
      <div id="post-header" className="container flex justify-between items-center">
        <div className="flex gap-4 items-center">
          <div className="skeleton-element rounded-full size-12"></div>
          <div className="flex-col space-y-2">
            <div className="skeleton-element h-5 w-32 rounded"></div>
            <div className="skeleton-element h-4 w-24 rounded"></div>
          </div>
        </div>
        <div className="skeleton-element size-8 rounded"></div>
      </div>

      {/* --- Skeleton for Post Content --- */}
      <div id="post-caption" className="container my-4">
        {/* Caption text */}
        <div className="space-y-2 mb-4">
          <div className="skeleton-element h-4 w-full rounded"></div>
          <div className="skeleton-element h-4 w-5/6 rounded"></div>
        </div>

        {/* Image */}
        <div className="skeleton-element w-full my-2 rounded-md h-80"></div>

        {/* Show/Hide comments button */}
        <div className="skeleton-element h-5 w-32 my-3 rounded"></div>

        {/* --- Skeleton for Comment Section --- */}
        <div className="bg-gray-200 dark:bg-gray-900 rounded-md container px-4 py-6">
          {/* Commentpublisher */}
          <div className="flex justify-between items-center">
            <div className="flex gap-2 items-center">
              <div className="skeleton-element rounded-full size-10"></div>
              <div className="flex items-end gap-4">
                <div className="skeleton-element h-5 w-28 rounded"></div>
                <div className="skeleton-element h-4 w-20 rounded"></div>
              </div>
            </div>
          </div>
          {/* Comment text */}
          <div className="skeleton-element h-4 w-full mt-4 rounded"></div>
        </div>

        {/* --- Skeleton for Add Comment Form --- */}
        <div className="bg-gray-200 dark:bg-gray-900 p-4 my-4 rounded-md">
          <div className="flex justify-between items-center">
            <div className="skeleton-element rounded-md w-[90%] h-12"></div>
            <div className="skeleton-element rounded-full size-8"></div>
          </div>
        </div>
      </div>

      {/* --- CSS for the Shimmer Animation --- */}
      <style>{`
        @keyframes shimmer {
          0% {
            background-position: -1000px 0;
          }
          100% {
            background-position: 1000px 0;
          }
        }

        .skeleton-element {
          animation: shimmer 2.2s linear infinite;
          background-repeat: no-repeat;
          background-size: 2000px 100%;
          
          /* The gradient now uses the CSS variables defined in the className above */
          background-color: var(--skeleton-bg);
          background-image: linear-gradient(
            to right,
            var(--skeleton-bg) 0%,
            var(--skeleton-highlight) 20%,
            var(--skeleton-bg) 40%,
            var(--skeleton-bg) 100%
          );
        }
      `}</style>
    </div>
  );
};
export default PostSkeleton