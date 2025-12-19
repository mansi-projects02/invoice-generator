// src/components/CompanyDetailsForm.tsx
import React from "react";
import { Upload, X } from "lucide-react";
import type { CompanyDetails } from "../types/invoiceTypes";

interface Props {
  company: CompanyDetails;
  setCompany: (company: CompanyDetails) => void;
}

const CompanyDetailsForm: React.FC<Props> = ({ company, setCompany }) => {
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

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-xl font-semibold mb-4 text-gray-800">Company Details</h2>
      <div className="space-y-4">
        <input
          type="text"
          placeholder="Company Name *"
          value={company.name}
          onChange={(e) => setCompany({ ...company, name: e.target.value })}
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
        <textarea
          placeholder="Company Address"
          value={company.address}
          onChange={(e) => setCompany({ ...company, address: e.target.value })}
          rows={3}
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
        <input
          type="tel"
          placeholder="Phone Number"
          value={company.phone}
          onChange={(e) => setCompany({ ...company, phone: e.target.value })}
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
        <input
          type="email"
          placeholder="Email Address"
          value={company.email}
          onChange={(e) => setCompany({ ...company, email: e.target.value })}
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
        <input
          type="text"
          placeholder="GSTIN / Tax ID (Optional)"
          value={company.gstin}
          onChange={(e) => setCompany({ ...company, gstin: e.target.value })}
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
        
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-4">
          {company.logo ? (
            <div className="relative">
              <img src={company.logo} alt="Logo" className="h-24 mx-auto object-contain" />
              <button
                onClick={() => setCompany({ ...company, logo: "" })}
                className="absolute top-0 right-0 bg-red-500 text-white p-1 rounded-full hover:bg-red-600"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <label className="flex flex-col items-center cursor-pointer">
              <Upload className="w-8 h-8 text-gray-400 mb-2" />
              <span className="text-sm text-gray-600">Upload Company Logo</span>
              <input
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
  );
};

export default CompanyDetailsForm;