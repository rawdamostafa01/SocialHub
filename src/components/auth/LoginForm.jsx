import { faFacebookF, faGoogle } from "@fortawesome/free-brands-svg-icons";
import {
  faArrowRight,
  faEnvelope,
  faLock,
  faSpinner,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Link } from "react-router";
import FormField from "../ui/FormField";
import Divider from "../ui/Divider";
import Button from "../ui/Button";
import useLogin from "../../hooks/useLogin";

export default function LoginForm() {
  const { formik, serverError, clearServerError } = useLogin();

  function handleChange(e) {
    formik.handleChange(e);
    clearServerError();
  }

  return (
    <div className="bg-gray-100 py-12 lg:flex lg:min-h-screen lg:items-center lg:justify-center lg:px-15 lg:py-3">
      <form
        className="mx-auto max-w-sm rounded-2xl bg-white p-6 shadow lg:p-4"
        onSubmit={formik.handleSubmit}
        noValidate
      >
        <div className="mb-3 text-center text-2xl">
          <h2 className="font-semibold">Welcome Back</h2>
          <p className="text-sm">
            Don&apos;t have an account?{" "}
            <Link className="text-blue-500" to="/signup">
              Sign up
            </Link>
          </p>
        </div>

        <div className="mb-3 flex justify-center gap-2 *:grow">
          <Button icon={faGoogle} text="Google" />
          <Button
            icon={faFacebookF}
            iconClass="text-white"
            text="Facebook"
            className="bg-blue-500 text-white hover:bg-blue-600"
          />
        </div>

        <Divider text="to your account" />

        <div className="space-y-4 lg:space-y-2">
          <FormField
            inputType="input"
            type="email"
            label="Email address"
            icon={faEnvelope}
            placeholder="Enter your email"
            name="email"
            id="email"
            autoComplete="email"
            value={formik.values.email}
            onChange={handleChange}
            onBlur={formik.handleBlur}
            touched={formik.touched.email}
            error={formik.errors.email}
          />

          <FormField
            inputType="input"
            type="password"
            icon={faLock}
            label="Password"
            placeholder="Enter your password"
            name="password"
            id="password"
            autoComplete="current-password"
            value={formik.values.password}
            onChange={handleChange}
            onBlur={formik.handleBlur}
            touched={formik.touched.password}
            error={formik.errors.password}
            serverError={serverError}
          />

          <button
            type="submit"
            disabled={!(formik.dirty && formik.isValid) || formik.isSubmitting}
            className="w-full cursor-pointer rounded-lg bg-linear-to-r from-blue-500 to-blue-300 py-2 text-white disabled:cursor-not-allowed disabled:from-gray-600 disabled:to-gray-300"
          >
            <span>{formik.isSubmitting ? "Signing in..." : "Sign in"}</span>
            <FontAwesomeIcon
              icon={formik.isSubmitting ? faSpinner : faArrowRight}
              className={`ml-2 ${formik.isSubmitting ? "animate-spin" : ""}`}
            />
          </button>
        </div>
      </form>
    </div>
  );
}
