// src/pages/OnboardingDoc.tsx
import { useState, useEffect } from "react";
import { Printer, RotateCcw, User, Upload, X, Calendar, Phone, Mail } from "lucide-react";

interface EmployeeDetails {
  name: string;
  employeeId: string;
  department: string;
  designation: string;
  joiningDate: string;
  workLocation: string;
  reportingManager: string;
  email: string;
  phone: string;
  emergencyContact: string;
  emergencyPhone: string;
  photo: string;
}

interface CompanyInfo {
  companyName: string;
  hrName: string;
  hrEmail: string;
  hrPhone: string;
  companyAddress: string;
  logo: string;
}

interface ChecklistItem {
  id: string;
  category: string;
  task: string;
  completed: boolean;
  completedBy: string;
  completedDate: string;
}

function OnboardingDoc() {
  const [employee, setEmployee] = useState<EmployeeDetails>({
    name: "",
    employeeId: "",
    department: "",
    designation: "",
    joiningDate: "",
    workLocation: "",
    reportingManager: "",
    email: "",
    phone: "",
    emergencyContact: "",
    emergencyPhone: "",
    photo: "",
  });

  const [company, setCompany] = useState<CompanyInfo>({
    companyName: "",
    hrName: "",
    hrEmail: "",
    hrPhone: "",
    companyAddress: "",
    logo: "",
  });

  const [welcomeMessage, setWelcomeMessage] = useState(
    "Welcome to our team! We're excited to have you on board."
  );
  const [firstDayInstructions, setFirstDayInstructions] = useState(
    "Please report to HR department at 9:00 AM on your first day."
  );

  const [checklist, setChecklist] = useState<ChecklistItem[]>([
    {
      id: "1",
      category: "Pre-Joining",
      task: "Send offer letter",
      completed: false,
      completedBy: "",
      completedDate: "",
    },
    {
      id: "2",
      category: "Pre-Joining",
      task: "Collect signed offer letter and documents",
      completed: false,
      completedBy: "",
      completedDate: "",
    },
    {
      id: "3",
      category: "Pre-Joining",
      task: "Background verification completed",
      completed: false,
      completedBy: "",
      completedDate: "",
    },
    {
      id: "4",
      category: "Day 1 - HR",
      task: "Complete joining formalities",
      completed: false,
      completedBy: "",
      completedDate: "",
    },
    {
      id: "5",
      category: "Day 1 - HR",
      task: "Issue employee ID card",
      completed: false,
      completedBy: "",
      completedDate: "",
    },
    {
      id: "6",
      category: "Day 1 - HR",
      task: "Company policy briefing",
      completed: false,
      completedBy: "",
      completedDate: "",
    },
    {
      id: "7",
      category: "Day 1 - HR",
      task: "Assign buddy/mentor",
      completed: false,
      completedBy: "",
      completedDate: "",
    },
    {
      id: "8",
      category: "Day 1 - IT",
      task: "Create email account",
      completed: false,
      completedBy: "",
      completedDate: "",
    },
    {
      id: "9",
      category: "Day 1 - IT",
      task: "Provide laptop/computer",
      completed: false,
      completedBy: "",
      completedDate: "",
    },
    {
      id: "10",
      category: "Day 1 - IT",
      task: "Setup system access and credentials",
      completed: false,
      completedBy: "",
      completedDate: "",
    },
    {
      id: "11",
      category: "Day 1 - IT",
      task: "Install required software and tools",
      completed: false,
      completedBy: "",
      completedDate: "",
    },
    {
      id: "12",
      category: "Week 1 - Department",
      task: "Introduction to team members",
      completed: false,
      completedBy: "",
      completedDate: "",
    },
    {
      id: "13",
      category: "Week 1 - Department",
      task: "Workspace/desk setup",
      completed: false,
      completedBy: "",
      completedDate: "",
    },
    {
      id: "14",
      category: "Week 1 - Department",
      task: "Provide access to project/team resources",
      completed: false,
      completedBy: "",
      completedDate: "",
    },
    {
      id: "15",
      category: "Week 1 - Department",
      task: "Explain roles and responsibilities",
      completed: false,
      completedBy: "",
      completedDate: "",
    },
    {
      id: "16",
      category: "Week 1 - Training",
      task: "Product/service orientation",
      completed: false,
      completedBy: "",
      completedDate: "",
    },
    {
      id: "17",
      category: "Week 1 - Training",
      task: "Process and workflow training",
      completed: false,
      completedBy: "",
      completedDate: "",
    },
    {
      id: "18",
      category: "Week 1 - Admin",
      task: "Provide office keys/access card",
      completed: false,
      completedBy: "",
      completedDate: "",
    },
    {
      id: "19",
      category: "Week 1 - Admin",
      task: "Parking allocation (if applicable)",
      completed: false,
      completedBy: "",
      completedDate: "",
    },
    {
      id: "20",
      category: "Week 1 - Finance",
      task: "Bank account details collection",
      completed: false,
      completedBy: "",
      completedDate: "",
    },
    {
      id: "21",
      category: "Month 1 - Follow-up",
      task: "First week feedback session",
      completed: false,
      completedBy: "",
      completedDate: "",
    },
    {
      id: "22",
      category: "Month 1 - Follow-up",
      task: "30-day review meeting",
      completed: false,
      completedBy: "",
      completedDate: "",
    },
  ]);

  const [isPrintMode, setIsPrintMode] = useState(false);

  // Load from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("onboardingData");
    if (saved) {
      const data = JSON.parse(saved);
      if (data.employee) setEmployee(data.employee);
      if (data.company) setCompany(data.company);
      if (data.welcomeMessage) setWelcomeMessage(data.welcomeMessage);
      if (data.firstDayInstructions) setFirstDayInstructions(data.firstDayInstructions);
      if (data.checklist) setChecklist(data.checklist);
    }
  }, []);

  // Save to localStorage
  useEffect(() => {
    const data = {
      employee,
      company,
      welcomeMessage,
      firstDayInstructions,
      checklist,
    };
    localStorage.setItem("onboardingData", JSON.stringify(data));
  }, [employee, company, welcomeMessage, firstDayInstructions, checklist]);

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setCompany({ ...company, logo: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setEmployee({ ...employee, photo: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const toggleChecklistItem = (id: string) => {
    setChecklist(
      checklist.map((item) =>
        item.id === id
          ? {
            ...item,
            completed: !item.completed,
            completedDate: !item.completed ? new Date().toISOString().split("T")[0] : "",
          }
          : item
      )
    );
  };

  const updateChecklistItem = (id: string, field: string, value: string) => {
    setChecklist(
      checklist.map((item) => (item.id === id ? { ...item, [field]: value } : item))
    );
  };

  const resetForm = () => {
    if (confirm("Are you sure you want to reset all data?")) {
      setEmployee({
        name: "",
        employeeId: "",
        department: "",
        designation: "",
        joiningDate: "",
        workLocation: "",
        reportingManager: "",
        email: "",
        phone: "",
        emergencyContact: "",
        emergencyPhone: "",
        photo: "",
      });
      setCompany({
        companyName: "",
        hrName: "",
        hrEmail: "",
        hrPhone: "",
        companyAddress: "",
        logo: "",
      });
      setWelcomeMessage("Welcome to our team! We're excited to have you on board.");
      setFirstDayInstructions("Please report to HR department at 9:00 AM on your first day.");
      setChecklist(
        checklist.map((item) => ({
          ...item,
          completed: false,
          completedBy: "",
          completedDate: "",
        }))
      );
      localStorage.removeItem("onboardingData");
    }
  };

  const handlePrint = () => {
    setIsPrintMode(true);
    setTimeout(() => {
      window.print();
      setIsPrintMode(false);
    }, 100);
  };

  const completedTasks = checklist.filter((item) => item.completed).length;
  const totalTasks = checklist.length;
  const progressPercentage = (completedTasks / totalTasks) * 100;

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <style>{`
        @media print {
          body * { visibility: hidden; }
          .print-area, .print-area * { visibility: visible; }
          .print-area { position: absolute; left: 0; top: 0; width: 100%; }
          .no-print { display: none !important; }
        }
      `}</style>

      <div className={`max-w-7xl mx-auto ${isPrintMode ? "print-area" : ""}`}>
        {/* Header */}
        <div className="no-print mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2 text-center">
            Onboarding Document Generator
          </h1>
          <p className="text-gray-600">Create comprehensive employee onboarding documentation</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left Panel - Forms */}
          <div className={`space-y-6 ${isPrintMode ? "hidden" : ""}`}>
            {/* Company Details */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-semibold mb-4 text-gray-800">Company Details</h2>
              <div className="space-y-4">
                <input
                  type="text"
                  aria-label="Company Name"
                  placeholder="Company Name *"
                  value={company.companyName}
                  onChange={(e) => setCompany({ ...company, companyName: e.target.value })}
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  required
                />
                <input
                  type="text"
                  aria-label="HR Manager Name"
                  placeholder="HR Manager Name"
                  value={company.hrName}
                  onChange={(e) => setCompany({ ...company, hrName: e.target.value })}
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  required
                />
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="HR-Email" className="block text-sm text-gray-600 mb-1 flex items-center gap-1">
                      <Mail className="w-3 h-3" /> HR Email
                    </label>
                    <input
                      id="HR-Email"
                      type="email"
                      placeholder="hr@company.com"
                      value={company.hrEmail}
                      onChange={(e) => setCompany({ ...company, hrEmail: e.target.value })}
                      className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label htmlFor="HR-Phone" className="block text-sm text-gray-600 mb-1 flex items-center gap-1">
                      <Phone className="w-3 h-3" /> HR Phone
                    </label>
                    <input
                      id="HR-Phone"
                      type="tel"
                      placeholder="+91 XXXXXXXXXX"
                      value={company.hrPhone}
                      onChange={(e) => setCompany({ ...company, hrPhone: e.target.value })}
                      className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    />
                  </div>
                </div>
                <textarea
                  placeholder="Company Address"
                  value={company.companyAddress}
                  onChange={(e) => setCompany({ ...company, companyAddress: e.target.value })}
                  rows={3}
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-4">
                  {company.logo ? (
                    <div className="relative">
                      <img
                        src={company.logo}
                        alt="Logo"
                        className="h-20 mx-auto object-contain"
                      />
                      <button
                        onClick={() => setCompany({ ...company, logo: "" })}
                        className="absolute top-0 right-0 bg-purple-500 text-white p-1 rounded-full hover:bg-purple-600"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <label htmlFor="Upload Company Logo" className="flex flex-col items-center cursor-pointer">
                      <Upload className="w-8 h-8 text-gray-400 mb-2" />
                      <span className="text-sm text-gray-600">Upload Company Logo</span>
                      <input
                        id="Upload Company Logo"
                        type="file"
                        accept="image/*"
                        onChange={handleLogoUpload}
                        className="hidden"
                      />
                    </label>
                  )}
                </div>
              </div>
            </div>

            {/* New Employee Details */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-semibold mb-4 text-gray-800">New Employee Details</h2>
              <div className="space-y-4">
                {/* Employee Photo */}
                <div className="flex justify-center mb-4">
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 w-40">
                    {employee.photo ? (
                      <div className="relative">
                        <img
                          src={employee.photo}
                          alt="Employee"
                          className="w-32 h-32 mx-auto object-cover rounded-full"
                        />
                        <button
                          onClick={() => setEmployee({ ...employee, photo: "" })}
                          className="absolute top-0 right-0 bg-purple-500 text-white p-1 rounded-full hover:bg-purple-600"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </div>
                    ) : (
                      <label className="flex flex-col items-center cursor-pointer">
                        <User className="w-16 h-16 text-gray-400 mb-2" />
                        <span className="text-xs text-gray-600 text-center">
                          Employee Photo
                        </span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handlePhotoUpload}
                          className="hidden"
                        />
                      </label>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="Full Name *"
                    value={employee.name}
                    onChange={(e) => setEmployee({ ...employee, name: e.target.value })}
                    className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                  <input
                    type="text"
                    placeholder="Employee ID *"
                    value={employee.employeeId}
                    onChange={(e) => setEmployee({ ...employee, employeeId: e.target.value })}
                    className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="Department"
                    value={employee.department}
                    onChange={(e) => setEmployee({ ...employee, department: e.target.value })}
                    className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                  <input
                    type="text"
                    placeholder="Designation"
                    value={employee.designation}
                    onChange={(e) => setEmployee({ ...employee, designation: e.target.value })}
                    className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="date" className="block text-sm text-gray-600 mb-1 flex items-center gap-1">
                      <Calendar className="w-3 h-3" /> Joining Date
                    </label>
                    <input
                      id="date"
                      type="date"
                      value={employee.joiningDate}
                      onChange={(e) => setEmployee({ ...employee, joiningDate: e.target.value })}
                      className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    />
                  </div>
                  <input
                    type="text"
                    placeholder="Work Location"
                    value={employee.workLocation}
                    onChange={(e) => setEmployee({ ...employee, workLocation: e.target.value })}
                    className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent mt-6"
                  />
                </div>
                <input
                  type="text"
                  placeholder="Reporting Manager"
                  value={employee.reportingManager}
                  onChange={(e) =>
                    setEmployee({ ...employee, reportingManager: e.target.value })
                  }
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
                <div className="grid grid-cols-2 gap-4">
                  <input
                    type="email"
                    placeholder="Email"
                    value={employee.email}
                    onChange={(e) => setEmployee({ ...employee, email: e.target.value })}
                    className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                  <input
                    type="tel"
                    placeholder="Phone"
                    value={employee.phone}
                    onChange={(e) => setEmployee({ ...employee, phone: e.target.value })}
                    className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>
                <div className="border-t pt-4 mt-4">
                  <h3 className="text-sm font-semibold text-gray-700 mb-3">Emergency Contact</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <input
                      type="text"
                      placeholder="Emergency Contact Name"
                      value={employee.emergencyContact}
                      onChange={(e) =>
                        setEmployee({ ...employee, emergencyContact: e.target.value })
                      }
                      className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    />
                    <input
                      type="tel"
                      placeholder="Emergency Phone"
                      value={employee.emergencyPhone}
                      onChange={(e) =>
                        setEmployee({ ...employee, emergencyPhone: e.target.value })
                      }
                      className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Welcome Message & Instructions */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-semibold mb-4 text-gray-800">
                Welcome Message & Instructions
              </h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Welcome Message
                  </label>
                  <textarea
                    value={welcomeMessage}
                    onChange={(e) => setWelcomeMessage(e.target.value)}
                    rows={3}
                    placeholder="Write a warm welcome message..."
                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    First Day Instructions
                  </label>
                  <textarea
                    value={firstDayInstructions}
                    onChange={(e) => setFirstDayInstructions(e.target.value)}
                    rows={3}
                    placeholder="Instructions for the first day..."
                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>
              </div>
            </div>

            {/* Onboarding Checklist */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold text-gray-800">Onboarding Checklist</h2>
                <div className="text-sm text-gray-600">
                  {completedTasks}/{totalTasks} completed
                </div>
              </div>

              {/* Progress Bar */}
              <div className="mb-6">
                <div className="w-full bg-gray-200 rounded-full h-2.5">
                  <div
                    className="bg-purple-600 h-2.5 rounded-full transition-all duration-300"
                    style={{ width: `${progressPercentage}%` }}
                  ></div>
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  {progressPercentage.toFixed(0)}% Complete
                </p>
              </div>

              <div className="space-y-2 max-h-96 overflow-y-auto">
                {checklist.map((item) => (
                  <div
                    key={item.id}
                    className={`p-3 border rounded-lg ${item.completed ? "bg-green-50 border-green-200" : "bg-white"
                      }`}
                  >
                    <div className="flex items-start gap-3">
                      <input
                        type="checkbox"
                        checked={item.completed}
                        onChange={() => toggleChecklistItem(item.id)}
                        aria-label={`Mark ${item.task} as completed`}
                        className="mt-1 w-4 h-4 text-purple-600 rounded focus:ring-purple-500"
                      />
                      <div className="flex-1">
                        <div className="flex justify-between items-start">
                          <div>
                            <p
                              className={`text-sm font-medium ${item.completed
                                  ? "line-through text-gray-500"
                                  : "text-gray-900"
                                }`}
                            >
                              {item.task}
                            </p>
                            <p className="text-xs text-gray-500">{item.category}</p>
                          </div>
                        </div>
                        {item.completed && (
                          <div className="mt-2 space-y-1">
                            <input
                              type="text"
                              placeholder="Completed by (Name)"
                              value={item.completedBy}
                              onChange={(e) =>
                                updateChecklistItem(item.id, "completedBy", e.target.value)
                              }
                              className="w-full px-2 py-1 text-xs border rounded"
                            />
                            <p className="text-xs text-gray-500">
                              Completed on: {item.completedDate}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-4">
              <button
                onClick={handlePrint}
                className="flex-1 bg-purple-600 text-white py-3 rounded-lg hover:bg-purple-700 flex items-center justify-center gap-2 font-medium"
              >
                <Printer className="w-5 h-5" />
                Print / Download
              </button>
              <button
                onClick={resetForm}
                className="flex-1 bg-gray-600 text-white py-3 rounded-lg hover:bg-gray-700 flex items-center justify-center gap-2 font-medium"
              >
                <RotateCcw className="w-5 h-5" />
                Reset Form
              </button>
            </div>
          </div>

          {/* Right Panel - Preview */}
          <div className={`${isPrintMode ? "w-full" : ""}`}>
            <div className="bg-white rounded-lg shadow-lg p-8 sticky top-4">
              <div className="space-y-6">
                {/* Header */}
                <div className="text-center border-b-2 border-purple-600 pb-6">
                  {company.logo && (
                    <img
                      src={company.logo}
                      alt="Logo"
                      className="h-16 mx-auto mb-4 object-contain"
                    />
                  )}
                  <h2 className="text-3xl font-bold text-purple-600 mb-2">
                    EMPLOYEE ONBOARDING DOCUMENT
                  </h2>
                  <p className="text-sm text-gray-600">{company.companyName || "Company Name"}</p>
                  <p className="text-xs text-gray-500">{company.companyAddress}</p>
                </div>

                {/* Welcome Section */}
                <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
                  <h3 className="text-lg font-semibold text-purple-800 mb-2">
                    🎉 Welcome Aboard!
                  </h3>
                  <p className="text-sm text-gray-700">{welcomeMessage}</p>
                </div>

                {/* Employee Info with Photo */}
                <div>
                  <h3 className="text-lg font-semibold mb-3 text-gray-800">
                    Employee Information
                  </h3>
                  <div className="flex gap-6">
                    {employee.photo && (
                      <div className="flex-shrink-0">
                        <img
                          src={employee.photo}
                          alt="Employee"
                          className="w-24 h-24 rounded-full object-cover border-4 border-purple-200"
                        />
                      </div>
                    )}
                    <div className="flex-1 grid grid-cols-2 gap-3 text-sm">
                      <div>
                        <span className="text-gray-600">Name:</span>
                        <p className="font-medium">{employee.name || "N/A"}</p>
                      </div>
                      <div>
                        <span className="text-gray-600">Employee ID:</span>
                        <p className="font-medium">{employee.employeeId || "N/A"}</p>
                      </div>
                      <div>
                        <span className="text-gray-600">Department:</span>
                        <p className="font-medium">{employee.department || "N/A"}</p>
                      </div>
                      <div>
                        <span className="text-gray-600">Designation:</span>
                        <p className="font-medium">{employee.designation || "N/A"}</p>
                      </div>
                      <div>
                        <span className="text-gray-600">Joining Date:</span>
                        <p className="font-medium">{employee.joiningDate || "N/A"}</p>
                      </div>
                      <div>
                        <span className="text-gray-600">Work Location:</span>
                        <p className="font-medium">{employee.workLocation || "N/A"}</p>
                      </div>
                      <div>
                        <span className="text-gray-600">Reporting Manager:</span>
                        <p className="font-medium">{employee.reportingManager || "N/A"}</p>
                      </div>
                      <div>
                        <span className="text-gray-600">Email:</span>
                        <p className="font-medium text-xs break-all">{employee.email || "N/A"}</p>
                      </div>
                    </div>
                  </div>
                </div>
                {/* Emergency Contact */}
                <div className="border-t pt-4">
                  <h3 className="text-lg font-semibold mb-3 text-gray-800">Emergency Contact</h3>
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div>
                      <span className="text-gray-600">Contact Person:</span>
                      <p className="font-medium">
                        {employee.emergencyContact || "Not provided"}
                      </p>
                    </div>
                    <div>
                      <span className="text-gray-600">Phone:</span>
                      <p className="font-medium">{employee.emergencyPhone || "Not provided"}</p>
                    </div>
                  </div>
                </div>

                {/* First Day Instructions */}
                <div className="border-t pt-4">
                  <h3 className="text-lg font-semibold mb-3 text-gray-800">
                    📋 First Day Instructions
                  </h3>
                  <p className="text-sm text-gray-700 bg-yellow-50 p-3 rounded border border-yellow-200">
                    {firstDayInstructions}
                  </p>
                </div>

                {/* Checklist Summary */}
                <div className="border-t pt-4">
                  <h3 className="text-lg font-semibold mb-3 text-gray-800">
                    Onboarding Progress ({completedTasks}/{totalTasks})
                  </h3>

                  {/* Progress by Category */}
                  <div className="space-y-2">
                    {[
                      ...new Set(checklist.map((item) => item.category)),
                    ].map((category) => {
                      const categoryTasks = checklist.filter((item) => item.category === category);
                      const categoryCompleted = categoryTasks.filter((item) => item.completed)
                        .length;
                      const categoryProgress = (categoryCompleted / categoryTasks.length) * 100;

                      return (
                        <div key={category} className="bg-gray-50 p-3 rounded">
                          <div className="flex justify-between items-center mb-2">
                            <span className="text-xs font-semibold text-gray-700">
                              {category}
                            </span>
                            <span className="text-xs text-gray-600">
                              {categoryCompleted}/{categoryTasks.length}
                            </span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-1.5">
                            <div
                              className="bg-purple-600 h-1.5 rounded-full"
                              style={{ width: `${categoryProgress}%` }}
                            ></div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* HR Contact */}
                <div className="border-t pt-4 bg-gray-50 p-4 rounded">
                  <h3 className="text-sm font-semibold mb-2 text-gray-800">
                    📞 HR Contact Information
                  </h3>
                  <div className="text-xs text-gray-600 space-y-1">
                    <p>
                      <strong>HR Manager:</strong> {company.hrName || "N/A"}
                    </p>
                    <p>
                      <strong>Email:</strong> {company.hrEmail || "N/A"}
                    </p>
                    <p>
                      <strong>Phone:</strong> {company.hrPhone || "N/A"}
                    </p>
                  </div>
                </div>

                {/* Signatures */}
                <div className="border-t pt-6 mt-6">
                  <div className="grid grid-cols-2 gap-8">
                    <div>
                      <p className="text-sm font-semibold mb-4">Employee Signature</p>
                      <div className="border-t border-gray-400 pt-2">
                        <p className="text-xs text-gray-500">Date: _____________</p>
                      </div>
                    </div>
                    <div>
                      <p className="text-sm font-semibold mb-4">HR Manager</p>
                      <div className="border-t border-gray-400 pt-2">
                        <p className="text-xs text-gray-500">Date: _____________</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Footer */}
                <div className="text-center text-xs text-gray-500 border-t pt-4">
                  <p>This is an official onboarding document</p>
                  <p>For any queries, contact HR at {company.hrEmail || "hr@company.com"}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    );
}
export default OnboardingDoc;