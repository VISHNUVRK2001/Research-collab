import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate, Link } from 'react-router-dom';
import useAuth from '../hooks/useAuth';

const Signup = () => {
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const { register, handleSubmit, watch, formState: { errors } } = useForm();
  const { signup, error: authError } = useAuth();
  const navigate = useNavigate();

  const password = watch('password');

  const onSubmit = async (data) => {
    await signup(data.username, data.email, data.mobile, data.password, data.role);
    if (!authError) {
      setShowSuccessModal(true);
    }
  };

  const handleModalClose = () => {
    setShowSuccessModal(false);
    navigate('/login');
  };

  return (
    <div className="relative min-h-screen bg-gray-50 flex items-center justify-center p-4">

      {showSuccessModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 backdrop-blur-sm p-4">

          <div className="bg-white rounded-xl shadow-2xl p-8 max-w-sm w-full transform transition-all scale-100 animate-in fade-in zoom-in duration-300">
            
            <div className="flex flex-col items-center text-center">

              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                </svg>
              </div>

              <h3 className="text-2xl font-bold text-gray-800 mb-2">Success!</h3>
              <p className="text-gray-600 mb-6">
                User Registration is Successful! You can now log in to your account.
              </p>

              <button onClick={handleModalClose}
                className="w-full bg-[#7E57C2] hover:bg-[#6A49AD] text-white font-bold py-3 rounded-lg shadow-md transition-colors">
                Okay
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="flex flex-col md:flex-row w-full max-w-4xl bg-white rounded-2xl shadow-2xl overflow-hidden min-h-[600px]">


        <div className="w-full md:w-1/2 bg-gradient-to-br from-[#4ECDC4] via-[#5562AD] to-[#7B61FF] p-12 flex flex-col justify-center text-white">
          <h1 className="text-4xl font-bold mb-6">ResearchCollab</h1>
          <p className="text-lg leading-relaxed opacity-90">
            Collaborate on meaningful research — join as a mentor or researcher and contribute to innovation.
          </p>
        </div>


        <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
          <h2 className="text-3xl font-semibold text-gray-800 text-center mb-8">Signup</h2>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="relative">
              <input
                type="text"
                placeholder="User Name"
                className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-purple-500 transition-colors placeholder-gray-400"
                {...register('username', { required: 'User Name is required' })}
              />
              {errors.username && <p className="text-red-500 text-[10px] absolute">{errors.username.message}</p>}
            </div>

            <div className="relative">
              <input
                type="email"
                placeholder="Email"
                className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-purple-500 transition-colors placeholder-gray-400"
                {...register('email', { required: 'Email is required' })} />
              {errors.email && <p className="text-red-500 text-[10px] absolute">{errors.email.message}</p>}
            </div>

            <div className="relative">
              <input
                type="text"
                placeholder="Mobile Number"
                className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-purple-500 transition-colors placeholder-gray-400"
                {...register('mobile', { required: 'Mobile Number is required' })}
              />
              {errors.mobile && <p className="text-red-500 text-[10px] absolute">{errors.mobile.message}</p>}
            </div>

            <div className="relative">
              <input
                type="password"
                placeholder="Password"
                className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-purple-500 transition-colors placeholder-gray-400"
                {...register('password', { required: 'Password is required' })}
              />
              {errors.password && <p className="text-red-500 text-[10px] absolute">{errors.password.message}</p>}
            </div>

            <div className="relative">
              <input
                type="password"
                placeholder="Confirm Password"
                className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-purple-500 transition-colors placeholder-gray-400"
                {...register('confirmPassword', {
                  required: 'Required',
                  validate: v => v === password || 'No match'
                })}
              />
              {errors.confirmPassword && <p className="text-red-500 text-[10px] absolute">{errors.confirmPassword.message}</p>}
            </div>

            <div className="relative pt-2">
              <select
                className="w-full border-b border-gray-300 py-2 bg-transparent focus:outline-none focus:border-purple-500 transition-colors text-gray-500 appearance-none"
                {...register('role', { required: 'Select Role is required' })}
              >
                <option value="">Select Role</option>
                <option value="mentor">Mentor</option>
                <option value="researcher">Researcher</option>
              </select>
              <div className="absolute right-0 top-5 pointer-events-none text-gray-400">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-[#7E57C2] hover:bg-[#6A49AD] text-white font-medium py-3 rounded-md shadow-lg transition-all mt-4"
            >
              Submit
            </button>
          </form>

          <div className="mt-8 text-center text-sm text-gray-500">
            Already have an account?{' '}
            <Link to="/login" className="text-[#7E57C2] font-semibold hover:underline">
              Login
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;