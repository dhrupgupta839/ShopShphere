import React from 'react'

const Login = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 px-4">

      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg">

        <h1 className="text-center text-3xl font-bold text-blue-600">
          TechCart
        </h1>

        <h2 className="mt-4 text-center text-2xl font-semibold text-gray-800">
          Welcome Back!
        </h2>

        <p className="mt-2 text-center text-gray-500">
          Login to your account
        </p>

        <form className="mt-8">

          <label className="font-medium text-gray-700">
            Email Address
          </label>
          <input
            type="email"
            placeholder="Enter your email"
            className="mt-2 w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-600"
          />

          <label className="mt-5 block font-medium text-gray-700">
            Password
          </label>
          <input
            type="password"
            placeholder="Enter your password"
            className="mt-2 w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-600"
          />

          <button
            type="submit"
            className="mt-7 w-full rounded-lg bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700"
          >
            Login
          </button>

        </form>

        <p className="mt-6 text-center text-gray-600">
          Don't have an account?
          <a href="/register" className="ml-1 font-semibold text-blue-600">
            Register
          </a>
        </p>

      </div>
    </div>
  );
};

export default Login;
