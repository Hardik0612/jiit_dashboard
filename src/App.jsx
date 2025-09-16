import React, { useState } from 'react';
import LoginPage from './components/LoginPage';
import TeacherDashboard from './components/TeacherDashboard';
import HODDashboard from './components/HODDashboard';
import DeanDashboard from './components/DeanDashboard';

const App = () => {
  const [currentUser, setCurrentUser] = useState(null);

  const handleLogin = (userData) => {
    setCurrentUser(userData);
  };

  const handleLogout = () => {
    setCurrentUser(null);
  };

  if (!currentUser) {
    return <LoginPage onLogin={handleLogin} />;
  }

  switch (currentUser.role) {
    case 'Teacher':
      return <TeacherDashboard user={currentUser} onLogout={handleLogout} />;
    case 'HOD':
      return <HODDashboard user={currentUser} onLogout={handleLogout} />;
    case 'Dean':
      return <DeanDashboard user={currentUser} onLogout={handleLogout} />;
    default:
      return <LoginPage onLogin={handleLogin} />;
  }
};

export default App;
