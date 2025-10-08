import { useState } from "react";
import { forgetPassword } from "../firebase/authService";
import { Link } from "react-router-dom";
import {
  Mail,
  KeyRound,
  ArrowLeft,
  CheckCircle,
  AlertCircle,
  Send,
} from "lucide-react";
import mapFirebaseError from "../firebase/FirebaseError";

const ForgetPassword = () => {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);
  const [sentEmail, setSentEmail] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);
    setSuccess(false);

    const trimmedEmail = email.trim();

    if (!trimmedEmail) {
      setError("Please enter your email address.");
      return;
    }

    if (!isValidEmail(trimmedEmail)) {
      setError("Please enter a valid email address.");
      return;
    }

    try {
      setIsLoading(true);
      await forgetPassword(trimmedEmail);
      setSentEmail(trimmedEmail);
      setSuccess(true);
      setEmail("");
    } catch (err) {
      console.error("Password reset error:", err);

      const errorObj =
        mapFirebaseError?.(err.code, err.message) ??
        "Failed to send reset link. Please try again.";
      setError(errorObj);
    } finally {
      setIsLoading(false);
    }
  }

  function handleChange(e) {
    setEmail(e.target.value);
    if (error) setError(null);
    if (success) setSuccess(false);
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-gradient-to-br from-primary/10 via-base-100 to-secondary/10">
      <div className="w-full max-w-md">
        {/* Header Section */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary rounded-2xl mb-4 shadow-lg">
            <KeyRound className="w-8 h-8 text-primary-content" />
          </div>
          <h1 className="text-4xl font-bold text-base-content mb-2">
            Forgot Password?
          </h1>
          <p className="text-base-content/60">
            No worries! Enter your email and we'll send you reset instructions.
          </p>
        </div>

        {/* Form Card */}
        <div className="card bg-base-100 shadow-2xl">
          <div className="card-body">
            {/* Success Alert */}
            {success && (
              <div className="alert alert-success mb-4">
                <CheckCircle className="w-5 h-5" />
                <div>
                  <h3 className="font-semibold">Request Sent!</h3>
                  <p className="text-sm">
                    If an account exists with this email, you'll receive reset
                    instructions shortly.
                  </p>
                </div>
              </div>
            )}

            {/* Error Alert */}
            {error && (
              <div className="alert alert-error mb-4">
                <AlertCircle className="w-5 h-5" />
                <span className="text-sm">{error}</span>
              </div>
            )}

            {!success ? (
              <form onSubmit={handleSubmit}>
                {/* Email Input */}
                <div className="form-control mb-6">
                  <label className="label">
                    <span className="label-text font-medium">
                      Email Address
                    </span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                      <Mail className="w-5 h-5 text-base-content/40" />
                    </div>
                    <input
                      type="email"
                      name="email"
                      className="input input-bordered w-full pl-10 focus:input-primary"
                      placeholder="you@example.com"
                      value={email}
                      onChange={handleChange}
                      required
                      disabled={isLoading}
                    />
                  </div>
                  <label className="label">
                    <span className="label-text-alt text-base-content/60">
                      We'll send reset instructions to this email
                    </span>
                  </label>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className={`btn btn-primary w-full text-lg mb-4 ${
                    isLoading ? "loading" : ""
                  }`}
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <>
                      <span className="loading loading-spinner"></span>
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      Send Reset Link
                    </>
                  )}
                </button>

                {/* Info Box */}
                <div className="alert alert-info">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    className="stroke-current shrink-0 w-6 h-6"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  <div className="text-sm">
                    <p className="font-semibold mb-1">What happens next?</p>
                    <ul className="list-disc list-inside space-y-1 text-xs">
                      <li>If your email is registered, you'll receive a reset link</li>
                      <li>Click the link in your email</li>
                      <li>Create a new password</li>
                      <li>The link expires in 1 hour</li>
                    </ul>
                  </div>
                </div>
              </form>
            ) : (
              /* Success State - Alternative Actions */
              <div className="space-y-4">
                <div className="text-center py-4">
                  <div className="text-6xl mb-4">📧</div>
                  <h3 className="text-xl font-bold mb-2">Check Your Email</h3>
                  <p className="text-sm text-base-content/70 mb-2">
                    If an account exists with this email, you'll receive reset
                    instructions at:
                  </p>
                  <p className="font-semibold text-primary mt-2 mb-3">
                    {sentEmail}
                  </p>
                  <div className="alert alert-warning text-left">
                    <AlertCircle className="w-5 h-5" />
                    <div className="text-xs">
                      <p className="font-semibold mb-1">
                        Didn't receive the email?
                      </p>
                      <ul className="list-disc list-inside space-y-1">
                        <li>Check your spam/junk folder</li>
                        <li>Verify the email address is correct</li>
                        <li>Wait a few minutes for delivery</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="divider">Need to try again?</div>

                <button
                  onClick={() => setSuccess(false)}
                  className="btn btn-outline w-full"
                >
                  Try Another Email
                </button>
              </div>
            )}

            {/* Back to Login */}
            <div className="divider text-base-content/60">
              Remember your password?
            </div>
            <Link to="/login" className="btn btn-ghost w-full gap-2">
              <ArrowLeft className="w-4 h-4" />
              Back to Login
            </Link>
          </div>
        </div>

        {/* Footer Text */}
        <p className="text-center text-sm text-base-content/60 mt-6">
          Need more help? Contact our support team
        </p>
      </div>
    </div>
  );
};

function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

export default ForgetPassword;