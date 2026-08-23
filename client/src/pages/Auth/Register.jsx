import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import {
  FiArrowRight,
  FiLock,
  FiMail,
  FiShield,
  FiUser,
} from "react-icons/fi";
import { motion } from "motion/react";
import toast from "react-hot-toast";

import { registerUser } from "../../services/authService";

const Register = () => {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    watch,
    formState: {
      errors,
      isSubmitting,
    },
  } = useForm();

  const password = watch("password");

  const onSubmit = async (data) => {
    try {
      const payload = {
        name: data.name.trim(),
        email: data.email.trim(),
        password: data.password,
        role: "SupportPerson",
      };

      await registerUser(payload);

      toast.success(
        "Account created successfully"
      );

      navigate("/login");
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Unable to create your account."
      );
    }
  };

  return (
    <main className="min-h-screen bg-[#111315] text-[#e7e3da]">

      <div className="mx-auto grid min-h-screen max-w-7xl lg:grid-cols-[.9fr_1.1fr]">

        {/* Information panel */}

        <section className="hidden border-r border-[#2a2e33] lg:flex lg:flex-col lg:justify-between lg:px-12 lg:py-10">

          <Link
            to="/"
            className="flex w-fit items-center gap-3"
          >

            <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#3a342b] bg-[#1d1b18] text-[#c89b5b]">
              <FiShield size={17} />
            </div>

            <div>

              <p className="text-base font-semibold">
                NyayaSetu
              </p>

              <p className="text-[9px] uppercase tracking-[0.15em] text-[#68717b]">
                Undertrial justice
              </p>

            </div>

          </Link>

          <div className="max-w-md">

            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#c89b5b]">
              Getting started
            </p>

            <h1 className="mt-5 text-5xl leading-[1.08] xl:text-6xl">
              One place for
              <span className="block text-[#c89b5b]">
                important information.
              </span>
            </h1>

            <p className="mt-6 text-base leading-7 text-[#89919a]">
              Create an account to access the services
              available through the NyayaSetu platform.
            </p>

            <div className="mt-9 space-y-4">

              {[
                "Access relevant case information",
                "Keep track of important updates",
                "Find available legal and support resources",
              ].map((item, index) => (
                <div
                  key={item}
                  className="flex items-start gap-3"
                >

                  <span className="mt-0.5 text-xs text-[#c89b5b]">
                    0{index + 1}
                  </span>

                  <p className="text-sm text-[#aeb4bb]">
                    {item}
                  </p>

                </div>
              ))}

            </div>

          </div>

          <p className="text-xs text-[#68717b]">
            Please provide accurate information when registering.
          </p>

        </section>

        {/* Registration form */}

        <section className="flex min-h-screen items-center px-5 py-10 sm:px-8 lg:px-16">

          <motion.div
            initial={{
              opacity: 0,
              y: 7,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.25,
            }}
            className="mx-auto w-full max-w-lg"
          >

            {/* Mobile brand */}

            <div className="mb-10 lg:hidden">

              <Link
                to="/"
                className="flex w-fit items-center gap-3"
              >

                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#3a342b] bg-[#1d1b18] text-[#c89b5b]">
                  <FiShield size={17} />
                </div>

                <div>

                  <p className="text-base font-semibold">
                    NyayaSetu
                  </p>

                  <p className="text-[9px] uppercase tracking-[0.15em] text-[#68717b]">
                    Undertrial justice
                  </p>

                </div>

              </Link>

            </div>

            {/* Heading */}

            <div className="mb-8">

              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#c89b5b]">
                Create account
              </p>

              <h2 className="mt-3 text-4xl">
                Get started
              </h2>

              <p className="mt-3 text-sm leading-6 text-[#7f8790]">
                Create your account to access the
                NyayaSetu platform.
              </p>

            </div>

            {/* Form */}

            <form
              onSubmit={handleSubmit(onSubmit)}
              className="space-y-5"
            >

              {/* Name */}

              <div>

                <label
                  htmlFor="name"
                  className="mb-2 block text-sm font-medium text-[#b7bec5]"
                >
                  Full name
                </label>

                <div className="relative">

                  <FiUser
                    size={16}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#68717b]"
                  />

                  <input
                    id="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Enter your full name"
                    className="field pl-10"
                    {...register("name", {
                      required:
                        "Full name is required",
                      minLength: {
                        value: 2,
                        message:
                          "Please enter your full name",
                      },
                    })}
                  />

                </div>

                {errors.name && (
                  <p className="mt-1.5 text-xs text-[#df7a7a]">
                    {errors.name.message}
                  </p>
                )}

              </div>

              {/* Email */}

              <div>

                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-medium text-[#b7bec5]"
                >
                  Email address
                </label>

                <div className="relative">

                  <FiMail
                    size={16}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#68717b]"
                  />

                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    placeholder="Enter your email"
                    className="field pl-10"
                    {...register("email", {
                      required:
                        "Email address is required",
                      pattern: {
                        value:
                          /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                        message:
                          "Enter a valid email address",
                      },
                    })}
                  />

                </div>

                {errors.email && (
                  <p className="mt-1.5 text-xs text-[#df7a7a]">
                    {errors.email.message}
                  </p>
                )}

              </div>

              {/* Password */}

              <div>

                <label
                  htmlFor="password"
                  className="mb-2 block text-sm font-medium text-[#b7bec5]"
                >
                  Password
                </label>

                <div className="relative">

                  <FiLock
                    size={16}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#68717b]"
                  />

                  <input
                    id="password"
                    type="password"
                    autoComplete="new-password"
                    placeholder="Create a password"
                    className="field pl-10"
                    {...register("password", {
                      required:
                        "Password is required",
                      minLength: {
                        value: 6,
                        message:
                          "Password must contain at least 6 characters",
                      },
                    })}
                  />

                </div>

                {errors.password && (
                  <p className="mt-1.5 text-xs text-[#df7a7a]">
                    {errors.password.message}
                  </p>
                )}

              </div>

              {/* Confirm password */}

              <div>

                <label
                  htmlFor="confirmPassword"
                  className="mb-2 block text-sm font-medium text-[#b7bec5]"
                >
                  Confirm password
                </label>

                <div className="relative">

                  <FiLock
                    size={16}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#68717b]"
                  />

                  <input
                    id="confirmPassword"
                    type="password"
                    autoComplete="new-password"
                    placeholder="Re-enter your password"
                    className="field pl-10"
                    {...register(
                      "confirmPassword",
                      {
                        required:
                          "Please confirm your password",
                        validate: (value) =>
                          value === password ||
                          "Passwords do not match",
                      }
                    )}
                  />

                </div>

                {errors.confirmPassword && (
                  <p className="mt-1.5 text-xs text-[#df7a7a]">
                    {errors.confirmPassword.message}
                  </p>
                )}

              </div>

              {/* Role information */}

              <div className="rounded-lg border border-[#2a2e33] bg-[#15181b] px-4 py-3">

                <p className="text-xs font-medium text-[#b7bec5]">
                  Account type
                </p>

                <p className="mt-1 text-xs leading-5 text-[#737b84]">
                  Support Person
                </p>

                <p className="mt-2 text-[11px] leading-5 text-[#59616a]">
                  Other professional roles are assigned
                  through authorised administration.
                </p>

              </div>

              {/* Submit */}

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-primary flex w-full items-center justify-center gap-2 py-3 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-60"
              >

                {isSubmitting
                  ? "Creating account..."
                  : "Create account"}

                {!isSubmitting && (
                  <FiArrowRight size={16} />
                )}

              </button>

            </form>

            {/* Login */}

            <div className="mt-8 border-t border-[#2a2e33] pt-6 text-center">

              <p className="text-sm text-[#737b84]">

                Already have an account?{" "}

                <Link
                  to="/login"
                  className="font-medium text-[#c89b5b] transition-colors hover:text-[#d3aa6f]"
                >
                  Sign in
                </Link>

              </p>

            </div>

            <p className="mt-7 text-center text-[11px] leading-5 text-[#59616a]">
              By creating an account, you agree to provide
              accurate information and use the platform
              responsibly.
            </p>

          </motion.div>

        </section>

      </div>

    </main>
  );
};

export default Register;