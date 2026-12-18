import { useState } from "react";

// isOwner  -> show Edit / Delete
// onEdit   -> async (newText) => true/false
// onDelete -> async () => void
export default function CommentCard({ comment, isOwner, onEdit, onDelete }) {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  const author = comment?.commentCreator ?? comment?.user ?? {};
  const content = comment?.content || comment?.commentContent || "";
  const createdAt = comment?.createdAt
    ? new Date(comment.createdAt).toLocaleDateString()
    : "";

  function startEditing() {
    setDraft(content);
    setIsEditing(true);
  }

  async function handleSave(e) {
    e.preventDefault();
    const text = draft.trim();
    if (!text || isSaving) return;

    setIsSaving(true);
    const ok = await onEdit(text);
    setIsSaving(false);
    if (ok) setIsEditing(false);
  }

  return (
    <div className="section-comment flex items-start gap-2">
      <img
        className="size-10 shrink-0 rounded-full object-cover"
        src={author.photo || "/avatar-placeholder.svg"}
        alt={author.name || "Comment author"}
        loading="lazy"
      />
      <div className="comment-body min-w-0 grow">
        {isEditing ? (
          <form onSubmit={handleSave} className="space-y-2">
            <input
              type="text"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              aria-label="Edit comment"
              autoFocus
              className="w-full rounded-2xl border border-gray-300 px-4 py-2 focus:border-blue-500 focus:outline-none"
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
          <>
            <div className="comment rounded-2xl border border-gray-500/20 p-4">
              {author.name && (
                <p className="text-sm font-semibold text-gray-700">
                  {author.name}
                </p>
              )}
              <p className="wrap-break-word text-gray-500">{content}</p>
            </div>
            <div className="act flex items-center gap-3 px-1 *:text-sm">
              {createdAt && <span>{createdAt}</span>}
              {isOwner && (
                <>
                  <button
                    onClick={startEditing}
                    className="cursor-pointer hover:text-blue-500"
                  >
                    Edit
                  </button>
                  <button
                    onClick={onDelete}
                    className="cursor-pointer hover:text-red-500"
                  >
                    Delete
                  </button>
                </>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
