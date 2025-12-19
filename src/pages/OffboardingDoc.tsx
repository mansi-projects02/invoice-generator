import { useState, useEffect } from "react";
import { Printer, RotateCcw, User, Calendar } from "lucide-react";

interface EmployeeDetails {
  name: string;
  employeeId: string;
  department: string;
  designation: string;
  joiningDate: string;
  lastWorkingDate: string;
  reportingManager: string;
  email: string;
  phone: string;
}

interface CompanyInfo {
  companyName: string;
  hrName: string;
  hrEmail: string;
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

function OffboardingDoc() {
  const [employee, setEmployee] = useState<EmployeeDetails>({
    name: "",
    employeeId: "",
    department: "",
    designation: "",
    joiningDate: "",
    lastWorkingDate: "",
    reportingManager: "",
    email: "",
    phone: "",
  });

  const [company, setCompany] = useState<CompanyInfo>({
    companyName: "",
    hrName: "",
    hrEmail: "",
    companyAddress: "",
    logo: "",
  });

  const [reasonForLeaving, setReasonForLeaving] = useState("");
  const [feedbackComments, setFeedbackComments] = useState("");
  const [exitInterviewDate, setExitInterviewDate] = useState("");

  const [checklist, setChecklist] = useState<ChecklistItem[]>([
    {
      id: "1",
      category: "IT Department",
      task: "Return laptop/computer",
      completed: false,
      completedBy: "",
      completedDate: "",
    },
    {
      id: "2",
      category: "IT Department",
      task: "Return mobile phone (if company provided)",
      completed: false,
      completedBy: "",
      completedDate: "",
    },
    {
      id: "3",
      category: "IT Department",
      task: "Return access cards/keys",
      completed: false,
      completedBy: "",
      completedDate: "",
    },
    {
      id: "4",
      category: "IT Department",
      task: "Disable email account and system access",
      completed: false,
      completedBy: "",
      completedDate: "",
    },
    {
      id: "5",
      category: "HR Department",
      task: "Collect resignation letter",
      completed: false,
      completedBy: "",
      completedDate: "",
    },
    {
      id: "6",
      category: "HR Department",
      task: "Conduct exit interview",
      completed: false,
      completedBy: "",
      completedDate: "",
    },
    {
      id: "7",
      category: "HR Department",
      task: "Process final settlement",
      completed: false,
      completedBy: "",
      completedDate: "",
    },
    {
      id: "8",
      category: "HR Department",
      task: "Issue experience/relieving letter",
      completed: false,
      completedBy: "",
      completedDate: "",
    },
    {
      id: "9",
      category: "Finance Department",
      task: "Clear pending dues/advances",
      completed: false,
      completedBy: "",
      completedDate: "",
    },
    {
      id: "10",
      category: "Finance Department",
      task: "Process final salary payment",
      completed: false,
      completedBy: "",
      completedDate: "",
    },
    {
      id: "11",
      category: "Finance Department",
      task: "Update bank account details (if needed)",
      completed: false,
      completedBy: "",
      completedDate: "",
    },
    {
      id: "12",
      category: "Admin Department",
      task: "Return office documents/files",
      completed: false,
      completedBy: "",
      completedDate: "",
    },
    {
      id: "13",
      category: "Admin Department",
      task: "Handover work responsibilities",
      completed: false,
      completedBy: "",
      completedDate: "",
    },
    {
      id: "14",
      category: "Knowledge Transfer",
      task: "Complete knowledge transfer documentation",
      completed: false,
      completedBy: "",
      completedDate: "",
    },
    {
      id: "15",
      category: "Knowledge Transfer",
      task: "Train replacement/team members",
      completed: false,
      completedBy: "",
      completedDate: "",
    },
  ]);

  const [isPrintMode, setIsPrintMode] = useState(false);

  // Load from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("offboardingData");
    if (saved) {
      const data = JSON.parse(saved);
      if (data.employee) setEmployee(data.employee);
      if (data.company) setCompany(data.company);
      if (data.reasonForLeaving) setReasonForLeaving(data.reasonForLeaving);
      if (data.feedbackComments) setFeedbackComments(data.feedbackComments);
      if (data.exitInterviewDate) setExitInterviewDate(data.exitInterviewDate);
      if (data.checklist) setChecklist(data.checklist);
    }
  }, []);

  // Save to localStorage
  useEffect(() => {
    const data = {
      employee,
      company,
      reasonForLeaving,
      feedbackComments,
      exitInterviewDate,
      checklist,
    };
    localStorage.setItem("offboardingData", JSON.stringify(data));
  }, [employee, company, reasonForLeaving, feedbackComments, exitInterviewDate, checklist]);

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
        lastWorkingDate: "",
        reportingManager: "",
        email: "",
        phone: "",
      });
      setCompany({
        companyName: "",
        hrName: "",
        hrEmail: "",
        companyAddress: "",
        logo: "",
      });
      setReasonForLeaving("");
      setFeedbackComments("");
      setExitInterviewDate("");
      setChecklist(checklist.map((item) => ({ ...item, completed: false, completedBy: "", completedDate: "" })));
      localStorage.removeItem("offboardingData");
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
        <div className="no-print mb-6 text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Offboarding Document Generator
          </h1>
          <p className="text-gray-600">
            Create comprehensive employee exit documentation
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left Panel - Forms */}
          <div className={`space-y-6 ${isPrintMode ? "hidden" : ""}`}>
            {/* Company Details */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-semibold mb-4 text-gray-800">Company Details</h2>
              <div className="space-y-4">
                <input type="text" placeholder="Company Name *" aria-label="Company Name" value={company.companyName} onChange={(e) => setCompany({ ...company, companyName: e.target.value })} className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"/>
                <input type="text" placeholder="HR Manager Name" aria-label="HR Manager Name" value={company.hrName} onChange={(e) => setCompany({ ...company, hrName: e.target.value })} className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"/>
                <input type="email" placeholder="HR Email" aria-label="HR Email" value={company.hrEmail} onChange={(e) => setCompany({ ...company, hrEmail: e.target.value })} className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"/>
                <textarea placeholder="Company Address" aria-label="Message" value={company.companyAddress} onChange={(e) => setCompany({ ...company, companyAddress: e.target.value })} rows={3} className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"/>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-4">
                  {company.logo ? (
                    <div className="relative">
                      <img src={company.logo} alt="Logo" className="h-20 mx-auto object-contain" />
                      <button onClick={() => setCompany({ ...company, logo: "" })} className="absolute top-0 right-0 bg-red-500 text-white px-2 py-1 rounded text-xs" >
                        Remove
                      </button>
                    </div>
                  ) : (
                    <label className="flex flex-col items-center cursor-pointer">
                      <User className="w-8 h-8 text-gray-400 mb-2" />
                      <span className="text-sm text-gray-600">Upload Company Logo</span>
                      <input type="file" accept="image/*" onChange={handleLogoUpload} className="hidden"/>
                    </label>
                  )}
                </div>
              </div>
            </div>

            {/* Employee Details */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-semibold mb-4 text-gray-800">Employee Details</h2>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <input type="text" placeholder="Employee Name *" aria-label="Employee Name" value={employee.name} onChange={(e) => setEmployee({ ...employee, name: e.target.value })} className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent" required/>
                  <input type="text" placeholder="Employee ID *" aria-label="Employee ID" value={employee.employeeId} onChange={(e) => setEmployee({ ...employee, employeeId: e.target.value })} className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"/>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="Department"
                    value={employee.department}
                    aria-label="Department"
                    onChange={(e) => setEmployee({ ...employee, department: e.target.value })}
                    className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  />
                  <input
                    type="text"
                    placeholder="Designation"
                    value={employee.designation}
                    aria-label="Designation"
                    onChange={(e) => setEmployee({ ...employee, designation: e.target.value })}
                    className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-gray-600 mb-1">Joining Date</label>
                    <input
                      type="date"
                      value={employee.joiningDate}
                      aria-label="Your Field Name"
                      onChange={(e) => setEmployee({ ...employee, joiningDate: e.target.value })}
                      className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label htmlFor="L date" className="block text-sm text-gray-600 mb-1">Last Working Day</label>
                    <input
                      id="L date"
                      type="date"
                      value={employee.lastWorkingDate}
                      onChange={(e) =>
                        setEmployee({ ...employee, lastWorkingDate: e.target.value })
                      }
                      className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                    />
                  </div>
                </div>
                <input
                  type="text"
                  placeholder="Reporting Manager"
                  value={employee.reportingManager}
                  aria-label="Reporting Manager"
                  onChange={(e) =>
                    setEmployee({ ...employee, reportingManager: e.target.value })
                  }
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                />
                <div className="grid grid-cols-2 gap-4">
                  <input
                    type="email"
                    placeholder="Email"
                    value={employee.email}
                    aria-label="Email"
                    onChange={(e) => setEmployee({ ...employee, email: e.target.value })}
                    className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  />
                  <input
                    type="tel"
                    placeholder="Phone"
                    value={employee.phone}
                    aria-label="Employee Phone"
                    onChange={(e) => setEmployee({ ...employee, phone: e.target.value })}
                    className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  />
                </div>
              </div>
            </div>

            {/* Exit Details */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-semibold mb-4 text-gray-800">Exit Details</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Reason for Leaving
                  </label>
                  <select
                    value={reasonForLeaving}
                    onChange={(e) => setReasonForLeaving(e.target.value)}
                    aria-label="Select resignation reason"
                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  >
                    <option value="">Select reason</option>
                    <option>Better Opportunity</option>
                    <option>Higher Education</option>
                    <option>Personal Reasons</option>
                    <option>Relocation</option>
                    <option>Career Change</option>
                    <option>Health Issues</option>
                    <option>Retirement</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    <Calendar className="w-4 h-4" />
                    Exit Interview Date
                  </label>
                  <input
                    type="date"
                    value={exitInterviewDate}
                    aria-label="Exit Interview Date"
                    onChange={(e) => setExitInterviewDate(e.target.value)}
                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Feedback/Comments
                  </label>
                  <textarea
                    value={feedbackComments}
                    onChange={(e) => setFeedbackComments(e.target.value)}
                    rows={4}
                    placeholder="Any feedback or comments about the organization..."
                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  />
                </div>
              </div>
            </div>

            {/* Checklist */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold text-gray-800">Exit Checklist</h2>
                <div className="text-sm text-gray-600">
                  {completedTasks}/{totalTasks} completed
                </div>
              </div>

              {/* Progress Bar */}
              <div className="mb-6">
                <div className="w-full bg-gray-200 rounded-full h-2.5">
                  <div
                    className="bg-red-600 h-2.5 rounded-full transition-all duration-300"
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
                    className={`p-3 border rounded-lg ${
                      item.completed ? "bg-green-50 border-green-200" : "bg-white"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <input
                        type="checkbox"
                        checked={item.completed}
                        onChange={() => toggleChecklistItem(item.id)}
                        aria-label="Checklist completed"
                        className="mt-1 w-4 h-4 text-red-600 rounded focus:ring-red-500"
                      />
                      <div className="flex-1">
                        <div className="flex justify-between items-start">
                          <div>
                            <p
                              className={`text-sm font-medium ${
                                item.completed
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
                className="flex-1 bg-red-600 text-white py-3 rounded-lg hover:bg-red-700 flex items-center justify-center gap-2 font-medium"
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
                <div className="text-center border-b-2 border-red-600 pb-6">
                  {company.logo && (
                    <img src={company.logo} alt="Logo" className="h-16 mx-auto mb-4 object-contain" />
                  )}
                  <h2 className="text-3xl font-bold text-red-600 mb-2">
                    EMPLOYEE OFFBOARDING DOCUMENT
                  </h2>
                  <p className="text-sm text-gray-600">{company.companyName}</p>
                  <p className="text-xs text-gray-500">{company.companyAddress}</p>
                </div>

                {/* Employee Info */}
                <div>
                  <h3 className="text-lg font-semibold mb-3 text-gray-800">
                    Employee Information
                  </h3>
                  <div className="grid grid-cols-2 gap-3 text-sm">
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
                      <span className="text-gray-600">Last Working Day:</span>
                      <p className="font-medium">{employee.lastWorkingDate || "N/A"}</p>
                    </div>
                    <div>
                      <span className="text-gray-600">Reporting Manager:</span>
                      <p className="font-medium">{employee.reportingManager || "N/A"}</p>
                    </div>
                    <div>
                      <span className="text-gray-600">Email:</span>
                      <p className="font-medium">{employee.email || "N/A"}</p>
                    </div>
                  </div>
                </div>

                {/* Exit Details */}
                <div className="border-t pt-4">
                  <h3 className="text-lg font-semibold mb-3 text-gray-800">Exit Details</h3>
                  <div className="space-y-2 text-sm">
                    <div>
                      <span className="text-gray-600">Reason for Leaving:</span>
                      <p className="font-medium">{reasonForLeaving || "Not specified"}</p>
                    </div>
                    <div>
                      <span className="text-gray-600">Exit Interview Date:</span>
                      <p className="font-medium">{exitInterviewDate || "Not scheduled"}</p>
                    </div>
                    {feedbackComments && (
                      <div>
                        <span className="text-gray-600">Feedback:</span>
                        <p className="text-gray-700 mt-1">{feedbackComments}</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Checklist Summary */}
                <div className="border-t pt-4">
                  <h3 className="text-lg font-semibold mb-3 text-gray-800">
                    Exit Checklist ({completedTasks}/{totalTasks})
                  </h3>
                  <div className="space-y-2 max-h-64 overflow-y-auto">
                    {checklist.map((item) => (
                      <div
                        key={item.id}
                        className={`text-xs p-2 rounded ${
                          item.completed
                            ? "bg-green-100 text-green-800"
                            : "bg-gray-100 text-gray-600"
                        }`}
                      >
                        <div className="flex justify-between">
                          <span className="font-medium">{item.task}</span>
                          <span>{item.completed ? "✓" : "○"}</span>
                        </div>
                        {item.completed && item.completedBy && (
                          <p className="text-xs mt-1">
                            By: {item.completedBy} on {item.completedDate}
                          </p>
                        )}
                      </div>
                    ))}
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
                  <p>This is a computer-generated document</p>
                  <p>HR Contact: {company.hrEmail || "hr@company.com"}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default OffboardingDoc;