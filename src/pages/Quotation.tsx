// src/pages/Quotation.tsx
import { useState, useEffect } from "react";
import { Printer, RotateCcw } from "lucide-react";
import CompanyDetailsForm from "../components/CompanyDetailsForm";
import ClientDetailsForm from "../components/ClientDetailsForm";
import QuotationMetaForm from "../components/quotation/QuotationMetaForm";
import QuotationItemsForm from "../components/quotation/QuotationItemsForm";
import AdditionalInfoForm from "../components/AdditionalInfoForm";
import QuotationPreview from "../components/quotation/QuotationPreview";
import type {CompanyDetails,  ClientDetails,  InvoiceItem,  InvoiceData,} from "../types/invoiceTypes";

function Quotation() {
  const [company, setCompany] = useState<CompanyDetails>({
    name: "",
    address: "",
    phone: "",
    email: "",
    gstin: "",
    logo: "",
  });

  const [client, setClient] = useState<ClientDetails>({
    name: "",
    company: "",
    address: "",
    phone: "",
    email: "",
  });

  const [quotation, setQuotation] = useState<InvoiceData>({
    invoiceNumber: `QT-${Date.now().toString().slice(-6)}`,
    invoiceDate: new Date().toISOString().split("T")[0],
    dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
      .toISOString()
      .split("T")[0],
    paymentTerms: "Valid for 30 days",
    currency: "₹",
    description: "About our services",
    notes: "Thank you for considering our quotation!",
    terms: "This quotation is valid for 30 days from the date of issue.",
  });

  const [items, setItems] = useState<InvoiceItem[]>([
    {
      id: "1",
      name: "",
      description: "",
      quantity: 1,
      unitPrice: 0,
      taxPercent: 0,
    },
  ]);

  const [isPrintMode, setIsPrintMode] = useState(false);

  // Load from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("quotationData");
    if (saved) {
      const data = JSON.parse(saved);
      if (data.company) setCompany(data.company);
      if (data.client) setClient(data.client);
      if (data.quotation) setQuotation(data.quotation);
      if (data.items) setItems(data.items);
    }
  }, []);

  // Save to localStorage
  useEffect(() => {
    const data = { company, client, quotation, items };
    localStorage.setItem("quotationData", JSON.stringify(data));
  }, [company, client, quotation, items]);

  const resetForm = () => {
    if (confirm("Are you sure you want to reset all data?")) {
      setCompany({ name: "", address: "", phone: "", email: "", gstin: "", logo: "" });
      setClient({ name: "", company: "", address: "", phone: "", email: "" });
      setQuotation({
        invoiceNumber: `QT-${Date.now().toString().slice(-6)}`,
        invoiceDate: new Date().toISOString().split("T")[0],
        dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
          .toISOString()
          .split("T")[0],
        paymentTerms: "Valid for 30 days",
        currency: "₹",
        description: "About our services",
        notes: "Thank you for considering our quotation!",
        terms: "This quotation is valid for 30 days from the date of issue.",
      });
      setItems([
        { id: "1", name: "", description: "", quantity: 1, unitPrice: 0, taxPercent: 0 },
      ]);
      localStorage.removeItem("quotationData");
    }
  };

  const handlePrint = () => {
    setIsPrintMode(true);
    setTimeout(() => {
      window.print();
      setIsPrintMode(false);
    }, 100);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <style>{`
        @media print {
          body * { visibility: hidden; }
          .print-area, .print-area * { visibility: visible; }
          .print-area { position: absolute; left: 0; top: 0; width: 100%; box-shadow: none !important;}
          .no-print { display: none !important; }
        }
      `}</style>

      <div className={`max-w-7xl mx-auto ${isPrintMode ? "print-area" : ""}`}>
        {/* Header */}
        <div className="no-print mb-6 text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Quotation Generator</h1>
          <p className="text-gray-600">Create professional quotations in seconds</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left Panel - Form */}
          <div className={`space-y-6 ${isPrintMode ? "hidden" : ""}`}>
            <CompanyDetailsForm company={company} setCompany={setCompany} />
            <ClientDetailsForm client={client} setClient={setClient} />
            <QuotationMetaForm quotation={quotation} setQuotation={setQuotation} />
            <QuotationItemsForm items={items} setItems={setItems} currency={quotation.currency} />
            <AdditionalInfoForm invoice={quotation} setInvoice={setQuotation} />

            {/* Actions */}
            <div className="flex gap-4">
              <button
                onClick={handlePrint}
                className="flex-1 bg-green-700 text-white py-3 rounded-lg hover:bg-green-800 flex items-center justify-center gap-2 font-medium"
              >
                <Printer className="w-5 h-5" />
                Print / Download
              </button>
              <button
                onClick={resetForm}
                className="flex-1 bg-red-600 text-white py-3 rounded-lg hover:bg-red-700 flex items-center justify-center gap-2 font-medium"
              >
                <RotateCcw className="w-5 h-5" />
                Reset Form
              </button>
            </div>
          </div>

          {/* Right Panel - Quotation Preview */}
          <div className={`${isPrintMode ? "w-full" : ""}`}>
            <QuotationPreview 
              company={company} 
              client={client} 
              quotation={quotation} 
              items={items} 
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Quotation;