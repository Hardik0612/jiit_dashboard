import { useState } from 'react';
import { LogOut, Eye, Download, BarChart3, Users, FileText, TrendingUp } from 'lucide-react';
import logo from '../assets/jiit_logo.webp'; 


export default function DeanDashboard({ user, onLogout }) {
  const [reports, setReports] = useState([
    {
      id: '1',
      teacherName: 'Prof. Vikram Singh',
      department: 'Computer Science Engineering',
      designation: 'Professor',
      hodName: 'Dr. Priya Sharma',
      submissionDate: '2024-03-13',
      hodRemarks: 'Outstanding performance in all areas. Strong candidate for excellence award.',
      deanRemarks: '',
      overallScore: 92,
      recommendation: ''
    },
    {
      id: '2',
      teacherName: 'Dr. Anita Sharma',
      department: 'Computer Science Engineering',
      designation: 'Associate Professor',
      submissionDate: '2024-03-14',
      hodName: 'Dr. Priya Sharma',
      hodRemarks: 'Excellent research output. Recommended for promotion consideration.',
      deanRemarks: 'Agrees with HOD assessment. Excellent research contributions.',
      overallScore: 88,
      recommendation: 'Excellent'
    },
    {
      id: '3',
      teacherName: 'Dr. Suresh Patel',
      department: 'Electronics Engineering',
      designation: 'Assistant Professor',
      submissionDate: '2024-03-12',
      hodName: 'Prof. Ramesh Kumar',
      hodRemarks: 'Good teaching performance. Needs to focus more on research publications.',
      deanRemarks: '',
      overallScore: 75,
      recommendation: ''
    }
  ]);

  const [selectedReport, setSelectedReport] = useState(null);
  const [deanRemarks, setDeanRemarks] = useState('');
  const [recommendation, setRecommendation] = useState('');

  const handleReview = (report) => {
    setSelectedReport(report);
    setDeanRemarks(report.deanRemarks);
    setRecommendation(report.recommendation);
  };

  const submitReview = () => {
    if (selectedReport) {
      setReports(reports.map(report => 
        report.id === selectedReport.id 
          ? { ...report, deanRemarks, recommendation }
          : report
      ));
      setSelectedReport(null);
      setDeanRemarks('');
      setRecommendation('');
    }
  };

  const getRecommendationBadge = (recommendation) => {
    if (!recommendation) return <span className="px-2 py-1 text-xs bg-gray-300 rounded">Pending</span>;
    
    const badgeConfig = {
      'Excellent': 'bg-green-500',
      'Good': 'bg-blue-500',
      'Satisfactory': 'bg-yellow-500',
      'Needs Improvement': 'bg-red-500'
    };

    return (
      <span className={`px-2 py-1 text-xs rounded text-white ${badgeConfig[recommendation]}`}>
        {recommendation}
      </span>
    );
  };

  const getScoreBadge = (score) => {
    if (score >= 90) return <span className="px-2 py-1 text-xs rounded bg-green-500 text-white">Excellent</span>;
    if (score >= 80) return <span className="px-2 py-1 text-xs rounded bg-blue-500 text-white">Good</span>;
    if (score >= 70) return <span className="px-2 py-1 text-xs rounded bg-yellow-500 text-white">Satisfactory</span>;
    return <span className="px-2 py-1 text-xs rounded bg-red-500 text-white">Needs Improvement</span>;
  };

  const excellentCount = reports.filter(r => r.recommendation === 'Excellent').length;
  const goodCount = reports.filter(r => r.recommendation === 'Good').length;
  const pendingCount = reports.filter(r => !r.recommendation).length;
  const avgScore = reports.reduce((sum, r) => sum + r.overallScore, 0) / reports.length;

  const exportReport = () => {
    alert('Consolidated report exported successfully!');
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
              <h1 className="text-blue-800">Dean Dashboard - Faculty Appraisal System</h1>
              <p className="text-sm text-gray-600">Academic Year 2025-2026 • Consolidated Reports</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <button onClick={exportReport} className="flex items-center px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700">
              <Download className="w-4 h-4 mr-2" />
              Export Report
            </button>
            <div className="text-right">
              <p className="font-medium">{user.name}</p>
              <p className="text-sm text-gray-600">{user.designation}</p>
            </div>
            <button onClick={onLogout} className="flex items-center px-4 py-2 border rounded ml-4">
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </button>
          </div>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
          <div className="bg-white shadow rounded p-4">
            <p className="text-sm text-gray-600 flex items-center">
              <Users className="w-4 h-4 mr-2" /> Total Faculty
            </p>
            <p className="text-3xl font-bold text-blue-600">{reports.length}</p>
          </div>

          <div className="bg-white shadow rounded p-4">
            <p className="text-sm text-gray-600 flex items-center">
              <TrendingUp className="w-4 h-4 mr-2" /> Average Score
            </p>
            <p className="text-3xl font-bold text-purple-600">{avgScore.toFixed(1)}</p>
          </div>

          <div className="bg-white shadow rounded p-4">
            <p className="text-sm text-gray-600">Excellent</p>
            <p className="text-3xl font-bold text-green-600">{excellentCount}</p>
          </div>

          <div className="bg-white shadow rounded p-4">
            <p className="text-sm text-gray-600">Good</p>
            <p className="text-3xl font-bold text-blue-600">{goodCount}</p>
          </div>

          <div className="bg-white shadow rounded p-4">
            <p className="text-sm text-gray-600">Pending Review</p>
            <p className="text-3xl font-bold text-yellow-600">{pendingCount}</p>
          </div>
        </div>

        {/* Consolidated Reports Table */}
        <div className="bg-white shadow rounded p-6">
          <h2 className="flex items-center text-lg font-bold mb-2">
            <BarChart3 className="w-5 h-5 mr-2" /> Consolidated Faculty Appraisal Reports
          </h2>
          <p className="text-sm text-gray-600 mb-4">
            Review and provide final assessment for faculty appraisal reports
          </p>

          <table className="w-full border border-gray-200 text-sm">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-2 border">Faculty Name</th>
                <th className="p-2 border">Department</th>
                <th className="p-2 border">Designation</th>
                <th className="p-2 border">HOD</th>
                <th className="p-2 border">Overall Score</th>
                <th className="p-2 border">Recommendation</th>
                <th className="p-2 border">Actions</th>
              </tr>
            </thead>
            <tbody>
              {reports.map((report) => (
                <tr key={report.id} className="text-center">
                  <td className="p-2 border font-medium">{report.teacherName}</td>
                  <td className="p-2 border">{report.department}</td>
                  <td className="p-2 border">{report.designation}</td>
                  <td className="p-2 border">{report.hodName}</td>
                  <td className="p-2 border flex items-center justify-center space-x-2">
                    <span className="font-bold">{report.overallScore}</span>
                    {getScoreBadge(report.overallScore)}
                  </td>
                  <td className="p-2 border">{getRecommendationBadge(report.recommendation)}</td>
                  <td className="p-2 border">
                    <div className="flex justify-center space-x-2">
                      <button className="px-2 py-1 border rounded text-sm flex items-center">
                        <Eye className="w-4 h-4 mr-1" /> View
                      </button>

                      <button 
                        className="px-2 py-1 bg-blue-600 text-white rounded text-sm flex items-center"
                        onClick={() => handleReview(report)}
                      >
                        <FileText className="w-4 h-4 mr-1" /> Review
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Dean Review Modal */}
        {selectedReport && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
            <div className="bg-white rounded p-6 w-full max-w-lg">
              <h3 className="text-lg font-bold mb-2">Dean's Assessment</h3>
              <p className="text-sm text-gray-600 mb-4">
                Provide final assessment for {selectedReport.teacherName}
              </p>

              <div className="mb-4 p-3 bg-gray-100 rounded">
                <h4 className="font-medium">HOD Remarks:</h4>
                <p className="text-sm text-gray-700">{selectedReport.hodRemarks}</p>
              </div>

              <div className="mb-4">
                <label className="text-sm font-medium">Dean's Remarks:</label>
                <textarea
                  value={deanRemarks}
                  onChange={(e) => setDeanRemarks(e.target.value)}
                  className="w-full border rounded p-2 mt-1"
                  placeholder="Enter your assessment..."
                />
              </div>

              <div className="mb-4">
                <label className="text-sm font-medium">Final Recommendation:</label>
                <select
                  value={recommendation}
                  onChange={(e) => setRecommendation(e.target.value)}
                  className="w-full border rounded p-2 mt-1"
                >
                  <option value="">Select recommendation</option>
                  <option value="Excellent">Excellent</option>
                  <option value="Good">Good</option>
                  <option value="Satisfactory">Satisfactory</option>
                  <option value="Needs Improvement">Needs Improvement</option>
                </select>
              </div>

              <div className="flex justify-end space-x-2">
                <button onClick={() => setSelectedReport(null)} className="px-4 py-2 border rounded">
                  Cancel
                </button>
                <button onClick={submitReview} className="px-4 py-2 bg-green-600 text-white rounded">
                  Submit Assessment
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
