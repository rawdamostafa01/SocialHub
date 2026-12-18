import api from "./api";

export async function getPosts({ page = 1, limit = 10 } = {}) {
  const { data } = await api.get("/posts", { params: { page, limit } });
  return data.data;
}

export async function getPost(id) {
  const { data } = await api.get(`/posts/${id}`);
  return data.data.post;
}

export async function createPost({ body, image }) {
  const formData = new FormData();
  formData.append("body", body);
  if (image) {
    formData.append("image", image);
  }
  const { data } = await api.post("/posts", formData);
  return data;
}

// One request that toggles: like if not liked, unlike if already liked.
export async function toggleLike(id) {
  const { data } = await api.put(`/posts/${id}/like`);
  return data;
}

export async function updatePost(id, { body, image }) {
  const formData = new FormData();
  formData.append("body", body);
  if (image) {
    formData.append("image", image);
  }
  const { data } = await api.put(`/posts/${id}`, formData);
  return data;
}

export async function deletePost(id) {
  const { data } = await api.delete(`/posts/${id}`);
  return data;
}
