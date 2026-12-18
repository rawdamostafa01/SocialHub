import { Link } from "react-router";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-3">
      <h1 className="text-6xl font-bold text-blue-500">404</h1>
      <p className="text-gray-500">Sorry, this page does not exist.</p>
      <Link
        to="/"
        className="rounded-lg bg-blue-500 px-4 py-2 text-white hover:bg-blue-600"
      >
        Back to home
      </Link>
    </div>
  );
}
