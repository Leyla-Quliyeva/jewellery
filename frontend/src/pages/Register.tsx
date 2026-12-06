import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { toast } from "sonner";
import { useRegisterMutation } from "@/services/authApi";
import { setCredentials } from "@/features/Auth/authSlice";

const inputClass =
  "w-full rounded-md border border-slate-300 bg-white px-4 py-3 text-base outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-400 sm:px-5 sm:py-4";

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [register, { isLoading }] = useRegisterMutation();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!name.trim() || !email.trim() || !password) {
      toast.error("Please fill in all fields");
      return;
    }
    if (password.length < 6) {
      toast.error("Password must be at least 6 characters");
      return;
    }
    if (password !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    try {
      const result = await register({ name, email, password }).unwrap();
      dispatch(setCredentials(result));
      toast.success("Account created successfully");
      navigate("/");
    } catch (err) {
      const message =
        (err as { data?: { message?: string } }).data?.message ??
        "Something went wrong";
      toast.error(message);
    }
  };

  return (
    <div className="urbanist flex min-h-[70vh] items-center justify-center px-4 py-10 sm:py-16">
      <div className="w-full max-w-xl">
        <h1 className="text-center text-3xl font-semibold text-slate-900 sm:text-4xl md:text-5xl">
          Create Account
        </h1>
        <p className="mt-3 text-center text-sm text-slate-600 sm:mt-4 sm:text-base">
          Please fill in the fields below
        </p>

        <form
          onSubmit={handleSubmit}
          className="mt-8 space-y-4 sm:mt-12 sm:space-y-6"
        >
          <input
            type="text"
            placeholder="Full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={inputClass}
          />

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={inputClass}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={inputClass}
          />

          <input
            type="password"
            placeholder="Confirm password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className={inputClass}
          />

          <button
            type="submit"
            disabled={isLoading}
            className="w-full cursor-pointer rounded-md border-2 border-black py-3 text-sm font-medium uppercase tracking-widest transition-colors duration-300 hover:border-orange-500 hover:bg-orange-500 hover:text-white disabled:opacity-60 sm:py-4"
          >
            {isLoading ? "Please wait..." : "Create"}
          </button>

          <div className="flex items-center justify-between text-sm">
            <span>Already have an account?</span>
            <Link
              to="/login"
              className="font-semibold uppercase tracking-wider underline hover:text-orange-500"
            >
              Sign in
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Register;
