import { User, Mail, Lock } from "lucide-react";

export default function Signup() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#050816] px-6">

      <div className="w-full max-w-md rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl">

        <h1 className="text-center text-4xl font-bold text-white">
          Create Account
        </h1>

        <p className="mt-2 text-center text-gray-400">
          Join ABEXUS AI today
        </p>

        {/* Name */}
        <div className="mt-8">
          <label className="mb-2 block text-gray-300">
            Full Name
          </label>

          <div className="flex items-center rounded-xl bg-white/10 px-4">
            <User className="text-cyan-400" size={20} />

            <input
              type="text"
              placeholder="Enter your name"
              className="w-full bg-transparent p-4 text-white outline-none"
            />
          </div>
        </div>

        {/* Email */}
        <div className="mt-6">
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
              placeholder="Create a password"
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
          Create Account
        </button>

      </div>

    </div>
  );
}