import { useState } from 'react';
import { LogOut, Eye, CheckCircle, Clock, Send, MessageSquare } from 'lucide-react';
import logo from '../assets/jiit_logo.webp'; 

export default function HODDashboard({ user, onLogout }) {
  const [submittedForms, setSubmittedForms] = useState([
    {
      id: '1',
      teacherName: 'Dr. Rajesh Kumar',
      designation: 'Assistant Professor',
      submissionDate: '2024-03-15',
      status: 'Pending Review',
      completionPercentage: 95,
      hodRemarks: ''
    },
    {
      id: '2',
      teacherName: 'Dr. Anita Sharma',
      designation: 'Associate Professor',
      submissionDate: '2024-03-14',
      status: 'Reviewed',
      completionPercentage: 100,
      hodRemarks: 'Excellent research output. Recommended for promotion consideration.'
    },
    {
      id: '3',
      teacherName: 'Prof. Vikram Singh',
      designation: 'Professor',
      submissionDate: '2024-03-13',
      status: 'Forwarded to Dean',
      completionPercentage: 100,
      hodRemarks: 'Outstanding performance in all areas. Strong candidate for excellence award.'
    }
  ]);

  const [selectedForm, setSelectedForm] = useState(null);
  const [reviewRemarks, setReviewRemarks] = useState('');
  const [showDialog, setShowDialog] = useState(false);

  const updateFormStatus = (formId, newStatus, remarks) => {
    setSubmittedForms(forms =>
      forms.map(form =>
        form.id === formId
          ? { ...form, status: newStatus, hodRemarks: remarks || form.hodRemarks }
          : form
      )
    );
  };

  const handleReview = (form) => {
    setSelectedForm(form);
    setReviewRemarks(form.hodRemarks);
    setShowDialog(true);
  };

  const submitReview = () => {
    if (selectedForm) {
      updateFormStatus(selectedForm.id, 'Reviewed', reviewRemarks);
      setSelectedForm(null);
      setReviewRemarks('');
      setShowDialog(false);
    }
  };

  const forwardToDean = (formId) => {
    updateFormStatus(formId, 'Forwarded to Dean');
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      'Pending Review': { color: 'bg-yellow-500', icon: Clock },
      'Under Review': { color: 'bg-blue-500', icon: Eye },
      'Reviewed': { color: 'bg-green-500', icon: CheckCircle },
      'Forwarded to Dean': { color: 'bg-purple-500', icon: Send }
    };

    const config = statusConfig[status];
    const Icon = config.icon;

    return (
      <span className={`${config.color} text-white px-2 py-1 rounded flex items-center text-sm`}>
        <Icon className="w-3 h-3 mr-1" />
        {status}
      </span>
    );
  };

  const pendingCount = submittedForms.filter(form => form.status === 'Pending Review').length;
  const reviewedCount = submittedForms.filter(form => form.status === 'Reviewed').length;
  const forwardedCount = submittedForms.filter(form => form.status === 'Forwarded to Dean').length;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Bar */}
      <div className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-4">
        <div className="w-14 h-14 rounded-full overflow-hidden flex items-center justify-center shadow-sm bg-white">
             <img src={logo} alt="JIIT Logo" className="w-full h-full object-contain p-1" />
        </div>
          <div>
            <h1 className="text-blue-800">HOD Dashboard - Faculty Appraisal System</h1>
            <p className="text-sm text-gray-600">Academic Year 2025-2026</p>
          </div>
        </div>
        <div className="flex items-center space-x-4">
          <div className="text-right">
            <p className="font-medium">{user.name}</p>
            <p className="text-sm text-gray-600">{user.designation} • {user.department}</p>
          </div>
          <button
            onClick={onLogout}
            className="border px-3 py-1 rounded flex items-center text-sm hover:bg-gray-100"
          >
            <LogOut className="w-4 h-4 mr-2" />
            Logout
          </button>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white p-4 rounded shadow">
            <p className="text-sm text-gray-600">Total Submissions</p>
            <p className="text-3xl font-bold text-blue-600">{submittedForms.length}</p>
          </div>

          <div className="bg-white p-4 rounded shadow">
            <p className="text-sm text-gray-600">Pending Review</p>
            <p className="text-3xl font-bold text-yellow-600">{pendingCount}</p>
          </div>

          <div className="bg-white p-4 rounded shadow">
            <p className="text-sm text-gray-600">Reviewed</p>
            <p className="text-3xl font-bold text-green-600">{reviewedCount}</p>
          </div>

          <div className="bg-white p-4 rounded shadow">
            <p className="text-sm text-gray-600">Forwarded to Dean</p>
            <p className="text-3xl font-bold text-purple-600">{forwardedCount}</p>
          </div>
        </div>

        {/* Submitted Forms Table */}
        <div className="bg-white rounded shadow p-4">
          <h2 className="font-semibold text-lg mb-2">Faculty Appraisal Submissions</h2>
          <p className="text-sm text-gray-600 mb-4">
            Review and manage faculty appraisal forms submitted by your department faculty
          </p>

          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b">
                <th className="text-left p-2">Faculty Name</th>
                <th className="text-left p-2">Designation</th>
                <th className="text-left p-2">Submission Date</th>
                <th className="text-left p-2">Completion</th>
                <th className="text-left p-2">Status</th>
                <th className="text-left p-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {submittedForms.map((form) => (
                <tr key={form.id} className="border-b">
                  <td className="p-2">{form.teacherName}</td>
                  <td className="p-2">{form.designation}</td>
                  <td className="p-2">{new Date(form.submissionDate).toLocaleDateString()}</td>
                  <td className="p-2">
                    <div className="flex items-center space-x-2">
                      <div className="w-16 bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-blue-600 h-2 rounded-full"
                          style={{ width: `${form.completionPercentage}%` }}
                        />
                      </div>
                      <span className="text-sm text-gray-600">{form.completionPercentage}%</span>
                    </div>
                  </td>
                  <td className="p-2">{getStatusBadge(form.status)}</td>
                  <td className="p-2 flex space-x-2">
                    <button className="border px-2 py-1 rounded flex items-center text-sm">
                      <Eye className="w-4 h-4 mr-1" /> View
                    </button>

                    {form.status === 'Pending Review' && (
                      <button
                        onClick={() => handleReview(form)}
                        className="bg-blue-600 text-white px-2 py-1 rounded flex items-center text-sm"
                      >
                        <MessageSquare className="w-4 h-4 mr-1" /> Review
                      </button>
                    )}

                    {form.status === 'Reviewed' && (
                      <button
                        onClick={() => forwardToDean(form.id)}
                        className="bg-purple-600 text-white px-2 py-1 rounded flex items-center text-sm"
                      >
                        <Send className="w-4 h-4 mr-1" /> Forward
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Simple Review Dialog */}
      {showDialog && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40">
          <div className="bg-white p-6 rounded shadow max-w-md w-full">
            <h3 className="font-semibold text-lg mb-2">Review Appraisal Form</h3>
            <p className="text-sm text-gray-600 mb-4">
              Add your remarks for {selectedForm?.teacherName}'s appraisal
            </p>
            <textarea
              value={reviewRemarks}
              onChange={(e) => setReviewRemarks(e.target.value)}
              placeholder="Enter your review remarks..."
              className="w-full border p-2 rounded min-h-[100px]"
            />
            <div className="flex justify-end space-x-2 mt-4">
              <button
                onClick={() => setShowDialog(false)}
                className="border px-3 py-1 rounded"
              >
                Cancel
              </button>
              <button
                onClick={submitReview}
                className="bg-green-600 text-white px-3 py-1 rounded"
              >
                Submit Review
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
