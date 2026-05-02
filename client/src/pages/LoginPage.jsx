import { useState } from "react";

import { Link, useNavigate } from "react-router-dom";

import {
  loginUser,
} from "../features/auth/authApi";

import authStore from "../store/authStore";

function LoginPage() {

  const navigate = useNavigate();

  const setAuth =
    authStore(
      (state) => state.setAuth
    );

  const [formData, setFormData] =
    useState({
      email: "",
      password: "",
    });

  const handleChange = (e) => {

    setFormData({
      ...formData,

      [e.target.name]:
        e.target.value,
    });

  };

  const handleSubmit =
    async (e) => {

      e.preventDefault();

      try {

        const data =
          await loginUser(
            formData
          );

        setAuth(data);

        navigate(
          "/dashboard"
        );

      } catch (error) {

        console.log(error);

      }

    };

  return (

    <div className="min-h-screen bg-zinc-950 text-white grid lg:grid-cols-2">

      {/* LEFT PANEL */}

      <div className="hidden lg:flex flex-col justify-center px-20 border-r border-zinc-800">

        <div>

          <h1 className="text-5xl font-bold leading-tight">

            Realtime
            <br />
            Interview Platform

          </h1>

          <p className="mt-6 text-zinc-400 text-lg leading-relaxed max-w-md">

            Collaborate through live coding,
            realtime communication,
            and seamless technical interviews.

          </p>

        </div>

      </div>

      {/* RIGHT PANEL */}

      <div className="flex items-center justify-center px-6 py-12 sm:px-10">

        <div className="w-full max-w-md">

          {/* MOBILE BRAND */}

          <div className="lg:hidden mb-10">

            <h1 className="text-3xl font-bold">

              Interview Platform

            </h1>

            <p className="text-zinc-400 mt-2">

              Realtime developer collaboration.

            </p>

          </div>

          {/* HEADER */}

          <div className="mb-10">

            <h2 className="text-3xl sm:text-4xl font-bold">

              Welcome Back

            </h2>

            <p className="text-zinc-400 mt-3">

              Login to continue your session.

            </p>

          </div>

          {/* FORM */}

          <form
            onSubmit={handleSubmit}
            className="space-y-5"
          >

            {/* EMAIL */}

            <div>

              <label className="text-sm text-zinc-400">

                Email

              </label>

              <input
                type="email"
                name="email"
                placeholder="you@example.com"
                onChange={handleChange}
                className="
                  w-full
                  mt-2
                  bg-zinc-900
                  border border-zinc-800
                  rounded-xl
                  px-4
                  py-3
                  outline-none
                  transition
                  focus:border-indigo-500
                "
              />

            </div>

            {/* PASSWORD */}

            <div>

              <label className="text-sm text-zinc-400">

                Password

              </label>

              <input
                type="password"
                name="password"
                placeholder="••••••••"
                onChange={handleChange}
                className="
                  w-full
                  mt-2
                  bg-zinc-900
                  border border-zinc-800
                  rounded-xl
                  px-4
                  py-3
                  outline-none
                  transition
                  focus:border-indigo-500
                "
              />

            </div>

            {/* BUTTON */}

            <button
              type="submit"
              className="
                w-full
                bg-indigo-600
                hover:bg-indigo-500
                transition
                rounded-xl
                py-3
                font-semibold
              "
            >

              Login

            </button>

          </form>

          {/* FOOTER */}

          <p className="mt-6 text-sm text-zinc-400">

            Don't have an account?{" "}

            <Link
              to="/register"
              className="
                text-indigo-400
                hover:text-indigo-300
              "
            >

              Register

            </Link>

          </p>

        </div>

      </div>

    </div>

  );

}

export default LoginPage;