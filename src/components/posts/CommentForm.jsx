import { useState } from "react";
import { faPaperPlane, faSpinner } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export default function CommentForm({ onSubmit, autoFocus = false }) {
  const [text, setText] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    const content = text.trim();
    if (!content || isSubmitting) return;

    setIsSubmitting(true);
    const ok = await onSubmit(content);
    setIsSubmitting(false);
    if (ok) setText("");
  }

  return (
    <form onSubmit={handleSubmit} className="flex items-center gap-2">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Write a comment..."
        aria-label="Write a comment"
        autoFocus={autoFocus}
        maxLength={500}
        className="grow rounded-full border border-gray-300/40 bg-gray-100 px-4 py-2 focus:border-blue-500 focus:outline-none"
      />
      <button
        type="submit"
        disabled={!text.trim() || isSubmitting}
        aria-label="Send comment"
        className="flex size-10 cursor-pointer items-center justify-center rounded-full bg-blue-500 text-white hover:bg-blue-600 disabled:cursor-not-allowed disabled:bg-gray-300"
      >
        <FontAwesomeIcon
          icon={isSubmitting ? faSpinner : faPaperPlane}
          className={isSubmitting ? "animate-spin" : ""}
        />
      </button>
    </form>
  );
}
