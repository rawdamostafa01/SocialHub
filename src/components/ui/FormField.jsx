import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

const inputClass =
  "w-full rounded-lg border border-gray-300/20 bg-gray-100 py-1 pl-8 focus:border-blue-500 focus:outline-none lg:py-1.5";
const iconClass = "absolute left-2 top-5 -translate-y-1/2 text-gray-400";

export default function FormField({
  inputType = "input", // "input" | "select" | "textarea"
  type = "text",
  id,
  name,
  label,
  icon,
  placeholder,
  value,
  onChange,
  onBlur,
  touched,
  error,
  serverError,
  options = [],
  autoComplete,
}) {
  const commonProps = { id, name, value, onChange, onBlur, className: inputClass };

  function renderControl() {
    switch (inputType) {
      case "select":
        return (
          <select {...commonProps} autoComplete={autoComplete}>
            {options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.text}
              </option>
            ))}
          </select>
        );
      case "textarea":
        return <textarea {...commonProps} placeholder={placeholder} />;
      default:
        return (
          <input
            {...commonProps}
            type={type}
            placeholder={placeholder}
            autoComplete={autoComplete}
          />
        );
    }
  }

  return (
    <div>
      <label htmlFor={id} className="text-gray-500">
        {label}
      </label>
      <div className="relative">
        {renderControl()}
        {icon && <FontAwesomeIcon icon={icon} className={iconClass} />}
      </div>
      {touched && error ? (
        <p className="p-1 text-sm text-red-500">{`* ${error}`}</p>
      ) : null}
      {serverError && (
        <p className="p-1 text-sm text-red-500">{`* ${serverError}`}</p>
      )}
    </div>
  );
}
