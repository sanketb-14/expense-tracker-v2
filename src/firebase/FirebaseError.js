 const mapFirebaseError = (code, message) => {
  switch (code) {
    case "auth/user-not-found":
      return "No account found with this email. Please register first.";
    case "auth/invalid-credential":
      return "Incorrect credentials. Try again .";
    case "auth/invalid-email":
      return "Please enter a valid email address.";
    case "auth/too-many-requests":
      return "Too many failed attempts. Try again later.";
    case "auth/network-request-failed":
      return "Network error. Check your connection and try again.";
    default:
      return message || "Login failed. Please try again.";
  }
};

export default mapFirebaseError