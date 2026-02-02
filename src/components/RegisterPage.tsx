import { useState } from "react"; 
import { User, Mail, Lock, CheckCircle2 } from "lucide-react";
import LoginPage from "./LoginPage"; 

type RegisterPageProps = {
    onRegister: (name: string, email: string, password: string, confirmPassword: string) => void; 
    onSwitchToLogin: () => void; 
    darkMode: boolean; 
};

function RegisterPage({ onRegister, onSwitchToLogin, darkMode }: RegisterPageProps) {  
    const [name, setName] = useState(''); 
    const [email, setEmail] = useState(''); 
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');  

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();  
        if (password !== confirmPassword) {
            alert("Password do not match!") 
            return; 
        }
        onRegister(name, email, password, confirmPassword); 
    }; 

    return (
        <div className={`min-h-screen w-screen flex items-center justify-center p-4 ${darkMode ? 'bg-slate-900' : 'bg-gray-100'}`}>
            <div className={`w-full max-w-md ${darkMode ? 'bg-slate-800' : 'bg-gray-100'} rounded-3xl shadow-2xl p-8 animate-fadeIn`} 
            style={{ animationDuration: '0.5s' }}>
                {/* Logo */}
                <div className="flex justify-center mb-6">
                    <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center">
                        <CheckCircle2 className="w-10 h-10 text-white" />
                    </div>
                </div>  

                {/* Title */}
                <h1 className={`text-3xl font-bold mb-8 text-center ${darkMode ? 'text-gray-100' : 'text-gray-900'}`}>Create Account</h1>
                <p className={`text-3xl font-bold mb-8 text-center ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Sign up to get started</p> 

                {/* Registration Form */}
                <form onSubmit={handleSubmit} className="space-y-5"> 
                    <div>
                        <label className={`block mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Full Name</label>
                        <div className="relative">
                            <User className={`absolute left-3 top-1/2 transform -translate-y-1/2 ${darkMode ? 'text-gray-400' : 'text-gray-400'}`} />
                            <input 
                                type="text" 
                                value={name} 
                                onChange={(e) => setName(e.target.value)} 
                                required 
                                className={`w-full pl-10 pr-4 py-2 rounded-lg border ${darkMode ? 'bg-slate-700 border-slate-600 text-white placeholder-gray-400' : 'bg-white border-gray-300 text-gray-800 placeholder-gray-500'}`} 
                                placeholder="Enter your full name" 
                            />
                        </div>
                    </div>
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
                    <div>
                        <label className={`block mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Confirm Password</label>
                        <div className="relative">
                            <Lock className={`absolute left-3 top-1/2 transform -translate-y-1/2 ${darkMode ? 'text-gray-400' : 'text-gray-400'}`} />
                            <input 
                                type="password" 
                                value={confirmPassword} 
                                onChange={(e) => setConfirmPassword(e.target.value)} 
                                required 
                                className={`w-full pl-10 pr-4 py-2 rounded-lg border ${darkMode ? 'bg-slate-700 border-slate-600 text-white placeholder-gray-400' : 'bg-white border-gray-300 text-gray-800 placeholder-gray-500'}`} 
                                placeholder="Confirm your password" 
                            />
                        </div>
                    </div> 

                    <button 
                        type="submit" 
                        className={`w-full py-2 rounded-lg text-white font-semibold ${darkMode ? 'bg-blue-600 hover:bg-blue-700' : 'bg-blue-500 hover:bg-blue-600'} transition-colors`}
                    >
                        Register
                    </button>
                </form> 

                {/* Login Link */} 
                <p className={`text-center mt-6 ${darkMode ? 'text-slate-400' : 'text-gray-600'}`}> 
                    Already have an account? {""}
                    <a 
                    onClick={onSwitchToLogin}
                    className="text-blue-500 hover:text-blue-600 transition-colors cursor-pointer"
                    >
                        Login
                    </a>
                </p>
            </div>
        </div>
    ) 

}; 

export default RegisterPage;