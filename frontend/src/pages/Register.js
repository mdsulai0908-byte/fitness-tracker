import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function Register() {
  const [form, setForm] = useState({});
  const navigate = useNavigate();

  const handleSubmit = () => {
    if (form.name && form.email && form.password) {
      alert("Registered Successfully (Demo Mode)");
      navigate("/");
    } else {
      alert("Please fill all fields");
    }
  };

  return (
    <div className="form">
      <h2>Register</h2>

      <input
        placeholder="Full Name"
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />

      <input
        placeholder="Email"
        onChange={(e) => setForm({ ...form, email: e.target.value })}
      />

      <input
        type="password"
        placeholder="Password"
        onChange={(e) => setForm({ ...form, password: e.target.value })}
      />

      <button onClick={handleSubmit}>Register</button>

      <Link to="/">Back to Login</Link>
    </div>
  );
}

export default Register;