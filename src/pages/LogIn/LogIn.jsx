import LoginForm from "../../components/auth/LoginForm";
import AuthHero from "../../components/auth/AuthHero";

export default function LogIn() {
  return (
    <div className="main grid lg:grid-cols-2">
      <AuthHero
        title="Welcome Back"
        highlight="let's get started"
        description="Log in to see what your friends are sharing."
      />
      <LoginForm />
    </div>
  );
}
