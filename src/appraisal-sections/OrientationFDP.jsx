import React, { useState } from 'react';
import { Plus, Trash2, Save } from 'lucide-react';

const OrientationFDP = () => {
  const [records, setRecords] = useState([
    {
      id: '1',
      title: 'Faculty Development Program on AI & ML',
      date: '2024-01-15',
      duration: '5 days',
      agency: 'IIT Delhi',
      type: 'Attended',
      apiScore: '15',
      hodRemarks: ''
    }
  ]);

  const addRecord = () => {
    const newRecord = {
      id: Date.now().toString(),
      title: '',
      date: '',
      duration: '',
      agency: '',
      type: '',
      apiScore: '',
      hodRemarks: ''
    };
    setRecords([...records, newRecord]);
  };

  const updateRecord = (id, field, value) => {
    setRecords(records.map((record) =>
      record.id === id ? { ...record, [field]: value } : record
    ));
  };

  const deleteRecord = (id) => {
    setRecords(records.filter((record) => record.id !== id));
  };

  const handleSave = () => {
    console.log('Saving orientation/FDP records:', records);
    alert('Records saved successfully!');
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-blue-800 mb-2">
          B Orientation / FDP / Seminars / Workshops Attended or Organized
        </h2>
        <p className="text-gray-600">
          Add details of professional development activities you have attended or organized during the academic year.
        </p>
      </div>

      {/* Card */}
      <div className="bg-white shadow rounded-lg p-6">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-lg font-semibold">Professional Development Activities</h3>
          <button
            onClick={addRecord}
            className="flex items-center bg-green-600 hover:bg-green-700 text-white px-3 py-2 rounded-md transition"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Record
          </button>
        </div>
        <p className="text-sm text-gray-600 mb-4">
          Record all orientation programs, FDPs, seminars, and workshops
        </p>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full border border-gray-200 text-sm">
            <thead className="bg-gray-100">
              <tr>
                <th className="border p-2 min-w-[200px]">Title</th>
                <th className="border p-2 min-w-[120px]">Date</th>
                <th className="border p-2 min-w-[100px]">Duration</th>
                <th className="border p-2 min-w-[150px]">Sponsoring Agency</th>
                <th className="border p-2 min-w-[120px]">Type</th>
                <th className="border p-2 min-w-[100px]">API Score</th>
                <th className="border p-2 min-w-[150px]">HOD Remarks</th>
                <th className="border p-2 w-[100px]">Actions</th>
              </tr>
            </thead>
            <tbody>
              {records.map((record) => (
                <tr key={record.id} className="odd:bg-white even:bg-gray-50">
                  <td className="border p-2">
                    <input
                      type="text"
                      value={record.title}
                      onChange={(e) => updateRecord(record.id, 'title', e.target.value)}
                      placeholder="Enter title"
                      className="w-full border rounded px-2 py-1"
                    />
                  </td>
                  <td className="border p-2">
                    <input
                      type="date"
                      value={record.date}
                      onChange={(e) => updateRecord(record.id, 'date', e.target.value)}
                      className="w-full border rounded px-2 py-1"
                    />
                  </td>
                  <td className="border p-2">
                    <input
                      type="text"
                      value={record.duration}
                      onChange={(e) => updateRecord(record.id, 'duration', e.target.value)}
                      placeholder="e.g., 5 days"
                      className="w-full border rounded px-2 py-1"
                    />
                  </td>
                  <td className="border p-2">
                    <input
                      type="text"
                      value={record.agency}
                      onChange={(e) => updateRecord(record.id, 'agency', e.target.value)}
                      placeholder="Organization name"
                      className="w-full border rounded px-2 py-1"
                    />
                  </td>
                  <td className="border p-2">
                    <select
                      value={record.type}
                      onChange={(e) => updateRecord(record.id, 'type', e.target.value)}
                      className="w-full border rounded px-2 py-1"
                    >
                      <option value="">Select type</option>
                      <option value="Attended">Attended</option>
                      <option value="Organized">Organized</option>
                    </select>
                  </td>
                  <td className="border p-2">
                    <input
                      type="number"
                      value={record.apiScore}
                      onChange={(e) => updateRecord(record.id, 'apiScore', e.target.value)}
                      placeholder="0"
                      className="w-full border rounded px-2 py-1"
                    />
                  </td>
                  <td className="border p-2">
                    <textarea
                      value={record.hodRemarks}
                      onChange={(e) => updateRecord(record.id, 'hodRemarks', e.target.value)}
                      placeholder="HOD remarks"
                      rows="2"
                      className="w-full border rounded px-2 py-1"
                    />
                  </td>
                  <td className="border p-2 text-center">
                    <button
                      onClick={() => deleteRecord(record.id)}
                      className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded-md"
                    >
                      <Trash2 className="w-4 h-4 inline" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {records.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            <p>No records added yet. Click "Add Record" to get started.</p>
          </div>
        )}

        <div className="flex justify-between items-center pt-6 border-t mt-4">
          <div className="text-sm text-gray-600">
            Total Records: {records.length} | Total API Score:{' '}
            {records.reduce((sum, record) => sum + (parseInt(record.apiScore) || 0), 0)}
          </div>
          <button
            onClick={handleSave}
            className="flex items-center bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md"
          >
            <Save className="w-4 h-4 mr-2" />
            Save All Records
          </button>
        </div>
      </div>
    </div>
  );
};

export default OrientationFDP;
