import "../styles/Login.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const isDisabled = !email || !password;

    const handleLogin = () => {
        const user = JSON.parse(localStorage.getItem("user"));
        console.log("Attempting login with:", { email, password });
        if (!user) {
            alert("No account found. Please signup first.");
            console.log("No user data in localStorage.");
            return;
        }

        if (user.email === email && user.password === password) {
            console.log("Login successful. Navigating to profile.");
            navigate("/profile");
        } else {
            console.log("Invalid credentials.");
            alert("Invalid credentials");
        }
    };

    return (
        <div className="bg">
            <div className="mobile">
                <h2>Signin to your </h2>
                <h2 className="a1">PopX account</h2>
                <p>Lorem ipsum dolor sit amet,</p>
                <p className="a2">consectetur adipiscing elit.</p>

                <fieldset class="fieldset">
                    <legend>Email Address</legend>

                    <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                </fieldset>
                <fieldset class="fieldset">
                    <legend>Password</legend>
                    <input
                        type="password"
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                </fieldset>
                <button
                    className={isDisabled ? "disabled" : "active"}
                    disabled={isDisabled}
                    onClick={handleLogin}
                >
                    Login
                </button>
            </div>
        </div>
    );
};

export default Login;