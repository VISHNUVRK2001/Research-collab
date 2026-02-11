import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate, Link } from 'react-router-dom';
import useAuth from '../hooks/useAuth';

const Signup = () => {
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  // States for toggling password visibility
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const { register, handleSubmit, watch, formState: { errors } } = useForm();
  const { signup, error: authError } = useAuth();
  const navigate = useNavigate();

  const password = watch('password');

  const onSubmit = async (data) => {
    const success = await signup(data.username, data.email, data.mobile, data.password, data.role);
    if (success) {
      setShowSuccessModal(true);
    }
  };

  const handleModalClose = () => {
    setShowSuccessModal(false);
    navigate('/login');
  };

  // Eye Icon Component for reuse
  const EyeIcon = ({ visible, toggle }) => (
    <button
      type="button"
      onClick={toggle}
      className="absolute right-2 top-2 text-gray-400 hover:text-purple-500 focus:outline-none"
    >
      {visible ? (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88" />
        </svg>
      ) : (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      )}
    </button>
  );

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
              <p className="text-gray-600 mb-6">User Registration is Successful! You can now log in to your account.</p>
              <button onClick={handleModalClose} className="w-full bg-[#7E57C2] hover:bg-[#6A49AD] text-white font-bold py-3 rounded-lg shadow-md transition-colors">Okay</button>
            </div>
          </div>
        </div>
      )}

      <div className="flex flex-col md:flex-row w-full max-w-4xl bg-white rounded-2xl shadow-2xl overflow-hidden min-h-[600px]">
        <div className="w-full md:w-1/2 bg-gradient-to-br from-[#4ECDC4] via-[#5562AD] to-[#7B61FF] p-12 flex flex-col justify-center text-white">
          <h1 className="text-4xl font-bold mb-6">ResearchCollab</h1>
          <p className="text-lg leading-relaxed opacity-90">Collaborate on meaningful research — join as a mentor or researcher and contribute to innovation.</p>
        </div>

        <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
          <h2 className="text-3xl font-semibold text-gray-800 text-center mb-8">Signup</h2>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6" noValidate={true}>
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
                {...register('email', { 
                  required: 'Email is required',
                  pattern: {
                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                    message: "Invalid email address"
                  }
                })} />
              {errors.email && <p className="text-red-500 text-[10px] absolute">{errors.email.message}</p>}
            </div>

            <div className="relative">
              <input
                type="text"
                placeholder="Mobile Number"
                className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-purple-500 transition-colors placeholder-gray-400"
                {...register('mobile', { 
                  required: 'Mobile Number is required',
                  pattern: {
                    value: /^[0-9]{10}$/,
                    message: "Mobile number must be exactly 10 digits"
                  }
                })}
              />
              {errors.mobile && <p className="text-red-500 text-[10px] absolute">{errors.mobile.message}</p>}
            </div>

            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-purple-500 transition-colors placeholder-gray-400 pr-10"
                {...register('password', { 
                  required: 'Password is required',
                  minLength: {
                    value: 6,
                    message: "Minimum 6 digits required"
                  }
                })}
              />
              <EyeIcon visible={showPassword} toggle={() => setShowPassword(!showPassword)} />
              {errors.password && <p className="text-red-500 text-[10px] absolute">{errors.password.message}</p>}
            </div>

            <div className="relative">
              <input
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Confirm Password"
                className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-purple-500 transition-colors placeholder-gray-400 pr-10"
                {...register('confirmPassword', {
                  required: 'Required',
                  validate: v => v === password || 'No match'
                })}
              />
              <EyeIcon visible={showConfirmPassword} toggle={() => setShowConfirmPassword(!showConfirmPassword)} />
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