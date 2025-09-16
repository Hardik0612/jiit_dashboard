import { useState } from "react";

export function PersonalInformation() {
  const [formData, setFormData] = useState({
    name: "Dr. Rajesh Kumar",
    designation: "Assistant Professor",
    qualifications: "Ph.D. Computer Science, M.Tech CSE, B.Tech CSE",
    department: "Computer Science Engineering",
    joiningDate: "2019-07-15",
    firstDesignation: "Assistant Professor",
    payScale: "Level 10 (56100-177500)",
    currentPay: "65000",
    specialization: "Machine Learning, Data Mining, Artificial Intelligence",
    additionalQualification: "",
    pursuingStudies: "No",
  });

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSave = () => {
    console.log("Saving personal information:", formData);
    alert("Personal information saved successfully!");
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-blue-800 mb-2">A Personal Information</h2>
        <p className="text-gray-600">
          Please provide your basic personal and professional details.
        </p>
      </div>

      <div className="border rounded-lg p-6 shadow bg-white">
        <h3 className="text-lg font-semibold mb-2">Basic Information</h3>
        <p className="text-sm text-gray-500 mb-4">
          Update your personal and professional details
        </p>

        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block mb-1">Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => handleInputChange("name", e.target.value)}
                className="w-full border rounded p-2 bg-gray-50"
              />
            </div>

            <div>
              <label className="block mb-1">Present Designation</label>
              <input
                type="text"
                value={formData.designation}
                onChange={(e) =>
                  handleInputChange("designation", e.target.value)
                }
                className="w-full border rounded p-2 bg-gray-50"
              />
            </div>

            <div>
              <label className="block mb-1">Department</label>
              <input
                type="text"
                value={formData.department}
                onChange={(e) =>
                  handleInputChange("department", e.target.value)
                }
                className="w-full border rounded p-2 bg-gray-50"
              />
            </div>

            <div>
              <label className="block mb-1">Institute Joining Date</label>
              <input
                type="date"
                value={formData.joiningDate}
                onChange={(e) =>
                  handleInputChange("joiningDate", e.target.value)
                }
                className="w-full border rounded p-2 bg-gray-50"
              />
            </div>

            <div>
              <label className="block mb-1">First Designation</label>
              <input
                type="text"
                value={formData.firstDesignation}
                onChange={(e) =>
                  handleInputChange("firstDesignation", e.target.value)
                }
                className="w-full border rounded p-2 bg-gray-50"
              />
            </div>

            <div>
              <label className="block mb-1">Present Pay Scale & Pay</label>
              <input
                type="text"
                value={formData.payScale}
                onChange={(e) => handleInputChange("payScale", e.target.value)}
                className="w-full border rounded p-2 bg-gray-50"
              />
            </div>
          </div>

          <div>
            <label className="block mb-1">Qualifications</label>
            <textarea
              value={formData.qualifications}
              onChange={(e) =>
                handleInputChange("qualifications", e.target.value)
              }
              className="w-full border rounded p-2 bg-gray-50 min-h-[80px]"
              placeholder="Enter your educational qualifications"
            />
          </div>

          <div>
            <label className="block mb-1">
              Areas of Specialization and Current Interest
            </label>
            <textarea
              value={formData.specialization}
              onChange={(e) =>
                handleInputChange("specialization", e.target.value)
              }
              className="w-full border rounded p-2 bg-gray-50 min-h-[80px]"
              placeholder="Enter your areas of specialization and research interests"
            />
          </div>

          <div>
            <label className="block mb-1">
              Additional Qualification Acquired during the year
            </label>
            <textarea
              value={formData.additionalQualification}
              onChange={(e) =>
                handleInputChange("additionalQualification", e.target.value)
              }
              className="w-full border rounded p-2 bg-gray-50 min-h-[80px]"
              placeholder="Enter any additional qualifications acquired this year"
            />
          </div>

          <div>
            <label className="block mb-1">Pursuing Higher Studies</label>
            <select
              value={formData.pursuingStudies}
              onChange={(e) =>
                handleInputChange("pursuingStudies", e.target.value)
              }
              className="w-full border rounded p-2 bg-gray-50"
            >
              <option value="Yes">Yes</option>
              <option value="No">No</option>
            </select>
          </div>

          <div className="flex justify-end pt-4">
            <button
              onClick={handleSave}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
            >
              Save Information
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
