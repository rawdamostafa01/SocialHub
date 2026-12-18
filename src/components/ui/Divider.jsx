export default function Divider({ text }) {
  return (
    <div className="relative mb-3 text-center before:absolute before:left-0 before:top-1/2 before:h-[.5px] before:w-1/3 before:bg-linear-to-r before:from-transparent before:via-gray-400 before:to-transparent after:absolute after:right-0 after:top-1/2 after:h-[.5px] after:w-1/3 after:bg-linear-to-r after:from-transparent after:via-gray-400 after:to-transparent">
      <span className="text-sm text-gray-500">{text}</span>
    </div>
  );
}
