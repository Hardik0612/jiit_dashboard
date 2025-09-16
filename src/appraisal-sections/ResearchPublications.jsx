import { useState } from 'react';
import { Plus, Trash2, BookOpen, FileText } from 'lucide-react';

export function ResearchPublications() {
  const [publications, setPublications] = useState([
    {
      id: '1',
      authors: 'Dr. Rajesh Kumar, Dr. Priya Sharma',
      title: 'Machine Learning Approaches for Data Mining',
      reference: 'IEEE Transactions on Knowledge and Data Engineering, Vol. 35, No. 2, 2024',
      type: 'Journal',
      apiScore: '25'
    }
  ]);

  const [projects, setProjects] = useState([]);

  const addPublication = () => {
    const newPublication = {
      id: Date.now().toString(),
      authors: '',
      title: '',
      reference: '',
      type: '',
      apiScore: ''
    };
    setPublications([...publications, newPublication]);
  };

  const updatePublication = (id, field, value) => {
    setPublications(publications.map(pub =>
      pub.id === id ? { ...pub, [field]: value } : pub
    ));
  };

  const deletePublication = (id) => {
    setPublications(publications.filter(pub => pub.id !== id));
  };

  const addProject = () => {
    const newProject = {
      id: Date.now().toString(),
      title: '',
      agency: '',
      amount: '',
      duration: '',
      status: '',
      role: ''
    };
    setProjects([...projects, newProject]);
  };

  const updateProject = (id, field, value) => {
    setProjects(projects.map(project =>
      project.id === id ? { ...project, [field]: value } : project
    ));
  };

  const deleteProject = (id) => {
    setProjects(projects.filter(project => project.id !== id));
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-blue-800 mb-2">E) Research & Publications</h2>
        <p className="text-gray-600">Record your research publications, projects, and scholarly contributions.</p>
      </div>

      {/* Publications Section */}
      <div className="bg-white shadow rounded-lg p-4">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center font-semibold text-lg">
            <FileText className="w-5 h-5 mr-2 text-blue-600" />
            Research Publications
          </div>
          <button
            onClick={addPublication}
            className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded flex items-center"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Publication
          </button>
        </div>
        <p className="text-sm text-gray-600 mb-3">
          List all your research papers, journal articles, and conference publications
        </p>

        <div className="overflow-x-auto">
          <table className="min-w-full border border-gray-200 text-sm">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-3 py-2 text-left">Authors</th>
                <th className="px-3 py-2 text-left">Title</th>
                <th className="px-3 py-2 text-left">Reference/Journal</th>
                <th className="px-3 py-2 text-left">Type</th>
                <th className="px-3 py-2 text-left">API Score</th>
                <th className="px-3 py-2 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {publications.map((publication) => (
                <tr key={publication.id} className="border-t">
                  <td className="px-3 py-2">
                    <textarea
                      value={publication.authors}
                      onChange={(e) => updatePublication(publication.id, 'authors', e.target.value)}
                      placeholder="List all authors"
                      className="w-full border rounded p-2"
                      rows={2}
                    />
                  </td>
                  <td className="px-3 py-2">
                    <textarea
                      value={publication.title}
                      onChange={(e) => updatePublication(publication.id, 'title', e.target.value)}
                      placeholder="Publication title"
                      className="w-full border rounded p-2"
                      rows={2}
                    />
                  </td>
                  <td className="px-3 py-2">
                    <textarea
                      value={publication.reference}
                      onChange={(e) => updatePublication(publication.id, 'reference', e.target.value)}
                      placeholder="Journal name, volume, issue, pages, year"
                      className="w-full border rounded p-2"
                      rows={2}
                    />
                  </td>
                  <td className="px-3 py-2">
                    <select
                      value={publication.type}
                      onChange={(e) => updatePublication(publication.id, 'type', e.target.value)}
                      className="w-full border rounded p-2"
                    >
                      <option value="">Select type</option>
                      <option value="Journal">Journal</option>
                      <option value="Conference">Conference</option>
                      <option value="Book Chapter">Book Chapter</option>
                      <option value="Patent">Patent</option>
                    </select>
                  </td>
                  <td className="px-3 py-2">
                    <input
                      type="number"
                      value={publication.apiScore}
                      onChange={(e) => updatePublication(publication.id, 'apiScore', e.target.value)}
                      className="w-full border rounded p-2"
                      placeholder="0"
                    />
                  </td>
                  <td className="px-3 py-2">
                    <button
                      onClick={() => deletePublication(publication.id)}
                      className="bg-red-600 hover:bg-red-700 text-white px-2 py-1 rounded flex items-center justify-center"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {publications.length === 0 && (
          <div className="text-center py-6 text-gray-500">
            <FileText className="w-10 h-10 mx-auto mb-2 text-gray-300" />
            <p>No publications added yet. Click "Add Publication" to get started.</p>
          </div>
        )}

        <div className="pt-3 border-t text-sm text-gray-600">
          Total Publications: {publications.length} | Total API Score:{" "}
          {publications.reduce((sum, pub) => sum + (parseInt(pub.apiScore) || 0), 0)}
        </div>
      </div>

      {/* Projects Section */}
      <div className="bg-white shadow rounded-lg p-4">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center font-semibold text-lg">
            <BookOpen className="w-5 h-5 mr-2 text-blue-600" />
            Research Projects & Consultancy
          </div>
          <button
            onClick={addProject}
            className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded flex items-center"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Project
          </button>
        </div>
        <p className="text-sm text-gray-600 mb-3">
          Record details of research projects and consultancy work
        </p>

        <div className="overflow-x-auto">
          <table className="min-w-full border border-gray-200 text-sm">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-3 py-2 text-left">Project Title</th>
                <th className="px-3 py-2 text-left">Funding Agency</th>
                <th className="px-3 py-2 text-left">Amount (₹)</th>
                <th className="px-3 py-2 text-left">Duration</th>
                <th className="px-3 py-2 text-left">Status</th>
                <th className="px-3 py-2 text-left">Role</th>
                <th className="px-3 py-2 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {projects.map((project) => (
                <tr key={project.id} className="border-t">
                  <td className="px-3 py-2">
                    <textarea
                      value={project.title}
                      onChange={(e) => updateProject(project.id, 'title', e.target.value)}
                      placeholder="Project title"
                      className="w-full border rounded p-2"
                      rows={2}
                    />
                  </td>
                  <td className="px-3 py-2">
                    <input
                      value={project.agency}
                      onChange={(e) => updateProject(project.id, 'agency', e.target.value)}
                      placeholder="DST, CSIR, UGC, etc."
                      className="w-full border rounded p-2"
                    />
                  </td>
                  <td className="px-3 py-2">
                    <input
                      type="number"
                      value={project.amount}
                      onChange={(e) => updateProject(project.id, 'amount', e.target.value)}
                      placeholder="500000"
                      className="w-full border rounded p-2"
                    />
                  </td>
                  <td className="px-3 py-2">
                    <input
                      value={project.duration}
                      onChange={(e) => updateProject(project.id, 'duration', e.target.value)}
                      placeholder="2 years"
                      className="w-full border rounded p-2"
                    />
                  </td>
                  <td className="px-3 py-2">
                    <select
                      value={project.status}
                      onChange={(e) => updateProject(project.id, 'status', e.target.value)}
                      className="w-full border rounded p-2"
                    >
                      <option value="">Status</option>
                      <option value="Ongoing">Ongoing</option>
                      <option value="Completed">Completed</option>
                      <option value="Submitted">Submitted</option>
                    </select>
                  </td>
                  <td className="px-3 py-2">
                    <input
                      value={project.role}
                      onChange={(e) => updateProject(project.id, 'role', e.target.value)}
                      placeholder="PI, Co-PI"
                      className="w-full border rounded p-2"
                    />
                  </td>
                  <td className="px-3 py-2">
                    <button
                      onClick={() => deleteProject(project.id)}
                      className="bg-red-600 hover:bg-red-700 text-white px-2 py-1 rounded flex items-center justify-center"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {projects.length === 0 && (
          <div className="text-center py-6 text-gray-500">
            <BookOpen className="w-10 h-10 mx-auto mb-2 text-gray-300" />
            <p>No research projects added yet. Click "Add Project" to get started.</p>
          </div>
        )}

        <div className="pt-3 border-t text-sm text-gray-600">
          Total Projects: {projects.length} | Total Funding: ₹
          {projects.reduce((sum, project) => sum + (parseInt(project.amount) || 0), 0).toLocaleString()}
        </div>
      </div>
    </div>
  );
}
