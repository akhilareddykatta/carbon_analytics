import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

function Login() {
  const { login } = useContext(AuthContext);
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    if (!email) {
      alert("Please enter email");
      return;
    }

    login(email);              // authenticate user
    navigate("/dashboard");    // 🔥 redirect to dashboard
  };

  return (
    <div className="container mt-5">
      <h2>Login</h2>

      <input
        className="form-control"
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
      />

      <button
        className="btn btn-success mt-3"
        onClick={handleLogin}
      >
        Login
      </button>
    </div>
  );
}

export default Login;
