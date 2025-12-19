import React, { useState } from "react";
import type { InvoiceData } from "../../types/invoiceTypes";
import "../../index.css"

interface Props {
  quotation: InvoiceData;
  setQuotation: (quotation: InvoiceData) => void;
}

const QuotationMetaForm: React.FC<Props> = ({ quotation, setQuotation }) => {

  const [primaryColor,setPrimaryColor] = useState(localStorage.getItem("primaryColor") || "#166534");

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-xl font-semibold mb-4 text-gray-800">Quotation Details</h2>
      <div className="grid grid-cols-2 gap-4">
        <div className="col-span-2">
          <label htmlFor="quotation-number" className="block text-sm font-medium text-gray-700 mb-1">
            Quotation Number
          </label>
          <input
            id="quotation-number"
            type="text"
            value={quotation.invoiceNumber}
            onChange={(e) => setQuotation({ ...quotation, invoiceNumber: e.target.value })}
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
          />
        </div>
        <div>
          <label htmlFor="quotation-date" className="block text-sm font-medium text-gray-700 mb-1">
            Quotation Date
          </label>
          <input
            id="quotation-date"
            type="date"
            value={quotation.invoiceDate}
            onChange={(e) => setQuotation({ ...quotation, invoiceDate: e.target.value })}
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
          />
        </div>
        <div>
          <label htmlFor="valid" className="block text-sm font-medium text-gray-700 mb-1">
            Valid Until
          </label>
          <input
            id="valid"
            type="date"
            value={quotation.dueDate}
            onChange={(e) => setQuotation({ ...quotation, dueDate: e.target.value })}
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
          />
        </div>
        <div>
          <label htmlFor="validity" className="block text-sm font-medium text-gray-700 mb-1">
            Validity Period
          </label>
          <select
            id="validity"
            value={quotation.paymentTerms}
            onChange={(e) => setQuotation({ ...quotation, paymentTerms: e.target.value })}
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
          >
            <option>Valid for 7 days</option>
            <option>Valid for 15 days</option>
            <option>Valid for 30 days</option>
            <option>Valid for 60 days</option>
            <option>Valid for 90 days</option>
          </select>
        </div>
        <div>
          <label htmlFor="currency" className="block text-sm font-medium text-gray-700 mb-1">Currency</label>
          <select
            id="currency"
            value={quotation.currency}
            onChange={(e) => setQuotation({ ...quotation, currency: e.target.value })}
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
          >
            <option>₹</option>
            <option>$</option>
            <option>€</option>
            <option>£</option>
          </select>
        </div>
        <div>
          <label htmlFor="valid" className="block text-sm font-medium text-gray-700 mb-1">
            Color Change
          </label>
          <input
            id="valid"
            type="color"
            value={primaryColor}
            onChange={(e) => { 
              const newColor = e.target.value; 
              setPrimaryColor(newColor); 
              localStorage.setItem("primaryColor", newColor);
              document.documentElement.style.setProperty( "--primary-color", newColor)}}
            className="w-full p-1 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
          />
        </div>
      </div>
    </div>
  );
};

export default QuotationMetaForm;