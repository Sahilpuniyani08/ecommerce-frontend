import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { useForm, Controller } from "react-hook-form";
import { registerUser } from "../features/auth/authThunks";
import CustomInput from "../components/common/CustompInput";
import { useState } from "react";
import { showError, showSuccess } from "../components/common/Toast";
import Loader from "../components/common/Loader";
import Heading from "../components/common/Heading";
import { diningTable, hangingChair } from "../assets/images";

const Register = () => {
  const [loading, setLoading] = useState(false)
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const {
    control,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm({
    mode: "onChange", // validates on change
    defaultValues: {
      name: "",
      email: "",
      password: "",
    },
  });
  const onSubmit = async (data) => {
    try {
      setLoading(true)
      const result = await dispatch(registerUser(data)).unwrap(); // ✅ unwrap the thunk
      console.log("Register success:", result);

      // Check response status
      if (result && result.success) {
        showSuccess("Account created successfully!");
        navigate("/");
      }
    } catch (err) {
      console.error("Register failed:", err);
      showError(err || "Registration failed");
    }
    finally {
      setLoading(false)
    }
  };


  return (
    <div className=" relative overflow-hidden min-h-screen flex items-center justify-center bg-[#F6F6F6] ">

      <img src={diningTable} alt="contact-img-1" className=" absolute  w-[50%] sm:w-[30%] -rotate-12 right-0  -bottom-6 md:-bottom-20"  />
      <img src={hangingChair} alt="contact-img-1" className="absolute -scale-x-100 rotate-6 transform w-[50%] sm:w-[30%]  left-0 -top-2 z-20" />
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white white z-10 p-6 rounded-2xl space-y-5 shadow-md w-[90%] max-w-md"
      >
        <Heading text={"Create Account"} className="text-2xl sm:text-3xl font-playFair text-textPrimary mb-6 text-center" />

        {/* Name */}
        <Controller
          name="name"
          control={control}
          rules={{ required: "Name is required" }}
          render={({ field }) => (
            <CustomInput
              label="Name"
              {...field}
              error={errors.name?.message}
            />
          )}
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
        <div>


          {/* Submit */}
          <button
            type="submit"
            disabled={!isValid || loading}
            className={`w-full py-2 px-4 rounded-lg font-monsterrat text-white transition  flex items-center justify-center
            ${isValid ? "bg-textPrimary hover:opacity-90" : "bg-accentPrimary cursor-not-allowed"}`}
          >
            {
              loading ? <Loader color="#fff" /> : "Register"
            }
          </button>
          <p className="text-xs font-medium mt-3 text-center">already have an account?
            <Link to="/login" className="text-sm font-semibold">login</Link></p>
        </div>
      </form>
    </div>
  );
};

export default Register;
