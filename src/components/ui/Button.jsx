import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export default function Button({ icon, text, className = "", iconClass = "" }) {
  return (
    <button
      type="button"
      className={`${className} rounded-2xl border border-gray-300 px-3 py-1.5 transition-all duration-300 hover:bg-gray-100`}
    >
      <FontAwesomeIcon
        className={`${iconClass} mr-1 text-red-500`}
        icon={icon}
      />
      <span>{text}</span>
    </button>
  );
}
