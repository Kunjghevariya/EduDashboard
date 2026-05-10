import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import {
  useForm,
  useWatch,
} from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Mail,
} from "lucide-react";
import toast from "react-hot-toast";
import AuthLayout from "../../layouts/AuthLayout";
import { loginSchema } from "../../utils/loginSchema";
import {
  login,
  reset,
} from "../../features/auth/authSlice";
import Input from "../../components/common/Input";
import Button from "../../components/common/Button";
import Loader from "../../components/common/Loader";
import PasswordField from "../../components/common/PasswordField";

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const {
    isLoading,
    isError,
    message,
    isAuthenticated,
  } = useSelector((state) => state.auth);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(loginSchema),
    mode: "onChange",
  });
  const passwordValue = useWatch({
    control,
    name: "password",
    defaultValue: "",
  });

  useEffect(() => {
    if (isError && message) {
      toast.error(message);
      dispatch(reset());
    }

    if (isAuthenticated) {
      toast.success("Welcome back");
      navigate("/dashboard", {
        replace: true,
      });
    }
  }, [
    dispatch,
    isAuthenticated,
    isError,
    message,
    navigate,
  ]);

  const onSubmit = (data) => {
    dispatch(login(data));
  };

  return (
    <AuthLayout
      title="Sign in to continue"
      subtitle="Access your learning dashboard, progress insights, and responsive study workspace from any device."
      footer={
        <p className="text-center text-sm text-[var(--text-muted)]">
          New here?{" "}
          <Link
            to="/register"
            className="font-semibold text-blue-300"
          >
            Create an account
          </Link>
        </p>
      }
    >
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-5"
      >
        <Input
          label="Email"
          type="email"
          placeholder="student@company.com"
          icon={Mail}
          error={errors.email?.message}
          {...register("email")}
        />

        <PasswordField
          label="Password"
          placeholder="Enter your password"
          value={passwordValue}
          error={errors.password?.message}
          {...register("password")}
        />

        <Button
          type="submit"
          size="lg"
          disabled={isLoading}
        >
          {isLoading ? (
            <>
              <Loader size="sm" />
              Signing in
            </>
          ) : (
            "Sign in"
          )}
        </Button>

        <div className="rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-3 text-sm text-[var(--text-muted)]">
          Demo student access works with the seeded backend account once available.
        </div>
      </form>
    </AuthLayout>
  );
};

export default Login;
