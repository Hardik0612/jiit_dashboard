import { useState } from 'react';
import { Plus, Trash2, Save } from 'lucide-react';

export function TeachingActivities() {
  const [oddSemesterCourses, setOddSemesterCourses] = useState([
    {
      id: '1',
      courseCode: 'CS101',
      courseTitle: 'Introduction to Programming',
      hours: '60',
      apiScore: '30'
    }
  ]);

  const [evenSemesterCourses, setEvenSemesterCourses] = useState([]);
  const [projectGuidance, setProjectGuidance] = useState([]);

  const [readingMaterial, setReadingMaterial] = useState('');
  const [innovativeMethods, setInnovativeMethods] = useState('');
  const [examinationDuties, setExaminationDuties] = useState('');

  const addCourseRecord = (semester) => {
    const newRecord = {
      id: Date.now().toString(),
      courseCode: '',
      courseTitle: '',
      hours: '',
      apiScore: ''
    };

    if (semester === 'odd') {
      setOddSemesterCourses([...oddSemesterCourses, newRecord]);
    } else {
      setEvenSemesterCourses([...evenSemesterCourses, newRecord]);
    }
  };

  const updateCourseRecord = (semester, id, field, value) => {
    const updateFunction = semester === 'odd' ? setOddSemesterCourses : setEvenSemesterCourses;
    const records = semester === 'odd' ? oddSemesterCourses : evenSemesterCourses;

    updateFunction(records.map(record =>
      record.id === id ? { ...record, [field]: value } : record
    ));
  };

  const deleteCourseRecord = (semester, id) => {
    if (semester === 'odd') {
      setOddSemesterCourses(oddSemesterCourses.filter(record => record.id !== id));
    } else {
      setEvenSemesterCourses(evenSemesterCourses.filter(record => record.id !== id));
    }
  };

  const addProjectGuidance = () => {
    const newProject = {
      id: Date.now().toString(),
      studentName: '',
      projectTitle: '',
      session: '',
      apiScore: ''
    };
    setProjectGuidance([...projectGuidance, newProject]);
  };

  const updateProjectGuidance = (id, field, value) => {
    setProjectGuidance(projectGuidance.map(project =>
      project.id === id ? { ...project, [field]: value } : project
    ));
  };

  const deleteProjectGuidance = (id) => {
    setProjectGuidance(projectGuidance.filter(project => project.id !== id));
  };

  const CourseTable = ({ courses, semester, onAdd, onUpdate, onDelete }) => (
    <div className="border rounded p-4">
      <h3 className="flex items-center justify-between font-bold mb-2">
        {semester === 'odd' ? 'Odd Semester' : 'Even Semester'} Courses
        <button
          onClick={onAdd}
          className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded text-sm flex items-center"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Course
        </button>
      </h3>
      <table className="w-full border">
        <thead>
          <tr className="bg-gray-100">
            <th className="border px-2 py-1">Course Code</th>
            <th className="border px-2 py-1">Course Title</th>
            <th className="border px-2 py-1">Hours</th>
            <th className="border px-2 py-1">API Score</th>
            <th className="border px-2 py-1">Actions</th>
          </tr>
        </thead>
        <tbody>
          {courses.map((course) => (
            <tr key={course.id}>
              <td className="border px-2">
                <input
                  value={course.courseCode}
                  onChange={(e) => onUpdate(course.id, 'courseCode', e.target.value)}
                  placeholder="CS101"
                  className="w-full border px-1"
                />
              </td>
              <td className="border px-2">
                <input
                  value={course.courseTitle}
                  onChange={(e) => onUpdate(course.id, 'courseTitle', e.target.value)}
                  placeholder="Course Title"
                  className="w-full border px-1"
                />
              </td>
              <td className="border px-2">
                <input
                  type="number"
                  value={course.hours}
                  onChange={(e) => onUpdate(course.id, 'hours', e.target.value)}
                  placeholder="60"
                  className="w-full border px-1"
                />
              </td>
              <td className="border px-2">
                <input
                  type="number"
                  value={course.apiScore}
                  onChange={(e) => onUpdate(course.id, 'apiScore', e.target.value)}
                  placeholder="30"
                  className="w-full border px-1"
                />
              </td>
              <td className="border px-2 text-center">
                <button
                  onClick={() => onDelete(course.id)}
                  className="bg-red-600 text-white px-2 py-1 rounded"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {courses.length === 0 && (
        <div className="text-center py-4 text-gray-500">No courses added yet.</div>
      )}
    </div>
  );

  const handleSave = () => {
    const data = {
      oddSemesterCourses,
      evenSemesterCourses,
      projectGuidance,
      readingMaterial,
      innovativeMethods,
      examinationDuties
    };
    console.log('Saving teaching activities:', data);
    alert('Teaching activities saved successfully!');
  };

  return (
    <div className="space-y-6 p-4">
      <div>
        <h2 className="text-blue-800 mb-2">C) Teaching, Learning and Evaluation Activities</h2>
        <p className="text-gray-600">Record your teaching activities, course details, and educational contributions.</p>
      </div>

      {/* Courses */}
      <CourseTable
        courses={oddSemesterCourses}
        semester="odd"
        onAdd={() => addCourseRecord('odd')}
        onUpdate={(id, field, value) => updateCourseRecord('odd', id, field, value)}
        onDelete={(id) => deleteCourseRecord('odd', id)}
      />
      <CourseTable
        courses={evenSemesterCourses}
        semester="even"
        onAdd={() => addCourseRecord('even')}
        onUpdate={(id, field, value) => updateCourseRecord('even', id, field, value)}
        onDelete={(id) => deleteCourseRecord('even', id)}
      />

      {/* Reading Material */}
      <div className="border rounded p-4">
        <h3 className="font-bold mb-2">Reading/Instructional Material Consulted</h3>
        <textarea
          value={readingMaterial}
          onChange={(e) => setReadingMaterial(e.target.value)}
          placeholder="Enter reading materials..."
          className="w-full border p-2 min-h-[100px]"
        />
      </div>

      {/* Methods */}
      <div className="border rounded p-4">
        <h3 className="font-bold mb-2">Innovative Teaching Methods Used</h3>
        <textarea
          value={innovativeMethods}
          onChange={(e) => setInnovativeMethods(e.target.value)}
          placeholder="Describe innovative teaching methods..."
          className="w-full border p-2 min-h-[100px]"
        />
      </div>

      {/* Projects */}
      <div className="border rounded p-4">
        <h3 className="flex items-center justify-between font-bold mb-2">
          Project Guidance at UG Level
          <button
            onClick={addProjectGuidance}
            className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded text-sm flex items-center"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Project
          </button>
        </h3>
        <table className="w-full border">
          <thead>
            <tr className="bg-gray-100">
              <th className="border px-2">Student Name</th>
              <th className="border px-2">Project Title</th>
              <th className="border px-2">Session</th>
              <th className="border px-2">API Score</th>
              <th className="border px-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {projectGuidance.map((project) => (
              <tr key={project.id}>
                <td className="border px-2">
                  <input
                    value={project.studentName}
                    onChange={(e) => updateProjectGuidance(project.id, 'studentName', e.target.value)}
                    placeholder="Student Name"
                    className="w-full border px-1"
                  />
                </td>
                <td className="border px-2">
                  <input
                    value={project.projectTitle}
                    onChange={(e) => updateProjectGuidance(project.id, 'projectTitle', e.target.value)}
                    placeholder="Project Title"
                    className="w-full border px-1"
                  />
                </td>
                <td className="border px-2">
                  <input
                    value={project.session}
                    onChange={(e) => updateProjectGuidance(project.id, 'session', e.target.value)}
                    placeholder="2023-24"
                    className="w-full border px-1"
                  />
                </td>
                <td className="border px-2">
                  <input
                    type="number"
                    value={project.apiScore}
                    onChange={(e) => updateProjectGuidance(project.id, 'apiScore', e.target.value)}
                    placeholder="10"
                    className="w-full border px-1"
                  />
                </td>
                <td className="border px-2 text-center">
                  <button
                    onClick={() => deleteProjectGuidance(project.id)}
                    className="bg-red-600 text-white px-2 py-1 rounded"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {projectGuidance.length === 0 && (
          <div className="text-center py-4 text-gray-500">No project guidance records added yet.</div>
        )}
      </div>

      {/* Examination */}
      <div className="border rounded p-4">
        <h3 className="font-bold mb-2">Examination & Evaluation Duties</h3>
        <textarea
          value={examinationDuties}
          onChange={(e) => setExaminationDuties(e.target.value)}
          placeholder="Enter examination duties..."
          className="w-full border p-2 min-h-[100px]"
        />
      </div>

      {/* Save Button */}
      <div className="flex justify-end">
        <button
          onClick={handleSave}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded flex items-center"
        >
          <Save className="w-4 h-4 mr-2" />
          Save Teaching Activities
        </button>
      </div>
    </div>
  );
}
