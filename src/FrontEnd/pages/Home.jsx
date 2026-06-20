import { useNavigate } from "react-router-dom";

import "../styles/Home.css";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="bg">
      <div className="mobile">
        <div className="content">
          <h2>Welcome to PopX</h2>
          <p>
            Lorem ipsum dolor sit amet, <br />
            consectetur adipiscing elit.
          </p>

          <button className="btn primary" onClick={() => navigate("/register")}>
            Create Account
          </button>

          <button className="btn secondary" onClick={() => navigate("/login")}>
            Already Registered? Login
          </button>
        </div>
      </div>
    </div>
  );
};

export default Home;