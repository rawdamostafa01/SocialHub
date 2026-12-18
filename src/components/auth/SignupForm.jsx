import { faFacebookF, faGoogle } from "@fortawesome/free-brands-svg-icons";
import {
  faArrowRight,
  faCalendarAlt,
  faEnvelope,
  faLock,
  faSpinner,
  faUser,
  faVenusMars,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Link } from "react-router";
import FormField from "../ui/FormField";
import Divider from "../ui/Divider";
import Button from "../ui/Button";
import useSignup from "../../hooks/useSignup";

const genderOptions = [
  { text: "Select Gender", value: "" },
  { text: "Female", value: "female" },
  { text: "Male", value: "male" },
];

export default function SignupForm() {
  const { formik, serverError, clearServerError } = useSignup();

  // Helper: props shared by every field (value / change / blur / errors).
  function fieldProps(name) {
    return {
      name,
      id: name,
      value: formik.values[name],
      onChange: formik.handleChange,
      onBlur: formik.handleBlur,
      touched: formik.touched[name],
      error: formik.errors[name],
    };
  }

  return (
    <div className="bg-gray-100 py-12 lg:flex lg:min-h-screen lg:items-center lg:justify-center lg:px-15 lg:py-3">
      <form
        className="mx-auto max-w-sm rounded-2xl bg-white p-6 shadow lg:p-4"
        onSubmit={formik.handleSubmit}
        noValidate
      >
        <div className="mb-3 text-center text-2xl">
          <h2 className="font-semibold">Create account</h2>
          <p className="text-sm">
            Already have an account?{" "}
            <Link className="text-blue-500" to="/login">
              Sign in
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

        <Divider text="or continue with email" />

        <div className="space-y-4 lg:space-y-1">
          <FormField
            {...fieldProps("name")}
            inputType="input"
            type="text"
            icon={faUser}
            label="Full name"
            placeholder="Enter your name"
            autoComplete="name"
          />

          <FormField
            {...fieldProps("email")}
            inputType="input"
            type="email"
            icon={faEnvelope}
            label="Email address"
            placeholder="Enter your email"
            autoComplete="email"
            onChange={(e) => {
              formik.handleChange(e);
              clearServerError();
            }}
            serverError={serverError}
          />

          <FormField
            {...fieldProps("password")}
            inputType="input"
            type="password"
            icon={faLock}
            label="Password"
            placeholder="Enter your password"
            autoComplete="new-password"
          />

          <FormField
            {...fieldProps("rePassword")}
            inputType="input"
            type="password"
            icon={faLock}
            label="Confirm password"
            placeholder="Confirm your password"
            autoComplete="new-password"
          />

          <div className="grid grid-cols-2 gap-2">
            <FormField
              {...fieldProps("dateOfBirth")}
              inputType="input"
              type="date"
              icon={faCalendarAlt}
              label="Date of birth"
              autoComplete="bday"
            />

            <FormField
              {...fieldProps("gender")}
              inputType="select"
              icon={faVenusMars}
              label="Gender"
              options={genderOptions}
            />
          </div>

          <button
            type="submit"
            disabled={!(formik.dirty && formik.isValid) || formik.isSubmitting}
            className="w-full cursor-pointer rounded-lg bg-linear-to-r from-blue-500 to-blue-300 py-2 text-white disabled:cursor-not-allowed disabled:from-gray-600 disabled:to-gray-300"
          >
            <span>
              {formik.isSubmitting ? "Creating account..." : "Create Account"}
            </span>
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
