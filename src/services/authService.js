import api from "./api";

export async function signIn(values) {
  const { data } = await api.post("/users/signin", values);
  return data;
}

export async function signUp(values) {
  const { data } = await api.post("/users/signup", values);
  return data;
}
