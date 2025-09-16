import { useState } from 'react';
import { LogOut, User, BookOpen, FileText, Award, Users, Building, Send } from 'lucide-react';
import {PersonalInformation} from '../appraisal-sections/PersonalInformation';
import OrientationFDP from '../appraisal-sections/OrientationFDP';
import {TeachingActivities} from '../appraisal-sections/TeachingActivities';
import {ResearchPublications} from '../appraisal-sections/ResearchPublications';
import logo from '../assets/jiit_logo.webp'; 

const sidebarItems = [
  { id: 'profile', label: 'Personal Information', icon: User },
  { id: 'academic', label: 'Academic Activities', icon: BookOpen },
  { id: 'teaching', label: 'Courses & Teaching', icon: FileText },
  { id: 'examination', label: 'Examinations & Evaluation', icon: Award },
  { id: 'research', label: 'Research & Publications', icon: FileText },
//   { id: 'books', label: 'Books & Chapters', icon: BookOpen },
//   { id: 'projects', label: 'Projects & Consultancy', icon: Building },
//   { id: 'guidance', label: 'Guidance (PhD/MTech/UG)', icon: Users },
//   { id: 'professional', label: 'Professional Bodies', icon: Award },
//   { id: 'other', label: 'Other Information', icon: FileText },
];

export default function TeacherDashboard({ user, onLogout }) {
  const [activeSection, setActiveSection] = useState('profile');
  const [formProgress, setFormProgress] = useState(25); // Mock progress

  const renderActiveSection = () => {
    switch (activeSection) {
      case 'profile':
        return <PersonalInformation />;
      case 'academic':
        return <OrientationFDP />;
      case 'teaching':
        return <TeachingActivities />;
      case 'research':
        return <ResearchPublications />;
      default:
        return (
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-lg font-semibold mb-2">Section Under Development</h2>
            <p className="text-gray-600">
              The {sidebarItems.find(item => item.id === activeSection)?.label} section will be available soon.
            </p>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Bar */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
<div className="w-14 h-14 rounded-full overflow-hidden flex items-center justify-center shadow-sm bg-white">
  <img src={logo} alt="JIIT Logo" className="w-full h-full object-contain p-1" />
</div>

            <div>
              <h1 className="text-blue-800">Faculty Appraisal System</h1>
              <p className="text-sm text-gray-600">Academic Year 2025-2026</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <div className="text-right">
              <p className="font-medium">{user?.name}</p>
              <p className="text-sm text-gray-600">{user?.designation} • {user?.department}</p>
            </div>
            <button
              onClick={onLogout}
              className="flex items-center border border-gray-300 px-3 py-2 rounded-md hover:bg-gray-50 transition"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </button>
          </div>
        </div>
      </div>

      <div className="flex">
        {/* Sidebar */}
        <div className="w-80 bg-white border-r border-gray-200 h-[calc(100vh-73px)] overflow-y-auto">
          <div className="p-6">
            {/* Progress Card */}
            <div className="bg-white border rounded-lg shadow p-4 mb-6">
              <h3 className="text-sm font-medium mb-3">Form Completion</h3>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-blue-600 h-2 rounded-full"
                  style={{ width: `${formProgress}%` }}
                ></div>
              </div>
              <p className="text-sm text-gray-600 mt-2">{formProgress}% completed</p>
              <button className="mt-3 w-full flex items-center justify-center bg-green-600 hover:bg-green-700 text-white px-3 py-2 rounded-md transition">
                <Send className="w-4 h-4 mr-2" />
                Submit to HOD
              </button>
            </div>

            {/* Navigation */}
            <nav className="space-y-1">
              {sidebarItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveSection(item.id)}
                    className={`w-full flex items-center px-3 py-2 text-sm rounded-lg transition-colors ${
                      isActive
                        ? 'bg-blue-50 text-blue-700 border border-blue-200'
                        : 'text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    <Icon className="w-4 h-4 mr-3" />
                    {item.label}
                    {isActive && (
                      <span className="ml-auto text-xs bg-gray-200 text-gray-700 px-2 py-0.5 rounded">
                        Active
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-6 overflow-y-auto h-[calc(100vh-73px)]">
          {renderActiveSection()}
        </div>
      </div>
    </div>
  );
}
