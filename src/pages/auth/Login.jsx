
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Milk } from "lucide-react";
import { supabase } from "../../lib/supabase";
import "./Login.css";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    if (!email.trim() || !password) {
      setError("Please enter your email and password.");
      return;
    }

    setLoading(true);

    try {
      // Step 1: Authenticate with Supabase
      const { data: authData, error: authError } =
        await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });

      if (authError) {
        throw authError;
      }

      // Step 2: Get the user's actual role from profiles
      const { data: profile, error: profileError } =
        await supabase
          .from("profiles")
          .select("role")
          .eq("id", authData.user.id)
          .single();

      if (profileError || !profile) {
        await supabase.auth.signOut();
        throw new Error("User profile not found. Please contact admin.");
      }

      // Step 3: Navigate according to database role
      const dashboardRoutes = {
        consumer: "/consumer/dashboard",
        rider: "/rider/dashboard",
        admin: "/admin/dashboard",
      };

      const destination = dashboardRoutes[profile.role];

      if (!destination) {
        await supabase.auth.signOut();
        throw new Error("Invalid user role.");
      }

      navigate(destination);
    } catch (err) {
      setError(err.message || "Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-logo">
          <Milk size={35} />
        </div>

        <h1>Welcome to Worli Dairy</h1>
        <p>Fresh milk delivered to your doorstep</p>

        <form onSubmit={handleLogin}>
          <label htmlFor="email">Email Address</label>

          <input
            id="email"
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label htmlFor="password">Password</label>

          <input
            id="password"
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {error && <p className="login-error">{error}</p>}

          <button type="submit" disabled={loading}>
            {loading ? "Signing in..." : "Login"}
          </button>
        </form>

        <p className="login-footer">
          By continuing, you agree to our Terms & Conditions.
        </p>
      </div>
    </div>
  );
}

export default Login;
