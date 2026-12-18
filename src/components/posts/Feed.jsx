import PostCard from "./PostCard";
import PostCardSkeleton from "./PostCardSkeleton";

export default function Feed({
  posts,
  isLoading,
  isLoadingMore,
  hasMore,
  error,
  onLoadMore,
  onRetry,
  onPostDeleted,
}) {
  return (
    <section className="py-6">
      <div>
        <h2 className="text-xl font-semibold text-gray-500">Latest Posts</h2>

        {isLoading && (
          <div className="all-postes space-y-4">
            {[...Array(3)].map((_, index) => (
              <PostCardSkeleton key={index} />
            ))}
          </div>
        )}

        {error && (
          <div
            role="alert"
            className="mt-4 rounded-2xl bg-white p-6 text-center shadow"
          >
            <p className="mb-3 text-red-500">{error}</p>
            <button
              onClick={onRetry}
              className="cursor-pointer rounded-lg bg-blue-500 px-4 py-2 text-white hover:bg-blue-600"
            >
              Try again
            </button>
          </div>
        )}

        {posts && posts.length === 0 && (
          <p className="mt-4 rounded-2xl bg-white p-6 text-center shadow">
            No posts yet. Be the first to share something!
          </p>
        )}

        {posts && posts.length > 0 && (
          <div className="all-postes space-y-4">
            {posts.map((post) => (
              <PostCard
                key={post._id}
                postinfo={post}
                onDeleted={onPostDeleted}
              />
            ))}
          </div>
        )}

        {posts && hasMore && (
          <button
            onClick={onLoadMore}
            disabled={isLoadingMore}
            className="mx-auto mt-6 block cursor-pointer rounded-lg bg-white px-6 py-2 shadow hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isLoadingMore ? "Loading..." : "Load more"}
          </button>
        )}
      </div>
    </section>
  );
}
