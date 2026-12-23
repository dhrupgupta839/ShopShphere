
const Register = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 px-4">

      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg">

        <h1 className="text-center text-3xl font-bold text-blue-600">
          TechCart
        </h1>

        <h2 className="mt-4 text-center text-2xl font-semibold">
          Create Account
        </h2>

        <p className="mt-2 text-center text-gray-500">
          Join TechCart today!
        </p>

        <form className="mt-8">

          <label className="font-medium">Username</label>
          <input
            type="text"
            placeholder="Enter username"
            className="mt-2 w-full rounded-lg border p-3 outline-none focus:border-blue-600"
          />

          <label className="mt-5 block font-medium">Email</label>
          <input
            type="email"
            placeholder="Enter email"
            className="mt-2 w-full rounded-lg border p-3 outline-none focus:border-blue-600"
          />

          <label className="mt-5 block font-medium">Password</label>
          <input
            type="password"
            placeholder="Create password"
            className="mt-2 w-full rounded-lg border p-3 outline-none focus:border-blue-600"
          />

          <button
            type="submit"
            className="mt-7 w-full rounded-lg bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700"
          >
            Register
          </button>

        </form>

        <p className="mt-6 text-center text-gray-600">
          Already have an account?
          <a href="/login" className="ml-1 font-semibold text-blue-600">
            Login
          </a>
        </p>

      </div>
    </div>
  );
};

export default Register;
