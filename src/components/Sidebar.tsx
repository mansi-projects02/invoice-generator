// src/components/Sidebar.tsx
import { NavLink } from "react-router-dom";
import { Home, FileText, Quote, UserPlus, UserMinus, Menu, X } from "lucide-react";

const Sidebar = ({ isOpen, setIsOpen }: { isOpen: boolean; setIsOpen: any }) => {

  const navItems = [
    { path: "/", icon: Home, label: "Home" },
    { path: "/invoice", icon: FileText, label: "Invoice Generator" },
    { path: "/quotation", icon: Quote, label: "Quotation" },
    { path: "/onboarding", icon: UserPlus, label: "Onboarding Document" },
    { path: "/offboarding", icon: UserMinus, label: "Offboarding Document" },
  ];

  return (
    <>
      {/* Mobile Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? "Close sidebar" : "Open sidebar"}
        className={`lg:hidden fixed top-4 z-50 bg-gray-900 text-white p-[0.4rem] rounded-lg ${isOpen ? "left-56" : "left-4"}`}
      >
        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 h-full bg-gray-900 text-white transition-transform duration-300 z-40 ${
          isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        } ${isOpen ? "w-64" : "lg:w-20"}`}
      >
        {/* Logo/Header */}
        <div className="p-6 border-b border-gray-700">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
              <FileText className="w-6 h-6" />
            </div>
            {isOpen && (
              <div>
                <h1 className="font-bold text-lg">DocGen Pro</h1>
                <p className="text-xs text-gray-400">Document Generator</p>
              </div>
            )}
          </div>
        </div>

        {/* Navigation */}
        <nav className="p-4 space-y-2">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                  isActive
                    ? "bg-blue-600 text-white"
                    : "text-gray-200 hover:text-white hover:bg-gray-800"
                }`
              }
            >
              <item.icon className="w-5 h-5 flex-shrink-0" />
              {isOpen && <span className="font-medium">{item.label}</span>}
            </NavLink>
          ))}
        </nav>

        {/* Footer */}
        {isOpen && (
          <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-700">
            <p className="text-xs text-white-700 text-center">
              © 2024 DocGen Pro
            </p>
          </div>
        )}

        {/* Collapse Button (Desktop) */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="hidden lg:flex absolute -right-3 top-6 bg-gray-900 border border-gray-700 text-white p-1 rounded-full hover:bg-gray-800"
          aria-label={isOpen ? "Collapse sidebar" : "Expand sidebar"}
        >
          {isOpen ? (
            <X className="w-4 h-4" />
          ) : (
            <Menu className="w-4 h-4" />
          )}
        </button>
      </aside>
    </>
  );
};

export default Sidebar;