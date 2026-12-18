import { useEffect, useState } from "react";
import { getPost } from "../services/postService";
import getErrorMessage from "../utils/getErrorMessage";

export default function usePost(id) {
  // Keep the id together with the result so a result is never shown
  // for a different post.
  const [result, setResult] = useState({ id: null, post: null, error: null });

  useEffect(() => {
    let ignore = false;

    getPost(id)
      .then((post) => {
        if (!ignore) setResult({ id, post, error: null });
      })
      .catch((err) => {
        if (!ignore) {
          setResult({
            id,
            post: null,
            error: getErrorMessage(err, "Could not load this post."),
          });
        }
      });

    return () => {
      ignore = true;
    };
  }, [id]);

  const isCurrent = result.id === id;
  return {
    post: isCurrent ? result.post : null,
    error: isCurrent ? result.error : null,
    isLoading: !isCurrent,
  };
}
