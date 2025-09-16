import React, { useState } from 'react';
import logo from '../assets/jiit_logo.webp'; // ✅ import your logo

const LoginPage = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !password || !role) return;

    // Mock user data based on role
    const mockUsers = {
      Teacher: {
        name: 'Dr. Rajesh Kumar',
        email: email,
        role: 'Teacher',
        department: 'Computer Science Engineering',
        designation: 'Assistant Professor',
      },
      HOD: {
        name: 'Dr. Priya Sharma',
        email: email,
        role: 'HOD',
        department: 'Computer Science Engineering',
        designation: 'Head of Department',
      },
      Dean: {
        name: 'Prof. Sunil Gupta',
        email: email,
        role: 'Dean',
        department: 'Academic Affairs',
        designation: 'Dean',
      },
    };

    onLogin(mockUsers[role]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* College Logo and Header */}
        <div className="text-center mb-8">
          {/* ✅ Replace circle text with logo */}
          <div className="w-28 h-28 rounded-full overflow-hidden mx-auto mb-4 shadow-md bg-white">
  <img src={logo} alt="JIIT Logo" className="w-full h-full object-contain p-2" />
</div>


          <h1 className="text-blue-800 mb-2">Jaypee Institute of Information Technology</h1>
          <h2 className="text-blue-600">Faculty Appraisal System</h2>
        </div>

        {/* Login Card */}
        <div className="bg-white rounded-xl shadow-lg border-0 p-6">
          <div className="text-center pb-4">
            <h2 className="text-xl font-semibold text-blue-800">Login</h2>
            <p className="text-gray-600">Sign in to access your appraisal portal</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                Email / Username
              </label>
              <input
                id="email"
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-3 py-2 rounded-md bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                Password
              </label>
              <input
                id="password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full px-3 py-2 rounded-md bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="role" className="block text-sm font-medium text-gray-700">
                Role
              </label>
              <select
                id="role"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full px-3 py-2 rounded-md bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              >
                <option value="" disabled>Select your role</option>
                <option value="Teacher">Teacher</option>
                <option value="HOD">HOD</option>
                <option value="Dean">Dean</option>
              </select>
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-md transition-colors"
              disabled={!email || !password || !role}
            >
              Login
            </button>
          </form>

          <div className="mt-4 text-center">
            <button type="button" className="text-blue-600 text-sm hover:underline">
              Forgot Password?
            </button>
          </div>
        </div>

        {/* Demo Instructions */}
        <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
          <p className="text-sm text-blue-700">
            <strong>Demo:</strong> Enter any email and password, then select a role to explore the system.
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
