import { useRef, useState } from "react";
import { faCamera, faSpinner } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { toast } from "react-toastify";
import useAuth from "../../hooks/useAuth";
import { uploadPhoto } from "../../services/userService";
import getErrorMessage from "../../utils/getErrorMessage";

const MAX_SIZE = 5 * 1024 * 1024;
const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];

export default function ProfilePhoto({ user }) {
  const { refreshUser } = useAuth();
  const inputRef = useRef(null);
  const [isUploading, setIsUploading] = useState(false);

  async function handleChange(e) {
    const file = e.target.files?.[0];
    e.target.value = ""; // lets the user pick the same file again
    if (!file) return;

    if (!ALLOWED_TYPES.includes(file.type)) {
      toast.error("Please choose a JPEG, PNG or WEBP image.");
      return;
    }
    if (file.size > MAX_SIZE) {
      toast.error("The image is too large. Maximum size is 5MB.");
      return;
    }

    setIsUploading(true);
    try {
      await uploadPhoto(file);
      await refreshUser();
      toast.success("Profile photo updated");
    } catch (error) {
      toast.error(getErrorMessage(error, "Could not upload the photo."));
    } finally {
      setIsUploading(false);
    }
  }

  return (
    <div className="relative size-20 shrink-0">
      <img
        className="size-20 rounded-full object-cover"
        src={user.photo || "/avatar-placeholder.svg"}
        alt={user.name}
      />
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        disabled={isUploading}
        aria-label="Change profile photo"
        className="absolute -bottom-1 -right-1 flex size-8 cursor-pointer items-center justify-center rounded-full bg-blue-500 text-white shadow hover:bg-blue-600 disabled:cursor-not-allowed disabled:opacity-70"
      >
        <FontAwesomeIcon
          icon={isUploading ? faSpinner : faCamera}
          className={isUploading ? "animate-spin" : ""}
        />
      </button>
      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        className="hidden"
        onChange={handleChange}
      />
    </div>
  );
}
