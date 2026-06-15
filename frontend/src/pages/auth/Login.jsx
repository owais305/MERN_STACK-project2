import React, { useEffect, useState } from "react";

import style from "../../style/auth/Login.module.css";

import { useNavigate } from "react-router-dom";

import { loginUser } from "../../apis/api.js";

import cookies from "js-cookie";

function Login() {
  const [show, setShow] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,

      [e.target.name]: e.target.value,
    });
  };

  const formHandle = async (e) => {
    e.preventDefault();

    try {
      const data = await loginUser(formData);

      console.log(data);

      alert("Login Successful");

      navigate("/admin-dashboard");

      setFormData({
        email: "",
        password: "",
      });
    } catch (error) {
      console.log(error.message);

      alert(error.message);
    }
  };

  useEffect(() => {
    const token = cookies.get("token");

    if (token) {
      navigate("/admin-dashboard");
    }
  }, []);

  return (
    <div className={style.container}>
      <div className={style.inrContainer}>
        <div className={style.heading}>
          <h1>Login Account</h1>
        </div>

        <form className={style.form} onSubmit={formHandle}>
          {/* Email */}
          <div className={style.secondDivs}>
            <p>Email Address</p>

            <input
              className={style.signupInputs1}
              type="email"
              name="email"
              placeholder="raj@gmail.com"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          {/* Password */}
          <div className={style.secondDivs}>
            <p>Password</p>

            <input
              className={style.signupInputs1}
              type={show ? "text" : "password"}
              name="password"
              placeholder="Enter Password"
              value={formData.password}
              onChange={handleChange}
              required
            />

            <button
              className={style.showPassword}
              type="button"
              onClick={() => setShow(!show)}
            >
              👁️
            </button>
          </div>

          <button type="submit" className={style.signupBtn}>
            Login
          </button>
        </form>
        <div className={style.bottomText}>
          <p>
            Don't have an account?
            <span onClick={() => navigate("/signup")}>Signup</span>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
