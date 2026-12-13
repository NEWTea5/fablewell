import { useState } from "react";

function AuthForm({ apiBaseUrl, onAuthSuccess, onCancel }) {
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    const endpoint = isLogin
      ? `${apiBaseUrl}/api/auth/login`
      : `${apiBaseUrl}/api/auth/register`;

    const payload = isLogin
      ? { email: email.trim(), password }
      : { username: username.trim(), email: email.trim(), password };

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Authentication failed.");
      }

      onAuthSuccess(data.user, data.token);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="d-flex justify-content-center">
      <div
        className="card story-card shadow-sm p-3 p-md-4 w-100"
        style={{ maxWidth: "400px", height: "530px" }}
      >
        <div className="card-body d-flex flex-column justify-content-between">
          <div>
            <h2 className="h4 fw-bold mb-1">
              {isLogin ? "Welcome Back" : "Create Account"}
            </h2>
            <p className="text-muted small mb-3">
              {isLogin
                ? "Log in to publish, edit, or manage your stories."
                : "Sign up to start writing and publishing stories."}
            </p>

            {error && (
              <div
                className="alert alert-danger py-1 px-2 small mb-2"
                role="alert"
              >
                {error}
              </div>
            )}

            <form id="authForm" onSubmit={handleSubmit}>
              {!isLogin && (
                <div className="mb-2">
                  <label
                    htmlFor="authUsername"
                    className="form-label fw-semibold small mb-1"
                  >
                    Pen Name / Username
                  </label>
                  <input
                    type="text"
                    id="authUsername"
                    className="form-control form-control-sm"
                    placeholder="e.g., StoryWeaver"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                  />
                </div>
              )}

              <div className="mb-2">
                <label
                  htmlFor="authEmail"
                  className="form-label fw-semibold small mb-1"
                >
                  Email Address
                </label>
                <input
                  type="email"
                  id="authEmail"
                  className="form-control form-control-sm"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="mb-2">
                <label
                  htmlFor="authPassword"
                  className="form-label fw-semibold small mb-1"
                >
                  Password
                </label>
                <input
                  type="password"
                  id="authPassword"
                  className="form-control form-control-sm"
                  placeholder="At least 6 characters"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
            </form>
          </div>

          <div>
            <div className="d-flex justify-content-center gap-2 mb-3">
              <button
                type="submit"
                form="authForm"
                className="btn btn-dark px-4 fw-semibold"
                disabled={submitting}
              >
                {submitting
                  ? "Please wait..."
                  : isLogin
                    ? "Log In"
                    : "Create Account"}
              </button>
              <button
                type="button"
                className="btn btn-outline-dark px-3"
                onClick={onCancel}
              >
                Cancel
              </button>
            </div>

            <hr className="my-2" />

            <div className="text-center small">
              {isLogin
                ? "Don't have an account? "
                : "Already have an account? "}
              <button
                type="button"
                className="btn btn-link btn-sm p-0 fw-bold text-dark"
                onClick={() => {
                  setIsLogin(!isLogin);
                  setError("");
                }}
              >
                {isLogin ? "Sign Up" : "Log In"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AuthForm;
