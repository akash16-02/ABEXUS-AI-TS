import { Mail, Lock } from "lucide-react";

export default function Login() {
  return (
    <div className="min-h-screen bg-[#050816] flex items-center justify-center px-6">

      <div className="w-full max-w-md rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl">

        <h1 className="text-center text-4xl font-bold text-white">
          Welcome Back
        </h1>

        <p className="mt-2 text-center text-gray-400">
          Sign in to ABEXUS AI
        </p>

        {/* Email */}
        <div className="mt-8">
          <label className="mb-2 block text-gray-300">
            Email
          </label>

          <div className="flex items-center rounded-xl bg-white/10 px-4">
            <Mail className="text-cyan-400" size={20} />

            <input
              type="email"
              placeholder="Enter your email"
              className="w-full bg-transparent p-4 text-white outline-none"
            />
          </div>
        </div>

        {/* Password */}
        <div className="mt-6">
          <label className="mb-2 block text-gray-300">
            Password
          </label>

          <div className="flex items-center rounded-xl bg-white/10 px-4">
            <Lock className="text-cyan-400" size={20} />

            <input
              type="password"
              placeholder="Enter your password"
              className="w-full bg-transparent p-4 text-white outline-none"
            />
          </div>
        </div>

        <button
          className="
            mt-8
            w-full
            rounded-xl
            bg-cyan-500
            py-3
            font-semibold
            text-white
            transition
            hover:bg-cyan-400
          "
        >
          Login
        </button>

      </div>

    </div>
  );
}