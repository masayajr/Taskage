import './App.css'  
import { useState } from 'react';
import RegisterPage from './components/RegisterPage';
import LoginPage from './components/LoginPage'; 
function App() {
  const [currentPage, setCurrentPage] = useState<'login' | 'register'>('login');
  const [darkMode, setDarkMode] = useState(false);
  const [user, setUser] = useState(null);

  const handleRegister = (email: string, password: string, confirmPassword: string) => {
    // Handle registration logic
  };

  const handleLogin = (email: string, password: string) => {
    // Handle login logic
  };

        if (!user) {
    if (currentPage === 'register') {
      return (
        <RegisterPage
          onRegister={handleRegister}
          onSwitchToLogin={() => setCurrentPage('login')}
          darkMode={darkMode}
        />
      );
    }
    return (
      <LoginPage
        onLogin={handleLogin}
        onSwitchToRegister={() => setCurrentPage('register')}
        darkMode={darkMode}
      />
    );
  }
  
}

export default App
