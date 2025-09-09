import React, { useState } from "react";
import Header from "./Header";

const Login = () => {
  const [isSgninForm, setIsSigninForm] = useState(true);
  const toggleSigninForm = () => {
    setIsSigninForm(!isSgninForm);
  };
  return (
    <div>
      <Header />
      <div className="absolute">
        <img
          src="https://assets.nflxext.com/ffe/siteui/vlv3/8d617e19-3c3c-4c28-8998-c9b14dbc7200/web/IN-en-20250901-TRIFECTA-perspective_48d84d4e-9558-46b8-a0f3-8b2dc8478431_small.jpg"
          alt="background image"
        />
      </div>
      <form className="w-3/12 p-12 absolute bg-black/70 my-24 mx-auto right-0 left-0 rounded-lg">
        <h1 className="font-bold text-3xl py-4 text-white">
          {isSgninForm ? "Sign In" : "Sign up"}
        </h1>
        <input
          type="text"
          placeholder="E Mail Address"
          className="p-4 my-4 w-full bg-gray-700"
        />
        {!isSgninForm && (
          <input
            type="text"
            placeholder="Name"
            className="p-4 my-4 w-full bg-gray-700"
          />
        )}
        <input
          type="password"
          placeholder="PassWord"
          className="p-4 my-4 w-full bg-gray-700"
        />
        <button className="p-4 my-6 bg-red-700 w-full">
          {" "}
          {isSgninForm ? "Sign In" : "Sign up"}
        </button>
        <p
          className="py-4 text-white cursor-pointer"
          onClick={toggleSigninForm}
        >
          {isSgninForm
            ? "Are you new to Netflix? Signup Now"
            : "Already Register Sign in Now"}
        </p>
      </form>
    </div>
  );
};

export default Login;
