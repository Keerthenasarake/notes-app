import "./Register.css";
import { Link } from "react-router-dom";

function Register() {
  return (
    <div className="register-container">
      <div className="register-box">
        <h1>NeuroNote</h1>

        <p>Create your account</p>

        <form>
          <label>Name</label>

          <input type="text" placeholder="Enter your name" />

          <label>Email</label>

          <input type="email" placeholder="Enter your email" />

          <label>Password</label>

          <input type="password" placeholder="Enter your password" />

          <label>Confirm Password</label>

          <input type="password" placeholder="Confirm your password" />

          <button type="submit">Register</button>
        </form>

        <p className="bottom-text">
          Already have an account?
          <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  );
}

export default Register;
