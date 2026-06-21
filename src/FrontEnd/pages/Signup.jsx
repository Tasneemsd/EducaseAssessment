import "../styles/Signup.css";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

const Signup = () => {
  const navigate = useNavigate();


  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [company, setCompany] = useState("");
  const [agency, setAgency] = useState("Yes");

  const handleSignup = () => {
    if (!name || !phone || !email || !password) {
      alert("Please fill all required fields");
      return;
    }


    if (!email.includes("@")) {
      alert("Enter a valid email address");
      return;
    }
    
    if (!/^\d{10}$/.test(phone)) {
      alert("Enter a valid 10-digit phone number");
      return;
    }

    if (password.length < 6) {
      alert("Password must be at least 6 characters");
      return;
    }


    const user = {
      name,
      phone,
      email,
      password,
      company,
      agency,
      bio: "Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam",
    };

    localStorage.setItem("user", JSON.stringify(user));
    console.log(name, phone, email, password, company, agency);
    console.log("User data saved:", user);
    console.log("User data in localStorage:", JSON.parse(localStorage.getItem("user")));

    navigate("/profile");
  };

  return (
    <div className="bg">
      <div className="mobile">
        <h2>Create your</h2>
        <h2 className="a1">PopX account</h2>


        <fieldset class="fieldset">
          <legend>Full Name<span className="required">*</span></legend>
          <input required value={name} onChange={(e) => setName(e.target.value)} />
        </fieldset>

        <fieldset class="fieldset">
          <legend>Phone Number<span className="required">*</span></legend>
          <input required value={phone} onChange={(e) => setPhone(e.target.value)} />
        </fieldset>

        <fieldset class="fieldset">
          <legend>Email Address<span className="required">*</span></legend>
          <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
        </fieldset>
        <fieldset class="fieldset">
          <legend>Password<span className="required">*</span></legend>
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </fieldset>

        <fieldset class="fieldset">
          <legend>Company Name</legend>
          <input value={company} required onChange={(e) => setCompany(e.target.value)} />
        </fieldset>

        <p className="agency">Are you an Agency?*</p>
        <div className="radio">
          <label>
            <input
              type="radio"
              name="a"
              checked={agency === "Yes"}
              onChange={() => setAgency("Yes")}
            />{" "}
            Yes
          </label>
          <label>
            <input
              type="radio"
              name="a"
              checked={agency === "No"}
              onChange={() => setAgency("No")}
            />{" "}
            No
          </label>
        </div>

        <button className="hbutton" onClick={handleSignup}>
          Create Account
        </button>
      </div>
    </div>
  );
};

export default Signup;