import { Link, useLocation, useNavigate } from "react-router-dom";

import { useState } from "react";
import mapFirebaseError from "../firebase/FirebaseError";
import {
  Mail,
  Lock,
  LogIn,
  UserPlus,
  KeyRound,
  Eye,
  EyeOff,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

const Login = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const { login, authActionLoading } = useAuth();
  const [error, setError] = useState(null);
  const [showPassword, setShowPassword] = useState(false);

  const isLoading = authActionLoading;

  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/dashboard";

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);

    try {
      const user = await login(formData);

      console.log("Logged in:", user);
      navigate(from, { replace: true });
    } catch (err) {
      console.log(err);
      
      const errorObj =
        mapFirebaseError?.(err.code, err.message) ??
        err.message ??
        "Login failed";
      setError(errorObj);
      console.error("Login error:", err.message);
    }
  }

  function handleChange(e) {
    const { name, value } = e.target;
    if (error) setError(null);
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-gradient-to-br from-primary/10 via-base-100 to-secondary/10">
      <div className="w-full max-w-md">
        {/* Header Section */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary rounded-2xl mb-4 shadow-lg">
            <LogIn className="w-8 h-8 text-primary-content" />
          </div>
          <h1 className="text-4xl font-bold text-base-content mb-2">
            Welcome Back
          </h1>
          <p className="text-base-content/60">
            Sign in to continue to your account
          </p>
        </div>

        {/* Form Card */}
        <div className="card bg-base-100 shadow-2xl">
          <div className="card-body">
            <form onSubmit={handleSubmit} aria-labelledby="login-heading">
              {/* Error Alert */}
              {error && (
                <div className="alert alert-error mb-4" role="alert">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="stroke-current shrink-0 h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  <span className="text-sm">{error}</span>
                </div>
              )}

              {/* Email Input */}
              <div className="form-control mb-4">
                <label className="label">
                  <span className="label-text font-medium">Email Address</span>
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                    <Mail className="w-5 h-5 text-base-content/40" />
                  </div>
                  <input
                    name="email"
                    type="email"
                    className="input input-bordered w-full pl-10 focus:input-primary"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    disabled={isLoading}
                    aria-invalid={!!error}
                  />
                </div>
              </div>

              {/* Password Input */}
              <div className="form-control mb-2">
                <label className="label">
                  <span className="label-text font-medium">Password</span>
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                    <Lock className="w-5 h-5 text-base-content/40" />
                  </div>
                  <input
                    name="password"
                    type={showPassword ? "text" : "password"}
                    className="input input-bordered w-full pl-10 pr-10 focus:input-primary"
                    placeholder="Your password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                    minLength={6}
                    disabled={isLoading}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 flex items-center pr-3 text-base-content/40 hover:text-base-content"
                  >
                    {showPassword ? (
                      <EyeOff className="w-5 h-5" />
                    ) : (
                      <Eye className="w-5 h-5" />
                    )}
                  </button>
                </div>
              </div>

              {/* Forgot Password Link */}
              <div className="text-right mb-6">
                <Link
                  to="/forgot-password"
                  className="link link-primary text-sm inline-flex items-center gap-1"
                >
                  <KeyRound className="w-4 h-4" />
                  Forgot password?
                </Link>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className={`btn btn-primary w-full text-lg ${
                  isLoading ? "loading" : ""
                }`}
                disabled={isLoading}
                aria-busy={isLoading}
              >
                {isLoading ? (
                  <span className="loading loading-spinner"></span>
                ) : (
                  <>
                    <LogIn className="w-5 h-5" />
                    Sign In
                  </>
                )}
              </button>

              {/* Divider */}
              <div className="divider text-base-content/60">New here?</div>

              {/* Create Account Link */}
              <Link
                to="/register"
                className="btn btn-outline btn-secondary w-full"
              >
                <UserPlus className="w-5 h-5" />
                Create an Account
              </Link>
            </form>
          </div>
        </div>

        {/* Footer Text */}
        <p className="text-center text-sm text-base-content/60 mt-6">
          Protected by industry-standard security measures
        </p>
      </div>
    </div>
  );
};

export default Login;
