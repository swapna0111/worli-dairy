import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Milk } from "lucide-react";
import "./Login.css";

function Login() {
  const navigate = useNavigate();

  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    if (!/^[6-9]\d{9}$/.test(phone)) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }

    setError("");

    // Demo login: OTP verification will be connected later.
    navigate("/consumer/dashboard");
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
          <label htmlFor="phone">Mobile Number</label>

          <input
            id="phone"
            type="tel"
            placeholder="Enter 10-digit mobile number"
            maxLength={10}
            value={phone}
            onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
          />

          {error && <p className="login-error">{error}</p>}

          <button type="submit">Continue</button>
        </form>

        <p className="login-footer">
          By continuing, you agree to our Terms & Conditions.
        </p>
      </div>
    </div>
  );
}

export default Login;