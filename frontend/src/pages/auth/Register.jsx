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
  UserRound,
} from "lucide-react";
import toast from "react-hot-toast";
import AuthLayout from "../../layouts/AuthLayout";
import { registerSchema } from "../../utils/registerSchema";
import {
  register as registerUser,
  reset,
} from "../../features/auth/authSlice";
import Input from "../../components/common/Input";
import Button from "../../components/common/Button";
import Loader from "../../components/common/Loader";
import PasswordField from "../../components/common/PasswordField";

const Register = () => {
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
    resolver: zodResolver(registerSchema),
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
      toast.success("Account created successfully");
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
    dispatch(registerUser(data));
  };

  return (
    <AuthLayout
      title="Create your learner workspace"
      subtitle="Set up a student account to track progress, manage lessons, and view analytics from a production-ready dashboard."
      footer={
        <p className="text-center text-sm text-[var(--text-muted)]">
          Already have an account?{" "}
          <Link
            to="/"
            className="font-semibold text-blue-300"
          >
            Sign in
          </Link>
        </p>
      }
    >
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-5"
      >
        <Input
          label="Full name"
          placeholder="Alex Johnson"
          icon={UserRound}
          error={errors.name?.message}
          {...register("name")}
        />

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
          placeholder="Minimum 6 characters"
          value={passwordValue}
          showStrength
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
              Creating account
            </>
          ) : (
            "Create account"
          )}
        </Button>
      </form>
    </AuthLayout>
  );
};

export default Register;
