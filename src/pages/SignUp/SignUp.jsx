import SignupForm from "../../components/auth/SignupForm";
import AuthHero from "../../components/auth/AuthHero";

export default function SignUp() {
  return (
    <div className="main grid lg:grid-cols-2">
      <AuthHero
        title="Connect with"
        highlight="Amazing people"
        description="Create your account and start sharing posts with your community."
      />
      <SignupForm />
    </div>
  );
}
