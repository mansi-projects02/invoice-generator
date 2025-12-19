// src/pages/LandingPage.tsx
import { Link } from "react-router-dom";
import { FileText, Quote, UserPlus, UserMinus, ArrowRight } from "lucide-react";

const LandingPage = () => {
  const features = [
    {
      icon: FileText,
      title: "Invoice Generator",
      description: "Create professional invoices with company logo, client details, and itemized billing",
      link: "/invoice",
      color: "bg-blue-600",
    },
    {
      icon: Quote,
      title: "Quotation Generator",
      description: "Generate detailed quotations for your clients with terms and conditions",
      link: "/quotation",
      color: "bg-green-600",
    },
    {
      icon: UserPlus,
      title: "Onboarding Document",
      description: "Create comprehensive onboarding documents for new employees",
      link: "/onboarding",
      color: "bg-purple-600",
    },
    {
      icon: UserMinus,
      title: "Offboarding Document",
      description: "Generate offboarding checklists and exit documentation",
      link: "/offboarding",
      color: "bg-red-600",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-blue-600 via-blue-700 to-blue-900 text-white py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Welcome to DocGen Pro
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-blue-100">
            Professional Document Generation Made Simple
          </p>
          <p className="text-lg text-blue-200 max-w-3xl mx-auto">
            Create invoices, quotations, and HR documents in seconds. Save time
            and maintain consistency across all your business documents.
          </p>
        </div>
      </div>

      {/* Features Grid */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">
          Choose Your Document Type
        </h2>
        <div className="grid md:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <Link
              key={index}
              to={feature.link}
              className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-200 hover:border-blue-500"
            >
              <div className="p-8">
                <div
                  className={`${feature.color} w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}
                >
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-3 text-gray-900">
                  {feature.title}
                </h3>
                <p className="text-gray-600 mb-4">{feature.description}</p>
                <div className="flex items-center text-blue-600 font-semibold group-hover:gap-3 transition-all">
                  Get Started <ArrowRight className="w-5 h-5 ml-2" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Features Section */}
      <div className="bg-gray-900 text-white py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Why DocGen Pro?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-blue-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold">⚡</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Fast & Easy</h3>
              <p className="text-gray-400">
                Generate professional documents in under 2 minutes
              </p>
            </div>
            <div className="text-center">
              <div className="bg-green-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold">💾</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Auto-Save</h3>
              <p className="text-gray-400">
                Your data is automatically saved locally
              </p>
            </div>
            <div className="text-center">
              <div className="bg-purple-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold">🖨️</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Print Ready</h3>
              <p className="text-gray-400">
                One-click print or download as PDF
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;