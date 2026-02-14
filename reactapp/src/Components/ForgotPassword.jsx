import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import useApi from '../hooks/useApi'; // Adjust path to your hook
import {toast} from 'react-toastify'

const ForgotPassword = () => {
  const [step, setStep] = useState(1);
  const [resetToken, setResetToken] = useState(""); // Store the token here
  const { callApi, loading, error } = useApi();
  const { register, handleSubmit, watch, formState: { errors } } = useForm();
  const navigate = useNavigate();

  const userEmail = watch("email");

  // STEP 1: Send OTP
  const onSubmitEmail = async (data) => {
    try {
      await callApi('/auth/sendOtp', 'POST', { email: data.email });
      setStep(2);
    } catch (err) {
      // Error is handled by the hook's 'error' state
    }
  };

  // STEP 2: Verify OTP
  const onSubmitCode = async (data) => {
    try {
      const response = await callApi('/auth/verifyOtp', 'POST', { 
        email: userEmail, 
        otp: data.code 
      });
      setResetToken(response.resetToken); // Save token for final step
      setStep(3);
    } catch (err) {
      console.error(err);
    }
  };

  // STEP 3: Change Password
  const onSubmitNewPassword = async (data) => {
    try {
      await callApi('/auth/resetPassword', 'POST', { 
        resetToken, 
        newPassword: data.newPassword 
      });
      toast.success('Password updated successfully!')
      navigate('/login');
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen bg-[#f4f7fe] flex items-center justify-center p-4">
      <div className="flex flex-col md:flex-row w-full max-w-5xl bg-white rounded-2xl shadow-2xl overflow-hidden min-h-[550px]">
        
        {/* Left Side Branding */}
        <div className="w-full md:w-1/2 bg-gradient-to-br from-[#4fd1c5] via-[#5a67d8] to-[#9f7aea] p-12 flex flex-col justify-center text-white">
          <h1 className="text-4xl font-bold mb-6 tracking-tight">ResearchCollab</h1>
          <p className="text-lg opacity-90">
            {step === 1 && "Don't worry, it happens. Let's get you back in."}
            {step === 2 && "Enter the code sent to your email."}
            {step === 3 && "Create a strong new password."}
          </p>
        </div>

        {/* Right Side Form */}
        <div className="w-full md:w-1/2 bg-white flex items-center justify-center p-6">
          <div className="w-full max-w-md p-8">
            
            {/* Show error message from useApi hook if any */}
            {error && (
              <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-lg text-sm text-center">
                {error}
              </div>
            )}

            {step === 1 && (
              <form onSubmit={handleSubmit(onSubmitEmail)} className="space-y-6">
                <h2 className="text-3xl font-semibold text-center">Forgot Password</h2>
                <input
                  type="email"
                  placeholder="Email Address"
                  className="w-full px-4 py-3 rounded-lg border border-gray-300"
                  {...register('email', { required: 'Email is required' })}
                />
                <button type="submit" disabled={loading} className="w-full bg-[#005696] text-white py-3 rounded-lg">
                  {loading ? "Sending..." : "Send Code"}
                </button>
              </form>
            )}

            {step === 2 && (
              <form onSubmit={handleSubmit(onSubmitCode)} className="space-y-6 text-center">
                <h2 className="text-2xl font-semibold">Check your mail</h2>
                <input
                  type="text"
                  placeholder="6-digit code"
                  maxLength={6}
                  className="w-full px-4 py-3 text-center tracking-widest text-xl font-bold border border-gray-300 rounded-lg"
                  {...register('code', { required: 'Code is required' })}
                />
                <button type="submit" disabled={loading} className="w-full bg-[#005696] text-white py-3 rounded-lg">
                  {loading ? "Verifying..." : "Verify Code"}
                </button>
              </form>
            )}

            {step === 3 && (
              <form onSubmit={handleSubmit(onSubmitNewPassword)} className="space-y-6">
                <h2 className="text-2xl font-semibold text-center">Set New Password</h2>
                <input
                  type="password"
                  placeholder="New Password"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                  {...register('newPassword', { required: 'Required', minLength: 6 })}
                />
                <input
                  type="password"
                  placeholder="Confirm New Password"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                  {...register('confirmPassword', { 
                    validate: v => v === watch('newPassword') || "Passwords don't match"
                  })}
                />
                <button type="submit" disabled={loading} className="w-full bg-[#005696] text-white py-3 rounded-lg">
                  {loading ? "Updating..." : "Reset Password"}
                </button>
              </form>
            )}

            <div className="mt-8 text-center">
              <Link to="/login" className="text-sm text-blue-600 hover:underline">Back to Login</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;