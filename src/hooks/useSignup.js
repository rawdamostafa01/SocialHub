import * as yup from "yup";
import { useFormik } from "formik";
import { useState } from "react";
import { useNavigate } from "react-router";
import { toast } from "react-toastify";
import { signUp } from "../services/authService";
import getErrorMessage from "../utils/getErrorMessage";

const validationSchema = yup.object({
  name: yup
    .string()
    .required("Name is required")
    .min(3, "Name must be at least 3 characters")
    .max(20, "Name must be at most 20 characters"),
  email: yup
    .string()
    .email("Invalid email address")
    .required("Email is required"),
  password: yup
    .string()
    .required("Password is required")
    .matches(
      /^(?=.*[A-Z])(?=.*[!@#$%^&*])(?=.*[0-9])(?=.*[a-z]).{8,}$/,
      "Password must be at least 8 characters and contain an uppercase letter, a lowercase letter, a number, and a special character",
    ),
  rePassword: yup
    .string()
    .required("Please confirm your password")
    .oneOf([yup.ref("password")], "Passwords must match"),
  dateOfBirth: yup
    .date()
    .required("Date of birth is required")
    .max(new Date(), "Date can't be in the future"),
  gender: yup.string().required("Gender is required"),
});

export default function useSignup() {
  const navigate = useNavigate();
  const [serverError, setServerError] = useState(null);

  async function handleSubmit(values) {
    try {
      await signUp(values);
      toast.success("Account created successfully! Please log in.");
      navigate("/login", { replace: true });
    } catch (error) {
      const message = getErrorMessage(error, "Failed to create account.");
      setServerError(message);
      toast.error(message);
    }
  }

  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      dateOfBirth: "",
      gender: "",
      password: "",
      rePassword: "",
    },
    validationSchema,
    onSubmit: handleSubmit,
  });

  return {
    formik,
    serverError,
    clearServerError: () => setServerError(null),
  };
}
