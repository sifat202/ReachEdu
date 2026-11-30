
import React, { useContext, useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, Link } from "react-router";
import { AuthContext } from "../Auth/AuthContext";
import Api from "../Api/Api";
const Login = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [authError, setAuthError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const { createUser, signInUser, signInWithGoogle } =
    useContext(AuthContext);

  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const handleToggle = (loginMode) => {
    setIsLogin(loginMode);
    setAuthError("");
    reset();
  };

  const handleAuth = async (data) => {
    setAuthError("");
    setSubmitting(true);

    try {
      if (isLogin) {
        await signInUser(data.email, data.password);
      } else {
        await createUser(
          data.name,
          data.email,
          data.password,
          data.photoURL
        );

        const studentData = {
          name: data.name,
          email: data.email,
          photo: data.photoURL,
          role:'student'
        };

        await Api.post("/students", studentData);
      }

      navigate("/");
    } catch (error) {
      setAuthError(error.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleGoogleLogin = async () => {
    setAuthError("");
    setSubmitting(true);

    try {
      const result = await signInWithGoogle();

      const studentData = {
        name: result.user.displayName,
        email: result.user.email,
        photo: result.user.photoURL,
        role:'student'
      };

      await Api.post("/students", studentData);

      navigate("/");
    } catch (error) {
      setAuthError(error.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-md bg-white border border-slate-200 rounded-3xl shadow-sm p-6 sm:p-8">

        {/* Brand */}
        <Link to="/" className="flex justify-center items-center gap-2 mb-7">
          <div className="w-9 h-9 rounded-xl bg-slate-900 text-amber-300 flex items-center justify-center font-black text-lg">
            R.
          </div>

          <span className="font-bold text-xl text-slate-900">
            Reach<span className="text-emerald-600">Edu</span>
          </span>
        </Link>

        {/* Login/Register Toggle */}
        <div className="grid grid-cols-2 bg-slate-100 rounded-xl p-1 mb-7">
          <button
            type="button"
            onClick={() => handleToggle(true)}
            className={`py-2.5 rounded-lg text-sm font-semibold transition-all ${
              isLogin
                ? "bg-white text-slate-900 shadow-sm"
                : "text-slate-500 hover:text-slate-800"
            }`}
          >
            Login
          </button>

          <button
            type="button"
            onClick={() => handleToggle(false)}
            className={`py-2.5 rounded-lg text-sm font-semibold transition-all ${
              !isLogin
                ? "bg-white text-slate-900 shadow-sm"
                : "text-slate-500 hover:text-slate-800"
            }`}
          >
            Register
          </button>
        </div>

        {/* Heading */}
        <div className="text-center mb-6">
          <h1 className="text-2xl font-bold text-slate-900">
            {isLogin ? "Welcome back!" : "Create your account"}
          </h1>

          <p className="text-sm text-slate-500 mt-2">
            {isLogin
              ? "Sign in to continue your learning journey."
              : "Join ReachEdu and start learning today."}
          </p>
        </div>

        {/* Google Login */}
        <button
          type="button"
          onClick={handleGoogleLogin}
          disabled={submitting}
          className="w-full flex items-center justify-center gap-3 border border-slate-200 rounded-xl py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition disabled:opacity-60"
        >
          <img
            src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
            alt="Google"
            className="w-5 h-5"
          />
          Continue with Google
        </button>

        {/* Divider */}
        <div className="flex items-center gap-3 my-6">
          <div className="h-px bg-slate-200 flex-1" />
          <span className="text-xs text-slate-400">OR WITH EMAIL</span>
          <div className="h-px bg-slate-200 flex-1" />
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(handleAuth)} className="space-y-4">

          {/* Name - Register Only */}
          {!isLogin && (
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">
                Full Name
              </label>

              <input
                type="text"
                placeholder="Your full name"
                className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                {...register("name", {
                  required: "Name is required",
                })}
              />

              {errors.name && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.name.message}
                </p>
              )}
            </div>
          )}

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">
              Email Address
            </label>

            <input
              type="email"
              placeholder="you@example.com"
              className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
              {...register("email", {
                required: "Email is required",
              })}
            />

            {errors.email && (
              <p className="text-red-500 text-xs mt-1">
                {errors.email.message}
              </p>
            )}
          </div>

          {/* Photo URL - Register Only */}
          {!isLogin && (
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">
                Profile Photo URL
              </label>

              <input
                type="url"
                placeholder="https://example.com/photo.jpg"
                className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                {...register("photoURL", {
                  required: "Photo URL is required",
                })}
              />

              {errors.photoURL && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.photoURL.message}
                </p>
              )}
            </div>
          )}

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">
              Password
            </label>

            <input
              type="password"
              placeholder="Enter your password"
              className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
              {...register("password", {
                required: "Password is required",
                minLength: {
                  value: 6,
                  message: "Password must be at least 6 characters",
                },
              })}
            />

            {errors.password && (
              <p className="text-red-500 text-xs mt-1">
                {errors.password.message}
              </p>
            )}
          </div>

          {/* Forgot Password - Login Only */}
          {isLogin && (
            <div className="text-right">
              <Link
                to="/forgot-password"
                className="text-xs font-medium text-emerald-600 hover:text-emerald-700"
              >
                Forgot password?
              </Link>
            </div>
          )}

          {/* Firebase/API Error */}
          {authError && (
            <p className="bg-red-50 text-red-600 border border-red-100 rounded-lg p-3 text-sm break-words">
              {authError}
            </p>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-slate-900 hover:bg-emerald-700 text-white rounded-xl py-3 font-semibold text-sm transition disabled:opacity-60"
          >
            {submitting
              ? "Please wait..."
              : isLogin
                ? "Login with Email"
                : "Create Account"}
          </button>
        </form>

        {/* Bottom Toggle Text */}
        <p className="text-center text-sm text-slate-500 mt-6">
          {isLogin ? "New to ReachEdu?" : "Already have an account?"}{" "}
          <button
            type="button"
            onClick={() => handleToggle(!isLogin)}
            className="font-semibold text-emerald-600 hover:text-emerald-700"
          >
            {isLogin ? "Register" : "Login"}
          </button>
        </p>
      </div>
    </div>
  );
};

export default Login;
