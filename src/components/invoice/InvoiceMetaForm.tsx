// src/components/InvoiceMetaForm.tsx
import React from "react";
import type { InvoiceData } from "../../types/invoiceTypes";

interface Props {
  invoice: InvoiceData;
  setInvoice: (invoice: InvoiceData) => void;
}

const InvoiceMetaForm: React.FC<Props> = ({ invoice, setInvoice }) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-xl font-semibold mb-4 text-gray-800">Invoice Details</h2>
      <div className="grid grid-cols-2 gap-4">
        <div className="col-span-2">
          <label htmlFor="invoiceNumber" className="block text-sm font-medium text-gray-700 mb-1">Invoice Number</label>
          <input
            id="invoiceNumber"
            type="text"
            value={invoice.invoiceNumber}
            onChange={(e) => setInvoice({ ...invoice, invoiceNumber: e.target.value })}
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        <div>
          <label htmlFor="invoiceDate" className="block text-sm font-medium text-gray-700 mb-1">Invoice Date</label>
          <input
            id="invoiceDate"
            type="date"
            value={invoice.invoiceDate}
            onChange={(e) => setInvoice({ ...invoice, invoiceDate: e.target.value })}
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        <div>
          <label htmlFor="dueDate" className="block text-sm font-medium text-gray-700 mb-1">Due Date</label>
          <input
            id="dueDate"
            type="date"
            value={invoice.dueDate}
            onChange={(e) => setInvoice({ ...invoice, dueDate: e.target.value })}
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        <div>
          <label htmlFor="paymentTerms" className="block text-sm font-medium text-gray-700 mb-1">Payment Terms</label>
          <select
            id="paymentTerms"
            value={invoice.paymentTerms}
            onChange={(e) => setInvoice({ ...invoice, paymentTerms: e.target.value })}
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option>Net 7</option>
            <option>Net 15</option>
            <option>Net 30</option>
            <option>Net 45</option>
            <option>Due on Receipt</option>
          </select>
        </div>
        <div>
          <label htmlFor="currency" className="block text-sm font-medium text-gray-700 mb-1">Currency</label>
          <select
            id="currency"
            value={invoice.currency}
            onChange={(e) => setInvoice({ ...invoice, currency: e.target.value })}
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option>₹</option>
            <option>$</option>
            <option>€</option>
            <option>£</option>
          </select>
        </div>
      </div>
    </div>
  );
};

export default InvoiceMetaForm;