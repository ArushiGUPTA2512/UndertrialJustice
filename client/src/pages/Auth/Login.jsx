import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { FiArrowRight, FiLock, FiMail, FiShield } from "react-icons/fi";
import { motion } from "motion/react";
import toast from "react-hot-toast";

import { loginUser } from "../../services/authService";
import { useAuth } from "../../context/AuthContext";

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const {
    register,
    handleSubmit,
    formState: {
      errors,
      isSubmitting,
    },
  } = useForm();

  const onSubmit = async (data) => {
    try {
      const response = await loginUser(data);

      login(response);

      toast.success("Signed in successfully");

      navigate("/dashboard");
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Unable to sign in. Please check your details."
      );
    }
  };

  return (
    <main className="min-h-screen bg-[#111315] text-[#e7e3da]">

      <div className="mx-auto grid min-h-screen max-w-7xl lg:grid-cols-2">

        {/* Left information panel */}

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

          <div className="max-w-lg">

            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#c89b5b]">
              Undertrial justice platform
            </p>

            <h1 className="mt-5 text-5xl leading-[1.08] xl:text-6xl">
              Clear information.
              <span className="block text-[#c89b5b]">
                Better access to justice.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-7 text-[#89919a]">
              NyayaSetu brings case information, legal assistance,
              court proceedings and support resources together
              in one place.
            </p>

            <div className="mt-9 border-l border-[#4a4030] pl-5">

              <p className="text-sm leading-6 text-[#aeb4bb]">
                Built to make essential information easier to
                find, understand and act upon.
              </p>

            </div>

          </div>

          <p className="text-xs text-[#68717b]">
            Secure access to the NyayaSetu platform
          </p>

        </section>

        {/* Login section */}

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
            className="mx-auto w-full max-w-md"
          >

            {/* Mobile brand */}

            <div className="mb-12 lg:hidden">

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
                Secure access
              </p>

              <h2 className="mt-3 text-4xl">
                Sign in
              </h2>

              <p className="mt-3 text-sm leading-6 text-[#7f8790]">
                Sign in to access your case management
                workspace.
              </p>

            </div>

            {/* Form */}

            <form
              onSubmit={handleSubmit(onSubmit)}
              className="space-y-5"
            >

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

                <div className="mb-2 flex items-center justify-between">

                  <label
                    htmlFor="password"
                    className="text-sm font-medium text-[#b7bec5]"
                  >
                    Password
                  </label>

                  <button
                    type="button"
                    className="text-xs text-[#8c939b] transition-colors hover:text-[#c89b5b]"
                  >
                    Forgot password?
                  </button>

                </div>

                <div className="relative">

                  <FiLock
                    size={16}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#68717b]"
                  />

                  <input
                    id="password"
                    type="password"
                    autoComplete="current-password"
                    placeholder="Enter your password"
                    className="field pl-10"
                    {...register("password", {
                      required:
                        "Password is required",
                    })}
                  />

                </div>

                {errors.password && (
                  <p className="mt-1.5 text-xs text-[#df7a7a]">
                    {errors.password.message}
                  </p>
                )}

              </div>

              {/* Submit */}

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-primary flex w-full items-center justify-center gap-2 py-3 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-60"
              >

                {isSubmitting
                  ? "Signing in..."
                  : "Sign in"}

                {!isSubmitting && (
                  <FiArrowRight size={16} />
                )}

              </button>

            </form>

            {/* Register */}

            <div className="mt-8 border-t border-[#2a2e33] pt-6 text-center">

              <p className="text-sm text-[#737b84]">

                Don't have an account?{" "}

                <Link
                  to="/register"
                  className="font-medium text-[#c89b5b] transition-colors hover:text-[#d3aa6f]"
                >
                  Create one
                </Link>

              </p>

            </div>

            {/* Notice */}

            <p className="mt-8 text-center text-[11px] leading-5 text-[#59616a]">
              Access is restricted to authorised users.
              Please keep your login credentials private.
            </p>

          </motion.div>

        </section>

      </div>

    </main>
  );
};

export default Login;