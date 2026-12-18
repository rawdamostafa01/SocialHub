import api from "./api";

// The API expects the comment text in a field called "content" (FormData).
function buildFormData({ content, image }) {
  const formData = new FormData();
  formData.append("content", content);
  if (image) {
    formData.append("image", image);
  }
  return formData;
}

export async function addComment(postId, { content, image }) {
  const { data } = await api.post(
    `/posts/${postId}/comments`,
    buildFormData({ content, image }),
  );
  return data;
}

export async function updateComment(postId, commentId, { content }) {
  const { data } = await api.put(
    `/posts/${postId}/comments/${commentId}`,
    buildFormData({ content }),
  );
  return data;
}

export async function deleteComment(postId, commentId) {
  const { data } = await api.delete(`/posts/${postId}/comments/${commentId}`);
  return data;
}
