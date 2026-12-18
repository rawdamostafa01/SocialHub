import * as yup from "yup";
import { useFormik } from "formik";
import { useState } from "react";
import { useNavigate } from "react-router";
import { toast } from "react-toastify";
import useAuth from "./useAuth";
import { signIn } from "../services/authService";
import getErrorMessage from "../utils/getErrorMessage";

const validationSchema = yup.object({
  email: yup
    .string()
    .email("Invalid email address")
    .required("Email is required"),
  // On login we only check that it is not empty.
  // The strong-password rules belong to sign up.
  password: yup.string().required("Password is required"),
});

export default function useLogin() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [serverError, setServerError] = useState(null);

  async function handleSubmit(values) {
    try {
      const res = await signIn(values);
      if (res.success) {
        login(res.data.token);
        toast.success("Logged in successfully");
        navigate("/", { replace: true });
      }
    } catch (error) {
      const message = getErrorMessage(error);
      setServerError(message);
      toast.error(message);
    }
  }

  const formik = useFormik({
    initialValues: { email: "", password: "" },
    validationSchema,
    onSubmit: handleSubmit,
  });

  return {
    formik,
    serverError,
    clearServerError: () => setServerError(null),
  };
}
