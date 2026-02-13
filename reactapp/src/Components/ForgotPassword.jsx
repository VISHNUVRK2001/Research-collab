import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';

const ForgotPassword = () => {
  const [step, setStep] = useState(1); // 1: Email, 2: Code, 3: New Password
  const [isLoading, setIsLoading] = useState(false);
  const { register, handleSubmit, watch, formState: { errors } } = useForm();
  const navigate = useNavigate();

  const userEmail = watch("email");

  const onSubmitEmail = async (data) => {
    setIsLoading(true);
    // Simulate API call to send OTP
    console.log("Sending OTP to:", data.email);
    setTimeout(() => {
      setIsLoading(false);
      setStep(2);
    }, 1500);
  };

  const onSubmitCode = async (data) => {
    setIsLoading(true);
    // Simulate OTP verification
    console.log("Verifying Code:", data.code);
    setTimeout(() => {
      setIsLoading(false);
      setStep(3);
    }, 1500);
  };

  const onSubmitNewPassword = async (data) => {
    setIsLoading(true);
    // Simulate Password Update
    console.log("Updating password for:", userEmail);
    setTimeout(() => {
      setIsLoading(false);
      alert("Password updated successfully!");
      navigate('/login');
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#f4f7fe] flex items-center justify-center p-4">
      <div className="flex flex-col md:flex-row w-full max-w-5xl bg-white rounded-2xl shadow-2xl overflow-hidden min-h-[550px]">
        
        {/* Left Side - Consistent Branding */}
        <div className="w-full md:w-1/2 bg-gradient-to-br from-[#4fd1c5] via-[#5a67d8] to-[#9f7aea] p-12 flex flex-col justify-center text-white">
          <h1 className="text-4xl font-bold mb-6 tracking-tight">ResearchCollab</h1>
          <p className="text-lg leading-relaxed opacity-90 max-w-sm">
            {step === 1 && "Don't worry, it happens. Let's get you back into your account."}
            {step === 2 && "We've sent a verification code to your inbox. Please check your mail."}
            {step === 3 && "Almost there! Create a strong new password to secure your account."}
          </p>
        </div>

        {/* Right Side - Form Logic */}
        <div className="w-full md:w-1/2 bg-white flex items-center justify-center p-6 md:p-12">
          <div className="w-full max-w-md bg-white rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-8 md:p-10 border border-gray-50">
            
            {/* STEP 1: ENTER EMAIL */}
            {step === 1 && (
              <form onSubmit={handleSubmit(onSubmitEmail)} className="space-y-6">
                <h2 className="text-3xl font-semibold text-gray-800 text-center mb-4">Forgot Password</h2>
                <p className="text-sm text-gray-500 text-center mb-8">Enter your email and we'll send you a recovery code.</p>
                
                <div>
                  <input
                    type="email"
                    placeholder="Email Address"
                    className={`w-full px-4 py-3 rounded-lg border ${errors.email ? 'border-red-500' : 'border-gray-300'} focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all`}
                    {...register('email', { required: 'Email is required' })}
                  />
                  {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
                </div>

                <button type="submit" disabled={isLoading} className="w-full bg-[#005696] hover:bg-[#004a82] text-white font-semibold py-3 rounded-lg shadow-md transition-all active:scale-[0.98]">
                  {isLoading ? "Sending..." : "Send Code"}
                </button>
              </form>
            )}

            {/* STEP 2: ENTER CODE (MAILBOX CHECK) */}
            {step === 2 && (
              <form onSubmit={handleSubmit(onSubmitCode)} className="space-y-6 text-center">
                <div className="flex justify-center mb-4">
                  <div className="bg-blue-50 p-4 rounded-full">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-[#5a67d8]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                </div>
                <h2 className="text-2xl font-semibold text-gray-800">Check your mail</h2>
                <p className="text-sm text-gray-500">We sent a 6-digit code to <br/><span className="font-medium text-gray-700">{userEmail}</span></p>
                
                <input
                  type="text"
                  placeholder="Enter 6-digit code"
                  maxLength={6}
                  className="w-full px-4 py-3 text-center tracking-[1em] text-xl font-bold rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  {...register('code', { required: 'Code is required', minLength: 6 })}
                />

                <button type="submit" className="w-full bg-[#005696] hover:bg-[#004a82] text-white font-semibold py-3 rounded-lg shadow-md">
                  Verify Code
                </button>
                <button type="button" onClick={() => setStep(1)} className="text-sm text-gray-500 hover:underline">
                  Resend code or change email
                </button>
              </form>
            )}

            {/* STEP 3: RESET PASSWORD */}
            {step === 3 && (
              <form onSubmit={handleSubmit(onSubmitNewPassword)} className="space-y-6">
                <h2 className="text-2xl font-semibold text-gray-800 text-center">Set New Password</h2>
                <div>
                  <input
                    type="password"
                    placeholder="New Password"
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    {...register('newPassword', { required: 'Required', minLength: 6 })}
                  />
                </div>
                <div>
                  <input
                    type="password"
                    placeholder="Confirm New Password"
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    {...register('confirmPassword', { 
                      validate: value => value === watch('newPassword') || "Passwords don't match"
                    })}
                  />
                  {errors.confirmPassword && <p className="text-red-500 text-xs mt-1">{errors.confirmPassword.message}</p>}
                </div>

                <button type="submit" className="w-full bg-[#005696] hover:bg-[#004a82] text-white font-semibold py-3 rounded-lg shadow-md">
                  Reset Password
                </button>
              </form>
            )}

            <div className="mt-8 text-center">
              <Link to="/login" className="text-sm text-[#6366f1] font-medium hover:underline flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                Back to Login
              </Link>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;