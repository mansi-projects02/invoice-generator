import { useEffect, useState } from "react";

import CompanyDetailsForm from "../components/CompanyDetailsForm";
import ClientDetailsForm from "../components/ClientDetailsForm";
import InvoiceMetaForm from "../components/invoice/InvoiceMetaForm";
import InvoiceItemsForm from "../components/invoice/InvoiceItemsForm";
import AdditionalInfoForm from "../components/AdditionalInfoForm";
import InvoicePreview from "../components/invoice/InvoicePreview";
import { Printer, RotateCcw } from "lucide-react";

import type { CompanyDetails, ClientDetails, InvoiceData, InvoiceItem } from "../types/invoiceTypes";

const InvoiceGenerator = () => {
  const [company, setCompany] = useState<CompanyDetails>({
    name: '',
    address: '',
    phone: '',
    email: '',
    gstin: '',
    logo: ''
  });

  const [client, setClient] = useState<ClientDetails>({
    name: '',
    company: '',
    address: '',
    phone: '',
    email: ''
  });

  const [invoice, setInvoice] = useState<InvoiceData>({
    invoiceNumber: `INV-${Date.now().toString().slice(-6)}`,
    invoiceDate: new Date().toISOString().split('T')[0],
    dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    paymentTerms: 'Net 7',
    description: "About our services",
    currency: '₹',
    notes: 'Thank you for your business!',
    terms: 'Payment due within 7 days'
  });

  const [items, setItems] = useState<InvoiceItem[]>([
    { id: '1', name: '', description: '', quantity: 1, unitPrice: 0, taxPercent: 0 }
  ]);

  const [isPrintMode, setIsPrintMode] = useState(false);

  // Load from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('invoiceData');
    if (saved) {
      const data = JSON.parse(saved);
      setCompany(data.company || company);
      setClient(data.client || client);
      setInvoice(data.invoice || invoice);
      setItems(data.items || items);
    }
  }, []);

  // Save to localStorage
  useEffect(() => {
    const data = { company, client, invoice, items };
    localStorage.setItem('invoiceData', JSON.stringify(data));
  }, [company, client, invoice, items]);

  const resetForm = () => {
    if (confirm('Are you sure you want to reset all data?')) {
      setCompany({ name: '', address: '', phone: '', email: '', gstin: '', logo: '' });
      setClient({ name: '', company: '', address: '', phone: '', email: '' });
      setInvoice({
        invoiceNumber: `INV-${Date.now().toString().slice(-6)}`,
        invoiceDate: new Date().toISOString().split('T')[0],
        dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        paymentTerms: 'Net 7',
        currency: '₹',
        description: "About our services",
        notes: 'Thank you for your business!',
        terms: 'Payment due within 7 days'
      });
      setItems([{ id: '1', name: '', description: '', quantity: 1, unitPrice: 0, taxPercent: 0 }]);
      localStorage.removeItem('invoiceData');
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
          .print-area { position: absolute; left: 0; top: 0; width: 100%; }
          .no-print { display: none !important; }
        }
      `}</style>

      <div className={`max-w-7xl mx-auto ${isPrintMode ? 'print-area' : ''}`}>
        {/* Header */}
        <div className="no-print mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2 text-center">Invoice Generator</h1>
          <p className="text-gray-600 text-center">Create professional invoices in seconds</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left Panel - Form */}
          <div className={`space-y-6 ${isPrintMode ? 'hidden' : ''}`}>
            <CompanyDetailsForm company={company} setCompany={setCompany} />
            <ClientDetailsForm client={client} setClient={setClient} />
            <InvoiceMetaForm invoice={invoice} setInvoice={setInvoice} />
            <InvoiceItemsForm items={items} setItems={setItems} currency={invoice.currency} />
            <AdditionalInfoForm invoice={invoice} setInvoice={setInvoice} />

            {/* Actions */}
            <div className="flex gap-4">
              <button
                onClick={handlePrint}
                className="flex-1 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 flex items-center justify-center gap-2 font-medium"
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

          {/* Right Panel - Invoice Preview */}
          <div className={`${isPrintMode ? 'w-full' : ''}`}>
            <InvoicePreview
              company={company}
              client={client}
              invoice={invoice}
              items={items}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default InvoiceGenerator;