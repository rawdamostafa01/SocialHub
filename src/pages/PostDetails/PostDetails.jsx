import { Link, useNavigate, useParams } from "react-router";
import Navbar from "../../components/layout/Navbar";
import PostCard from "../../components/posts/PostCard";
import PostCardSkeleton from "../../components/posts/PostCardSkeleton";
import usePost from "../../hooks/usePost";

export default function PostDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { post, error, isLoading } = usePost(id);

  return (
    <>
      <Navbar />
      <div className="mx-auto max-w-xl py-8">
        {isLoading && <PostCardSkeleton />}

        {error && (
          <div role="alert" className="rounded-2xl bg-white p-6 text-center shadow">
            <p className="mb-3 text-red-500">{error}</p>
            <Link to="/" className="text-blue-500 hover:underline">
              Back to home
            </Link>
          </div>
        )}

        {post && (
          <PostCard
            postinfo={post}
            commentlimit={100}
            alwaysShowCommentBox
            onDeleted={() => navigate("/", { replace: true })}
          />
        )}
      </div>
    </>
  );
}
