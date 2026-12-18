import Feed from "../../components/posts/Feed";
import Navbar from "../../components/layout/Navbar";
import LeftSidebar from "../../components/layout/LeftSidebar";
import RightSidebar from "../../components/layout/RightSidebar";
import UploadPost from "../../components/posts/UploadPost";
import usePosts from "../../hooks/usePosts";

// Sidebars stay fixed in place (sticky); only the middle column scrolls.
const sidebarClass =
  "hidden lg:block sticky top-24 h-[calc(100vh-7rem)] self-start overflow-y-auto [scrollbar-width:none]";

export default function Home() {
  const { posts, isLoading, isLoadingMore, hasMore, error, refresh, loadMore, removePost } =
    usePosts();

  return (
    <>
      <Navbar />
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 py-6 lg:grid-cols-[260px_minmax(0,1fr)_300px]">
        <aside className={sidebarClass}>
          <LeftSidebar />
        </aside>

        <main className="min-w-0">
          <UploadPost onPostCreated={refresh} />
          <Feed
            posts={posts}
            isLoading={isLoading}
            isLoadingMore={isLoadingMore}
            hasMore={hasMore}
            error={error}
            onLoadMore={loadMore}
            onRetry={refresh}
            onPostDeleted={removePost}
          />
        </main>

        <aside className={sidebarClass}>
          <RightSidebar />
        </aside>
      </div>
    </>
  );
}
