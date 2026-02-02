import './App.css'  
import { useState } from 'react';
import RegisterPage from './components/RegisterPage';
import LoginPage from './components/LoginPage'; 

export type Task ={
  id: string;
  title: string;
  description: string; 
  category: 'Work' | 'School' | 'Personal';
  priority: 'Low' | 'Medium' | 'High'; 
  dueDate: string;
  completed: boolean; 
  createdAt: string;
}

export type User = { 
  id: string;
  name: string;
  email: string;
};

function App() {
  const [currentPage, setCurrentPage] = useState<'register' | 'login' | 'dashboard' | 'tasks' | 'settings'>('register');
  const [darkMode, setDarkMode] = useState(false);
  const [user, setUser] = useState(null);

  const handleRegister = (name: string, email: string, password: string, confirmPassword: string) => {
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
