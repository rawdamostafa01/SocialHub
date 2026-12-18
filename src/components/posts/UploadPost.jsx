import { useEffect, useRef, useState } from "react";
import {
  faImage,
  faPen,
  faSpinner,
  faUser,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useFormik } from "formik";
import * as Yup from "yup";
import { toast } from "react-toastify";
import FormField from "../ui/FormField";
import { createPost } from "../../services/postService";
import getErrorMessage from "../../utils/getErrorMessage";

const MAX_IMAGE_SIZE = 5 * 1024 * 1024;
const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/gif"];

const validationSchema = Yup.object({
  body: Yup.string()
    .trim()
    .required("Post caption is required")
    .max(200, "Post caption must be at most 200 characters"),
  image: Yup.mixed()
    .nullable()
    .test(
      "fileSize",
      "File size is too large. Maximum size is 5MB.",
      (value) => !value || value.size <= MAX_IMAGE_SIZE,
    )
    .test(
      "fileType",
      "Unsupported file format. Only JPEG, PNG, and GIF are allowed.",
      (value) => !value || ALLOWED_TYPES.includes(value.type),
    ),
});

export default function UploadPost({ onPostCreated }) {
  const [previewImage, setPreviewImage] = useState(null);
  const fileInputRef = useRef(null);

  async function handleSubmit(values, { resetForm }) {
    try {
      await createPost(values);
      toast.success("Post created successfully!");
      resetForm();
      onPostCreated?.();
    } catch (error) {
      toast.error(getErrorMessage(error, "Could not create the post."));
    }
  }

  const formik = useFormik({
    initialValues: { body: "", image: null },
    validationSchema,
    onSubmit: handleSubmit,
  });

  // Build / clean up the image preview URL.
  useEffect(() => {
    if (!formik.values.image) {
      setPreviewImage(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
      return;
    }
    const previewUrl = URL.createObjectURL(formik.values.image);
    setPreviewImage(previewUrl);
    return () => URL.revokeObjectURL(previewUrl);
  }, [formik.values.image]);

  return (
    <form onSubmit={formik.handleSubmit} noValidate>
      <section className="rounded-2xl bg-white shadow-sm sm:p-4">
        <div className="flex items-center gap-3 border-b border-gray-100 pb-2">
          <div className="flex size-11 items-center justify-center rounded-full bg-blue-100 text-blue-600">
            <FontAwesomeIcon icon={faUser} />
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-900">Create post</h1>
            <p className="text-sm text-gray-500">
              Share something with your community
            </p>
          </div>
        </div>

        <FormField
          inputType="textarea"
          icon={faPen}
          placeholder="What's on your mind?"
          name="body"
          id="post-body"
          label="Post caption"
          value={formik.values.body}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          touched={formik.touched.body}
          error={formik.errors.body}
        />

        {previewImage && (
          <div className="relative mb-2 overflow-hidden rounded-xl border border-gray-200">
            <img
              className="h-64 w-full object-cover"
              src={previewImage}
              alt="Selected post preview"
            />
            <button
              type="button"
              className="absolute right-2 top-2 flex size-8 cursor-pointer items-center justify-center rounded-full bg-black/60 text-white hover:bg-black/80"
              onClick={() => formik.setFieldValue("image", null)}
              aria-label="Remove selected image"
            >
              <FontAwesomeIcon icon={faXmark} />
            </button>
          </div>
        )}

        <label
          htmlFor="image"
          className="flex cursor-pointer items-center gap-1 border-t border-gray-100"
        >
          <input
            ref={fileInputRef}
            className="hidden"
            type="file"
            accept="image/jpeg,image/png,image/gif"
            id="image"
            name="image"
            onChange={(e) => {
              formik.setFieldValue("image", e.target.files?.[0] || null);
              formik.setFieldTouched("image", true, false);
            }}
          />
          <span className="mt-1 flex size-10 items-center justify-center rounded-full bg-blue-50 text-blue-600 hover:scale-110">
            <FontAwesomeIcon icon={faImage} />
          </span>
          <span className="ml-2 text-sm font-medium text-gray-600">
            Choose image
          </span>
          {formik.touched.image && formik.errors.image ? (
            <p className="p-1 text-sm text-red-500">{`* ${formik.errors.image}`}</p>
          ) : null}
        </label>

        <button
          type="submit"
          disabled={formik.isSubmitting}
          className="mt-1 w-full cursor-pointer rounded-xl bg-linear-to-r from-blue-600 to-blue-400 py-3 font-semibold text-white transition-colors duration-300 hover:from-blue-700 hover:to-blue-500 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {formik.isSubmitting ? (
            <>
              <FontAwesomeIcon icon={faSpinner} className="mr-2 animate-spin" />
              Sharing...
            </>
          ) : (
            "Share post"
          )}
        </button>
      </section>
    </form>
  );
}
