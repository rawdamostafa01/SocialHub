import api from "./api";

// Logged-in user's own data (name, email, photo, _id ...)
export async function getMyProfile() {
  const { data } = await api.get("/users/profile-data");
  return data.data.user ?? data.data;
}

// All posts written by one user
export async function getUserPosts(userId) {
  const { data } = await api.get(`/users/${userId}/posts`);
  const result = data.data.posts ?? data.data;
  return Array.isArray(result) ? result : [];
}

// Change the profile photo. The API expects a file in a field called "photo".
export async function uploadPhoto(file) {
  const formData = new FormData();
  formData.append("photo", file);
  const { data } = await api.put("/users/upload-photo", formData);
  return data;
}
