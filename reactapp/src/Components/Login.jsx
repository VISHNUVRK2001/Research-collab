import { useForm } from 'react-hook-form';
import { Link } from 'react-router-dom';
import useAuth from '../hooks/useAuth';

const Login = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const { login, error: authError } = useAuth();

  const onSubmit = async (data) => {
    await login(data.email, data.password);
  };

  return (
    <div className="min-h-screen bg-[#f4f7fe] flex items-center justify-center p-4">
    
      <div className="flex flex-col md:flex-row w-full max-w-5xl bg-white rounded-2xl shadow-2xl overflow-hidden min-h-[550px]">
        
        
        <div className="w-full md:w-1/2 bg-gradient-to-br from-[#4fd1c5] via-[#5a67d8] to-[#9f7aea] p-12 flex flex-col justify-center text-white">
          <h1 className="text-4xl font-bold mb-6 tracking-tight">ResearchCollab</h1>
          <p className="text-lg leading-relaxed opacity-90 max-w-sm">
            Collaborate on impactful research — connect with mentors ready to guide your academic journey.
          </p>
        </div>

       
        <div className="w-full md:w-1/2 bg-white flex items-center justify-center p-6 md:p-12">
      
          <div className="w-full max-w-md bg-white rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-8 md:p-10 border border-gray-50">
            <h2 className="text-3xl font-semibold text-gray-800 text-center mb-10">Login</h2>
            
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          
              <div>
                <input
                  type="email"
                  placeholder="Email"
                  className={`w-full px-4 py-3 rounded-lg border ${errors.email ? 'border-red-500' : 'border-gray-300'} focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all placeholder-gray-400`}
                  {...register('email', { 
                    required: 'Email is required', 
                    pattern: { value: /\S+@\S+\.\S+/, message: 'Invalid email' } 
                  })}
                />
                {errors.email && <p className="text-red-500 text-xs mt-1 ml-1">{errors.email.message}</p>}
              </div>

            
              <div>
                <input
                  type="password"
                  placeholder="Password"
                  className={`w-full px-4 py-3 rounded-lg border ${errors.password ? 'border-red-500' : 'border-gray-300'} focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all placeholder-gray-400`}
                  {...register('password', { 
                    required: 'Password is required', 
                    minLength: { value: 6, message: 'Min 6 characters' } 
                  })}
                />
                {errors.password && <p className="text-red-500 text-xs mt-1 ml-1">{errors.password.message}</p>}
              </div>

            
              {authError && (
                <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-2 rounded text-sm text-center">
                  {authError}
                </div>
              )}

        
              <button
                type="submit"
                className="w-full bg-[#005696] hover:bg-[#004a82] text-white font-semibold py-3 rounded-lg shadow-md transition-all active:scale-[0.98] mt-2"
              >
                Login
              </button>
            </form>

       
            <div className="mt-8 text-center">
              <p className="text-sm text-gray-500">
                New here?{' '}
                <Link to="/signup" className="text-[#6366f1] font-medium hover:underline">
                  Create your account
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;