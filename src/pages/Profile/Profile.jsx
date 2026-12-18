import Navbar from "../../components/layout/Navbar";
import ProfilePhoto from "../../components/profile/ProfilePhoto";
import PostCard from "../../components/posts/PostCard";
import PostCardSkeleton from "../../components/posts/PostCardSkeleton";
import useAuth from "../../hooks/useAuth";
import useUserPosts from "../../hooks/useUserPosts";

export default function Profile() {
  const { user } = useAuth();
  const { posts, error, isLoading, removePost } = useUserPosts(user?._id);

  return (
    <>
      <Navbar />
      <div className="mx-auto max-w-xl space-y-4 py-8">
        {/* User card */}
        <section className="flex items-center gap-4 rounded-2xl bg-white p-6 shadow">
          {user ? (
            <>
              <ProfilePhoto user={user} />
              <div>
                <h1 className="text-2xl font-bold text-gray-800">{user.name}</h1>
                <p className="text-gray-500">{user.email}</p>
                {posts && (
                  <p className="mt-1 text-sm text-gray-500">
                    {posts.length} {posts.length === 1 ? "post" : "posts"}
                  </p>
                )}
              </div>
            </>
          ) : (
            <div className="flex animate-pulse items-center gap-4">
              <div className="size-20 rounded-full bg-gray-200" />
              <div className="space-y-2">
                <div className="h-5 w-40 rounded bg-gray-200" />
                <div className="h-4 w-56 rounded bg-gray-200" />
              </div>
            </div>
          )}
        </section>

        <h2 className="text-xl font-semibold text-gray-500">My posts</h2>

        {(isLoading || !user) && <PostCardSkeleton />}

        {error && (
          <p role="alert" className="rounded-2xl bg-white p-6 text-center text-red-500 shadow">
            {error}
          </p>
        )}

        {posts && posts.length === 0 && (
          <p className="rounded-2xl bg-white p-6 text-center shadow">
            You haven&apos;t shared any posts yet.
          </p>
        )}

        {posts?.map((post) => (
          <PostCard key={post._id} postinfo={post} onDeleted={removePost} />
        ))}
      </div>
    </>
  );
}
