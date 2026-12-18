// Returns a safe, readable message from any axios error.
export default function getErrorMessage(
  error,
  fallback = "Something went wrong. Please try again.",
) {
  if (error?.response?.data?.message) {
    return error.response.data.message;
  }
  if (error?.code === "ERR_NETWORK") {
    return "Network error. Please check your internet connection.";
  }
  return fallback;
}
