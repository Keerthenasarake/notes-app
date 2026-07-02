import "./Login.css";
import { Link } from "react-router-dom";

function Login() {
  return (
    <div className="login-container">
      <div className="login-box">
        <h1>NeuroNote</h1>

        <p>Welcome Back </p>

        <form>
          <label>Email</label>

          <input type="email" placeholder="Enter your email" />

          <label>Password</label>

          <input type="password" placeholder="Enter your password" />

          <button type="submit">Login</button>
        </form>

        <p className="bottom-text">
          Don't have an account?
          <Link to="/register">Register</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
