import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleRegister = () => {
    if (!email || !password) {
      alert("Please fill all fields");
      return;
    }

    // Mock registration (store user)
    localStorage.setItem(
      "registeredUser",
      JSON.stringify({ email })
    );

    alert("Registration successful! Please login.");
    navigate("/login");
  };

  return (
    <div className="container mt-5">
      <h2>Register</h2>

      <input
        className="form-control mt-2"
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        className="form-control mt-2"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      />

      <button
        className="btn btn-primary mt-3"
        onClick={handleRegister}
      >
        Register
      </button>
    </div>
  );
}

export default Register;
