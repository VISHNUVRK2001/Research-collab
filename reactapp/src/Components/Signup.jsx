import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate, Link } from 'react-router-dom';
import useAuth from '../hooks/useAuth';

// UI Components
import Button from '../UIComponents/Button';
import InputField from '../UIComponents/InputField';
import SelectField from '../UIComponents/SelectField';

// Constants
import messages from '../constants/authMessages.json';
import EyeIcon from '../UIComponents/EyeIcon';
import SuccessModal from '../UIComponents/SuccessModal';

const Signup = () => {
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const { register, handleSubmit, watch, formState: { errors } } = useForm();
  const { signup } = useAuth();
  const navigate = useNavigate();

  const passwordValue = watch('password');
  const t = messages.signup; // Shortcut for the JSON object

  const onSubmit = async (data) => {
    const success = await signup(data.username, data.email, data.mobile, data.password, data.role);
    if (success) setShowSuccessModal(true);
  };

  const handleModalClose = () => {
    setShowSuccessModal(false);
    navigate('/login');
  };

  const passwordType = showPassword ? "text" : "password";
  const confirmPasswordType = showConfirmPassword ? "text" : "password";

  const passwordToggleIcon = (
    <EyeIcon visible={showPassword} toggle={() => setShowPassword(!showPassword)} />
  );

  const confirmPasswordToggleIcon = (
    <EyeIcon visible={showConfirmPassword} toggle={() => setShowConfirmPassword(!showConfirmPassword)} />
  );

  const successModal = showSuccessModal ? <SuccessModal onClick={handleModalClose} title={t.success.title} description={t.success.description} buttonText={t.success.buttonText}/> : null;

  return (
    <div className="relative min-h-screen bg-gray-50 flex items-center justify-center p-4">
      {successModal}

      <div className="flex flex-col md:flex-row w-full max-w-4xl bg-white rounded-2xl shadow-2xl overflow-hidden min-h-[600px]">
        <div className="w-full md:w-1/2 bg-gradient-to-br from-[#4ECDC4] via-[#5562AD] to-[#7B61FF] p-12 flex flex-col justify-center text-white">
          <h1 className="text-4xl font-bold mb-6">ResearchCollab</h1>
          <p className="text-lg leading-relaxed opacity-90">Collaborate on meaningful research — join as a mentor or researcher.</p>
        </div>
        <p>User Name is required</p>
        <p>Email is required</p>
        <p>Mobile Number is required</p>
        <p>Password is required</p>
        <p>Confirm Password is required</p>
        <p>Passwords do not match</p>
        <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
          <h2 className="text-3xl font-semibold text-gray-800 text-center mb-8">{t.labels.title}</h2>

          <form onSubmit={handleSubmit(onSubmit)} noValidate>
            <InputField
              label={t.labels.username}
              registration={register('username', { required: t.validation.usernameRequired })}
              error={errors.username}
            />

            <InputField
              label={t.labels.email}
              registration={register('email', { 
                required: t.validation.emailRequired,
                pattern: { value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i, message: t.validation.emailInvalid }
              })}
              error={errors.email}
            />

            <InputField
              label={t.labels.mobile}
              registration={register('mobile', { 
                required: t.validation.mobileRequired,
                pattern: { value: /^[0-9]{10}$/, message: t.validation.mobileInvalid }
              })}
              error={errors.mobile}
            />

            <InputField
              type={passwordType}
              label={t.labels.password}
              icon={passwordToggleIcon}
              placeholder='Password'
              registration={register('password', { 
                required: t.validation.passwordRequired,
                minLength: { value: 6, message: t.validation.passwordMin }
              })}
              error={errors.password}
            />

            <InputField
              type={confirmPasswordType}
              label={t.labels.confirmPassword}
              icon={confirmPasswordToggleIcon}
              placeholder='Confirm Password'
              registration={register('confirmPassword', {
                required: t.validation.confirmPasswordRequired,
                validate: v => v === passwordValue || t.validation.confirmPasswordMismatch
              })}
              error={errors.confirmPassword}
            />

            <SelectField
              label={t.labels.role}
              options={["mentor", "researcher"]}
              registration={register('role', { required: t.validation.roleRequired })}
              error={errors.role}
            />

            <Button type="submit" className="bg-[#7E57C2] hover:bg-[#6A49AD] mt-4">
              Submit
            </Button>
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