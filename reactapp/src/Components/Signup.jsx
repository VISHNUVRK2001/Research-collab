import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate, Link } from 'react-router-dom';

const Signup = () => {
  const [isSuccessOpen, setIsSuccessOpen] = useState(false);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({ mode: "onChange" });

  const password = watch("password");

  const onSubmit = (data) => {
    console.log("Form Data:", data);
    setIsSuccessOpen(true); // Show the "User Registration is Successful!" popup
  };

  const handleOkClick = () => {
    setIsSuccessOpen(false);
    navigate('/login'); // Redirect to login page as per your SRS
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      {/* Main Card */}
      <div className="flex flex-col md:flex-row w-full max-w-4xl bg-white rounded-xl shadow-2xl overflow-hidden min-h-[580px]">
        
        {/* Left Side: Gradient Banner (Matching Image 1) */}
        <div className="w-full md:w-5/12 bg-gradient-to-br from-[#4dd0e1] via-[#6366f1] to-[#a855f7] p-10 flex flex-col justify-center text-white">
          <h1 className="text-4xl font-bold mb-6">ResearchCollab</h1>
          <p className="text-lg leading-relaxed opacity-90">
            Collaborate on meaningful research — join as a mentor or researcher and contribute to innovation.
          </p>
        </div>

        {/* Right Side: Signup Form */}
        <div className="w-full md:w-7/12 p-8 md:p-12 flex flex-col justify-center bg-white">
          <h2 className="text-2xl font-semibold text-center text-gray-800 mb-8">Signup</h2>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {/* User Name */}
            <div className="relative">
              <input
                type="text"
                placeholder="User Name"
                className={`w-full border-b-2 py-2 outline-none transition-colors text-sm ${errors.userName ? 'border-red-500' : 'border-gray-200 focus:border-brand-purple'}`}
                {...register("userName", { required: "User Name is required" })}
              />
              {errors.userName && <p className="text-red-500 text-[10px] mt-1">{errors.userName.message}</p>}
            </div>

            {/* Email */}
            <div className="relative">
              <input
                type="email"
                placeholder="Email"
                className={`w-full border-b-2 py-2 outline-none transition-colors text-sm ${errors.email ? 'border-red-500' : 'border-gray-200 focus:border-brand-purple'}`}
                {...register("email", { 
                  required: "Email is required",
                  pattern: {
                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                    message: "Please enter a valid email"
                  }
                })}
              />
              {errors.email && <p className="text-red-500 text-[10px] mt-1">{errors.email.message}</p>}
            </div>

            {/* Mobile Number */}
            <div className="relative">
              <input
                type="text"
                placeholder="Mobile Number"
                className={`w-full border-b-2 py-2 outline-none transition-colors text-sm ${errors.mobile ? 'border-red-500' : 'border-gray-200 focus:border-brand-purple'}`}
                {...register("mobile", { 
                  required: "Mobile Number is required",
                  pattern: {
                    value: /^[0-9]{10}$/,
                    message: "Mobile number must be 10 digits"
                  }
                })}
              />
              {errors.mobile && <p className="text-red-500 text-[10px] mt-1">{errors.mobile.message}</p>}
            </div>

            {/* Password */}
            <div className="relative">
              <input
                type="password"
                placeholder="Password"
                className={`w-full border-b-2 py-2 outline-none transition-colors text-sm ${errors.password ? 'border-red-500' : 'border-gray-200 focus:border-brand-purple'}`}
                {...register("password", { 
                  required: "Password is required",
                  minLength: { value: 6, message: "Password must be at least 6 characters" }
                })}
              />
              {errors.password && <p className="text-red-500 text-[10px] mt-1">{errors.password.message}</p>}
            </div>

            {/* Confirm Password */}
            <div className="relative">
              <input
                type="password"
                placeholder="Confirm Password"
                className={`w-full border-b-2 py-2 outline-none transition-colors text-sm ${errors.confirmPassword ? 'border-red-500' : 'border-gray-200 focus:border-brand-purple'}`}
                {...register("confirmPassword", { 
                  required: "Confirm Password is required",
                  validate: value => value === password || "Passwords do not match"
                })}
              />
              {errors.confirmPassword && <p className="text-red-500 text-[10px] mt-1">{errors.confirmPassword.message}</p>}
            </div>

            {/* Role Select */}
            <div className="relative">
              <select
                className="w-full border-b-2 py-2 outline-none border-gray-200 focus:border-brand-purple bg-transparent text-gray-500 text-sm appearance-none"
                {...register("role", { required: "Please select a role" })}
              >
                <option value="">Select Role</option>
                <option value="researcher">Researcher</option>
                <option value="mentor">Mentor</option>
              </select>
              <div className="absolute right-0 top-3 pointer-events-none text-gray-400">▼</div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-brand-purple hover:bg-[#6a4eb0] text-white font-medium py-3 rounded-md transition-all mt-6 shadow-md"
            >
              Submit
            </button>
          </form>

          {/* Login Link */}
          <p className="text-center text-xs text-gray-500 mt-6">
            Already have an account? <Link to="/login" className="text-blue-500 hover:underline">Login</Link>
          </p>
        </div>
      </div>

      {/* SUCCESS POPUP (Image 4) */}
      {isSuccessOpen && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 animate-fade-in">
          <div className="bg-white rounded-lg shadow-2xl p-8 max-w-[320px] w-full text-center">
            <p className="text-base font-medium text-gray-700 mb-8">User Registration is Successful!</p>
            <button
              onClick={handleOkClick}
              className="bg-brand-cyan hover:bg-[#3dbcc9] text-white px-10 py-2 rounded shadow-sm transition-colors"
            >
              Ok
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Signup;