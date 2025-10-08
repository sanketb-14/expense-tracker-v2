import { useState, useEffect } from "react";
import {
  updateUserProfile,
  sendVerificationEmail,
} from "../firebase/authService";
import { useAuth } from "../context/AuthContext";
import { auth } from "../firebase/firebase";
import { useNavigate } from "react-router-dom";
import {
  User,
  Image,
  Save,
  ArrowLeft,
  CheckCircle,
  Camera,
  AlertCircle ,Mail
} from "lucide-react";

export default function Profile() {
  const { currentUser, refreshUser } = useAuth() || {};
  const [formData, setFormData] = useState({
    displayName: "",
    photoURL: "",
  });
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [isSendingEmail, setIsSendingEmail] = useState(false);
  const [emailSent, setEmailSent] = useState(false);
  const [emailError, setEmailError] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    if (currentUser) {
      setFormData({
        displayName: currentUser.displayName || "",
        photoURL: currentUser.photoURL || "",
      });
    }
  }, [currentUser]);

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);
    setSuccess(false);

    if (formData.photoURL && !isValidUrl(formData.photoURL)) {
      setError("Please enter a valid image URL or leave it blank.");
      return;
    }

    try {
      setIsSaving(true);

      await updateUserProfile({
        displayName: formData.displayName || null,
        photoURL: formData.photoURL || null,
      });

      if (typeof refreshUser === "function") {
        await refreshUser();
      } else if (auth?.currentUser?.reload) {
        await auth.currentUser.reload();
      }

      setSuccess(true);
      setTimeout(() => {
        navigate("/dashboard", { replace: true });
      }, 1500);
    } catch (err) {
      console.error("Profile update failed:", err);
      setError(err.message || "Failed to update profile. Try again.");
    } finally {
      setIsSaving(false);
    }
  }

  function handleChange(e) {
    const { name, value } = e.target;
    if (error) setError(null);
    if (success) setSuccess(false);
    if (name === "photoURL") setImageError(false);
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

   async function handleSendVerificationEmail() {
    setEmailError(null);
    setEmailSent(false);

    try {
      setIsSendingEmail(true);
      await sendVerificationEmail(currentUser);
      setEmailSent(true);
    } catch (err) {
      console.error("Email verification error:", err);
      if (err.code === "auth/too-many-requests") {
        setEmailError("Too many requests. Please wait a few minutes before trying again.");
      } else {
        setEmailError(err.message || "Failed to send verification email.");
      }
    } finally {
      setIsSendingEmail(false);
    }
  }

  const displayInitial =
    formData.displayName?.charAt(0).toUpperCase() ||
    currentUser?.email?.charAt(0).toUpperCase() ||
    "U";

 
  return (
    <div className="flex-1 p-4 lg:p-8 bg-base-100">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => navigate("/dashboard")}
            className="btn btn-ghost btn-sm gap-2 mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </button>
          <h1 className="text-3xl lg:text-4xl font-bold text-base-content mb-2">
            Edit Your Profile
          </h1>
          <p className="text-base-content/60">
            Update your personal information and profile picture
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Preview Card */}
          <div className="card bg-gradient-to-br from-primary/10 to-secondary/10 shadow-xl">
            <div className="card-body items-center text-center">
              <h3 className="card-title text-lg mb-4">Profile Preview</h3>
              
              {/* Avatar Preview */}
              <div className="avatar mb-4">
                <div className="w-32 h-32 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2">
                  {formData.photoURL && !imageError ? (
                    <img
                      src={formData.photoURL}
                      alt="Profile preview"
                      onError={() => setImageError(true)}
                    />
                  ) : (
                    <div className="flex items-center justify-center bg-primary text-primary-content text-4xl font-bold">
                      {
                      displayInitial}
                    </div>
                  )}
                </div>
              </div>

              {/* Name Preview */}
              <div className="w-full">
                <h4 className="text-xl font-bold text-base-content mb-1">
                  {formData.displayName || "No name set"}
                </h4>
                <p className="text-sm text-base-content/60 break-all">
                  {currentUser?.email}
                </p>
              </div>

              {imageError && formData.photoURL && (
                <div className="alert alert-warning mt-4">
                  <Camera className="w-4 h-4" />
                  <span className="text-xs">Unable to load image</span>
                </div>
              )}
            </div>
          </div>

          {/* Form Card */}
          <div className="lg:col-span-2 card bg-base-100 shadow-xl">
            <div className="card-body">
              {/* Success Alert */}
              {success && (
                <div className="alert alert-success mb-4">
                  <CheckCircle className="w-5 h-5" />
                  <span>Profile updated successfully! Redirecting...</span>
                </div>
              )}

              {/* Error Alert */}
              {error && (
                <div className="alert alert-error mb-4">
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

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Email Verification Section */}
                {!currentUser?.emailVerified && (
                  <div className="alert alert-warning">
                    <AlertCircle className="w-5 h-5" />
                    <div className="flex-1">
                      <h4 className="font-semibold mb-1">Email Not Verified</h4>
                      <p className="text-sm mb-3">
                        Please verify your email address to access all features.
                      </p>
                      {emailSent && (
                        <div className="alert alert-success mb-2">
                          <CheckCircle className="w-4 h-4" />
                          <span className="text-sm">
                            Verification email sent! Check your inbox.
                          </span>
                        </div>
                      )}
                      {emailError && (
                        <div className="alert alert-error mb-2">
                          <span className="text-sm">{emailError}</span>
                        </div>
                      )}
                      <button
                        type="button"
                        onClick={handleSendVerificationEmail}
                        className={`btn btn-sm btn-warning gap-2 ${
                          isSendingEmail ? "loading" : ""
                        }`}
                        disabled={isSendingEmail || emailSent}
                      >
                        {isSendingEmail ? (
                          <>
                            <span className="loading loading-spinner loading-xs"></span>
                            Sending...
                          </>
                        ) : emailSent ? (
                          <>
                            <CheckCircle className="w-4 h-4" />
                            Email Sent
                          </>
                        ) : (
                          <>
                            <Mail className="w-4 h-4" />
                            Send Verification Email
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                )}

                {/* Display Name */}
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium flex items-center gap-2">
                      <User className="w-4 h-4" />
                      Display Name
                    </span>
                    <span className="label-text-alt text-base-content/60">
                      {formData.displayName.length}/50
                    </span>
                  </label>
                  <input
                    name="displayName"
                    value={formData.displayName}
                    onChange={handleChange}
                    className="input input-bordered w-full focus:input-primary"
                    placeholder="Enter your name"
                    disabled={isSaving}
                    maxLength={50}
                  />
                  <label className="label">
                    <span className="label-text-alt text-base-content/60">
                      This is how others will see you
                    </span>
                  </label>
                </div>

                {/* Photo URL */}
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium flex items-center gap-2">
                      <Image className="w-4 h-4" />
                      Profile Picture URL
                    </span>
                  </label>
                  <input
                    name="photoURL"
                    value={formData.photoURL}
                    onChange={handleChange}
                    className="input input-bordered w-full focus:input-primary"
                    placeholder="https://example.com/your-photo.jpg"
                    disabled={isSaving}
                    type="url"
                  />
                  <label className="label">
                    <span className="label-text-alt text-base-content/60">
                      Enter a valid image URL (jpg, png, gif)
                    </span>
                  </label>
                </div>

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
                    <p className="font-semibold mb-1">Tips for a great profile:</p>
                    <ul className="list-disc list-inside space-y-1 text-xs">
                      <li>Use a clear, recent photo</li>
                      <li>Choose a name that represents you</li>
                      <li>Make sure the image URL is publicly accessible</li>
                    </ul>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-3 pt-4">
                  <button
                    type="submit"
                    className={`btn btn-primary flex-1 gap-2 ${
                      isSaving ? "loading" : ""
                    }`}
                    disabled={isSaving}
                  >
                    {isSaving ? (
                      <>
                        <span className="loading loading-spinner loading-sm"></span>
                        Saving Changes...
                      </>
                    ) : (
                      <>
                        <Save className="w-5 h-5" />
                        Save Changes
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate("/dashboard")}
                    className="btn btn-outline flex-1"
                    disabled={isSaving}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="card bg-base-200 shadow">
            <div className="card-body p-4">
              <h4 className="font-semibold text-sm mb-1">🔒 Privacy</h4>
              <p className="text-xs text-base-content/60">
                Your information is stored securely
              </p>
            </div>
          </div>
          <div className="card bg-base-200 shadow">
            <div className="card-body p-4">
              <h4 className="font-semibold text-sm mb-1">✏️ Editable</h4>
              <p className="text-xs text-base-content/60">
                You can update your profile anytime
              </p>
            </div>
          </div>
          <div className="card bg-base-200 shadow">
            <div className="card-body p-4">
              <h4 className="font-semibold text-sm mb-1">👁️ Visible</h4>
              <p className="text-xs text-base-content/60">
                Your profile is visible to other users
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function isValidUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}
