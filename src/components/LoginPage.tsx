import { useState } from 'react';
import { Mail, Lock, CheckCircle2 } from 'lucide-react';

type LoginPageProps = {
  onLogin: (email: string, password: string) => void;
  onSwitchToRegister: () => void;
  darkMode: boolean;
};

function LoginPage({ onLogin, onSwitchToRegister, darkMode }: LoginPageProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin(email, password);
  };

  return (
<div className={`min-h-screen w-screen flex items-center justify-center p-4 ${darkMode ? 'bg-slate-900' : 'bg-gray-100'}`}>
      <div 
        className={`w-full max-w-md ${darkMode ? 'bg-slate-800' : 'bg-gray-100'} rounded-3xl shadow-2xl p-8 animate-fadeIn`}
        style={{ animationDuration: '0.5s' }}
      >
        {/* Logo */}
        <div className="flex justify-center mb-6">
          <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center">
            <CheckCircle2 className="w-10 h-10 text-white" />
          </div>
        </div>  

        {/* Title */}
        <h1 className={`text-3xl font-bold mb-8 text-center ${darkMode ? 'text-gray-100' : 'text-gray-900'}`}>Welcome Back</h1>
        <p className={`text-3xl font-bold mb-8 text-center ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Login to continue</p>

        {/* Login Form */} 
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className={`block mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Email</label>
            <div className="relative">
              <Mail className={`absolute left-3 top-1/2 transform -translate-y-1/2 ${darkMode ? 'text-gray-400' : 'text-gray-400'}`} />
              <input 
                type="email" 
                value={email} 
                onChange={(e) => setEmail(e.target.value)} 
                required 
                className={`w-full pl-10 pr-4 py-2 rounded-lg border ${darkMode ? 'bg-slate-700 border-slate-600 text-white placeholder-gray-400' : 'bg-white border-gray-300 text-gray-800 placeholder-gray-500'}`} 
                placeholder="Enter your email" 
              />
            </div>
          </div> 
          <div>
            <label className={`block mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Password</label>
            <div className="relative">
              <Lock className={`absolute left-3 top-1/2 transform -translate-y-1/2 ${darkMode ? 'text-gray-400' : 'text-gray-400'}`} />
              <input 
                type="password" 
                value={password} 
                onChange={(e) => setPassword(e.target.value)} 
                required 
                className={`w-full pl-10 pr-4 py-2 rounded-lg border ${darkMode ? 'bg-slate-700 border-slate-600 text-white placeholder-gray-400' : 'bg-white border-gray-300 text-gray-800 placeholder-gray-500'}`} 
                placeholder="Enter your password" 
              />
            </div>
          </div> 

          { /* Remember Me Checkbox */}
          <div className="flex items-center justify-between">
            <label className={`flex items-center ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
              <input 
                type="checkbox" 
                checked={rememberMe} 
                onChange={(e) => setRememberMe(e.target.checked)} 
                className={` cursor-pointer mr-2 ${darkMode ? 'bg-slate-700 border-slate-600 text-blue-500' : 'bg-white border-gray-300 text-blue-500'}`}
              />
              Remember me
            </label>
            <a href="#" className={`text-sm ${darkMode ? 'text-blue-400 hover:text-blue-300' : 'text-blue-600 hover:text-blue-500'}`}>Forgot password?</a>
          </div>

          <button 
            type="submit" 
            className="w-full cursor-pointer bg-blue-500 hover:bg-blue-600 text-white py-3 rounded-xl transition-colors duration-200"
          >
            Login
          </button>
        </form>  

        { /* Register Link */ } 
        <p className={`text-center mt-6 ${darkMode ? 'text-slate-400' : 'text-gray-600'}`}> 
          Don't have an account? {""}
          <a 
          onClick={onSwitchToRegister}
          className="text-blue-500 hover:text-blue-600 transition-colors cursor-pointer"
          >
            Register
          </a>
        </p>
      </div> 
    </div> 
  )
}

export default LoginPage 