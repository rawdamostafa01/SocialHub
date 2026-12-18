import { useCallback, useState } from "react";
import { Link } from "react-router";
import {
  faThumbsUp as faThumbsUpRegular,
  faCommenting,
} from "@fortawesome/free-regular-svg-icons";
import {
  faEllipsisVertical,
  faPenToSquare,
  faThumbsUp,
  faTrash,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import CommentCard from "./CommentCard";
import CommentForm from "./CommentForm";
import useAuth from "../../hooks/useAuth";
import usePostActions from "../../hooks/usePostActions";

export default function PostCard({
  postinfo,
  commentlimit = 2,
  onDeleted,
  alwaysShowCommentBox = false,
}) {
  const { user } = useAuth();

  // The card keeps its own copy of the post, so like / comment / edit
  // update the screen immediately. When the parent sends a NEW post
  // object (after a refresh) we go back to showing that one.
  const [local, setLocal] = useState({ source: postinfo, value: null });
  const post = local.source === postinfo && local.value ? local.value : postinfo;
  const replacePost = useCallback(
    (value) => setLocal({ source: postinfo, value }),
    [postinfo],
  );

  const [menuOpen, setMenuOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [showCommentBox, setShowCommentBox] = useState(false);

  const actions = usePostActions({
    post,
    userId: user?._id,
    replacePost,
    onDeleted,
  });

  const author = post?.user ?? {};
  const comments = post?.comments ?? [];
  const isOwner = Boolean(user?._id) && author._id === user._id;
  const createdAt = post?.createdAt
    ? new Date(post.createdAt).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "";

  function startEditing() {
    setDraft(post.body || "");
    setIsEditing(true);
    setMenuOpen(false);
  }

  async function handleSave(e) {
    e.preventDefault();
    const body = draft.trim();
    if (!body || isSaving) return;

    setIsSaving(true);
    const ok = await actions.editPost(body);
    setIsSaving(false);
    if (ok) setIsEditing(false);
  }

  function handleDelete() {
    setMenuOpen(false);
    actions.deletePost();
  }

  return (
    <article className="card-post space-y-3 rounded-2xl bg-white p-8 shadow">
      <div className="header flex items-center justify-between">
        <div className="flex items-center gap-2">
          <img
            className="size-10 rounded-full object-cover"
            src={author.photo || "/avatar-placeholder.svg"}
            alt={author.name || "Post author"}
            loading="lazy"
          />
          <div className="info-auth">
            <h2>{author.name || "Unknown user"}</h2>
            {createdAt && (
              <time
                className="-m-1.5 block text-sm text-gray-500"
                dateTime={post.createdAt}
              >
                <Link to={`/post/${post._id}`}>{createdAt}</Link>
              </time>
            )}
          </div>
        </div>

        {isOwner && (
          <div className="relative">
            <button
              className="icon cursor-pointer px-2"
              aria-label="Post options"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((open) => !open)}
            >
              <FontAwesomeIcon icon={faEllipsisVertical} />
            </button>
            {menuOpen && (
              <div className="absolute right-0 z-10 mt-1 w-32 overflow-hidden rounded-xl bg-white text-sm shadow-lg ring-1 ring-gray-200">
                <button
                  onClick={startEditing}
                  className="flex w-full cursor-pointer items-center gap-2 px-3 py-2 hover:bg-gray-100"
                >
                  <FontAwesomeIcon icon={faPenToSquare} /> Edit
                </button>
                <button
                  onClick={handleDelete}
                  className="flex w-full cursor-pointer items-center gap-2 px-3 py-2 text-red-500 hover:bg-gray-100"
                >
                  <FontAwesomeIcon icon={faTrash} /> Delete
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      <figure>
        {isEditing ? (
          <form onSubmit={handleSave} className="mb-4 space-y-2">
            <textarea
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              aria-label="Edit post"
              maxLength={200}
              autoFocus
              className="w-full rounded-lg border border-gray-300 bg-gray-100 p-2 focus:border-blue-500 focus:outline-none"
            />
            <div className="flex gap-2 text-sm">
              <button
                type="submit"
                disabled={!draft.trim() || isSaving}
                className="cursor-pointer rounded-lg bg-blue-500 px-3 py-1 text-white hover:bg-blue-600 disabled:opacity-60"
              >
                {isSaving ? "Saving..." : "Save"}
              </button>
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="cursor-pointer rounded-lg px-3 py-1 hover:bg-gray-100"
              >
                Cancel
              </button>
            </div>
          </form>
        ) : (
          <figcaption className="mb-4 text-gray-500">
            {post?.body || ""}
          </figcaption>
        )}
        {post?.image && (
          <div className="-mx-8">
            <img
              className="h-120 w-full object-cover object-center"
              src={post.image}
              alt={post.body || "Post"}
              loading="lazy"
            />
          </div>
        )}
      </figure>

      <div className="reaction flex items-center justify-between">
        <span>{actions.likesCount} likes</span>
        <span>{comments.length} comments</span>
      </div>

      <div className="btn-react -mx-8 flex items-center justify-around gap-2 border-y border-gray-400/80 p-2">
        <button
          onClick={actions.toggleLike}
          aria-pressed={actions.isLiked}
          className={`grow cursor-pointer rounded-xl p-2 hover:bg-gray-100 ${
            actions.isLiked ? "font-semibold text-blue-500" : ""
          }`}
        >
          <FontAwesomeIcon
            icon={actions.isLiked ? faThumbsUp : faThumbsUpRegular}
          />
          <span className="ml-1">{actions.isLiked ? "Liked" : "Like"}</span>
        </button>
        <button
          onClick={() => setShowCommentBox((open) => !open)}
          className="grow cursor-pointer rounded-xl p-2 hover:bg-gray-100"
        >
          <FontAwesomeIcon icon={faCommenting} />
          <span className="ml-1">Comment</span>
        </button>
      </div>

      {(showCommentBox || alwaysShowCommentBox) && (
        <CommentForm
          onSubmit={actions.addComment}
          autoFocus={!alwaysShowCommentBox}
        />
      )}

      {comments.slice(0, commentlimit).map((comment) => {
        const commentAuthor = comment.commentCreator ?? comment.user ?? {};
        return (
          <CommentCard
            key={comment._id}
            comment={comment}
            isOwner={Boolean(user?._id) && commentAuthor._id === user._id}
            onEdit={(content) => actions.editComment(comment._id, content)}
            onDelete={() => actions.deleteComment(comment._id)}
          />
        );
      })}

      {comments.length > commentlimit && (
        <Link
          to={`/post/${post._id}`}
          className="block text-sm text-blue-500 hover:underline"
        >
          View all {comments.length} comments
        </Link>
      )}
    </article>
  );
}
