import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { useForm, Controller } from "react-hook-form";
import { useState } from "react";
import { showError, showSuccess } from "../components/common/Toast";
import Loader from "../components/common/Loader";
import Heading from "../components/common/Heading";
import { diningTable, hangingChair } from "../assets/images";
import CustomInput from "../components/common/CustompInput";
import { loginUser } from "../features/auth/authThunks";


const Login = () => {
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const {
    control,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm({
    mode: "onChange",
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const handleLogin = async (data) => {
    console.log(data)
    try {
      setLoading(true);
      const result = await dispatch(loginUser(data)).unwrap();
      console.log("Login success:", result);

      if (result && result.success) {
        showSuccess("Login successful!");
        navigate("/"); // ✅ redirect after login
      }
    } catch (err) {
      console.error("Login failed:", err);
      showError(err || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative overflow-hidden min-h-screen flex items-center justify-center bg-[#F6F6F6]">
      {/* Background Images */}
      <img
        src={diningTable}
        alt="contact-img-1"
        className="absolute w-[50%] sm:w-[30%] -rotate-12 right-0 -bottom-6 md:-bottom-20"
      />
      <img
        src={hangingChair}
        alt="contact-img-1"
        className="absolute -scale-x-100 rotate-6 transform w-[50%] sm:w-[30%] left-0 -top-2 z-20"
      />

      {/* Login Form */}
      <form
        onSubmit={handleSubmit(handleLogin)}
        className="bg-white z-10 p-6 rounded-2xl space-y-5 shadow-md w-[90%] max-w-md"
      >
        <Heading
          text="Login"
          className="text-2xl sm:text-3xl font-playFair text-textPrimary mb-6 text-center"
        />

        {/* Email */}
        <Controller
          name="email"
          control={control}
          rules={{
            required: "Email is required",
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: "Invalid email address",
            },
          }}
          render={({ field }) => (
            <CustomInput
              label="Email"
              type="email"
              {...field}
              error={errors.email?.message}
            />
          )}
        />

        {/* Password */}
        <Controller
          name="password"
          control={control}
          rules={{
            required: "Password is required",
            minLength: {
              value: 6,
              message: "Password must be at least 6 characters",
            },
          }}
          render={({ field }) => (
            <CustomInput
              label="Password"
              type="password"
              {...field}
              error={errors.password?.message}
            />
          )}
        />

        {/* Submit */}
        <button
          type="submit"
          disabled={!isValid || loading}
          className={`w-full py-2 px-4 rounded-lg font-monsterrat text-white transition flex items-center justify-center
          ${isValid ? "bg-textPrimary hover:opacity-90" : "bg-accentPrimary cursor-not-allowed"}`}
        >
          {loading ? <Loader color="#fff" /> : "Login"}
        </button>

        {/* Redirect to Register */}
        <p className="text-xs font-medium mt-3 text-center">
          Don’t have an account?{" "}
          <Link to="/register" className="text-sm font-semibold">
            Register
          </Link>
        </p>
      </form>
    </div>
  );
};

export default Login;
