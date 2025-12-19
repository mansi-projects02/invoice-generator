// src/components/QuotationPreview.tsx
import React from "react";
import type { CompanyDetails, ClientDetails, InvoiceItem, InvoiceData } from "../../types/invoiceTypes";
interface QuotationPreviewProps {
  company: CompanyDetails;
  client: ClientDetails;
  items: InvoiceItem[];
  quotation: InvoiceData;
}

const QuotationPreview: React.FC<QuotationPreviewProps> = ({
  company,
  client,
  items,
  quotation,
}) => {
  const calculateLineTotal = (item: InvoiceItem) => {
    const subtotal = item.quantity * item.unitPrice;
    const tax = (subtotal * item.taxPercent) / 100;
    return subtotal + tax;
  };

  const calculateSubtotal = () => {
    return items.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0);
  };

  const calculateTotalTax = () => {
    return items.reduce((sum, item) => {
      const subtotal = item.quantity * item.unitPrice;
      return sum + (subtotal * item.taxPercent) / 100;
    }, 0);
  };

  const calculateTotal = () => {
    return calculateSubtotal() + calculateTotalTax();
  };

  const numberToWords = (num: number): string => {
    const ones = ["", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine"];
    const teens = ["Ten", "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen", "Sixteen", "Seventeen", "Eighteen", "Nineteen"];
    const tens = ["", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"];

    if (num === 0) return "Zero";
    if (num < 10) return ones[num];
    if (num < 20) return teens[num - 10];
    if (num < 100) return tens[Math.floor(num / 10)] + (num % 10 ? " " + ones[num % 10] : "");
    if (num < 1000) return ones[Math.floor(num / 100)] + " Hundred" + (num % 100 ? " " + numberToWords(num % 100) : "");
    if (num < 100000) return numberToWords(Math.floor(num / 1000)) + " Thousand" + (num % 1000 ? " " + numberToWords(num % 1000) : "");
    return numberToWords(Math.floor(num / 100000)) + " Lakh" + (num % 100000 ? " " + numberToWords(num % 100000) : "");
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-4 sticky top-4 print-area">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-start border-b-2 border-[var(--primary-color)] pb-6">
          <div>
            {company.logo && (
              <img src={company.logo} alt="Logo" className="h-16 mb-3 object-contain" />
            )}
            <h2 className="text-2xl font-bold text-gray-900">{company.name || "Company Name"}</h2>
            <p className="text-sm text-gray-600 whitespace-pre-line mt-1">{company.address}</p>
            <p className="text-sm text-gray-600">{company.phone}</p>
            <p className="text-sm text-gray-600">{company.email}</p>
            {company.gstin && <p className="text-sm text-gray-600">GSTIN: {company.gstin}</p>}
          </div>
          <div className="text-right">
            <h3 className="text-3xl font-bold text-[var(--primary-color)] mb-2">QUOTATION</h3>
            <p className="text-sm text-gray-600">
              Quotation #: <span className="font-semibold">{quotation.invoiceNumber}</span>
            </p>
            <p className="text-sm text-gray-600">Date: {quotation.invoiceDate}</p>
            <p className="text-sm text-gray-600">Valid Until: {quotation.dueDate}</p>
            <p className="text-sm text-gray-600">Validity: {quotation.paymentTerms}</p>
          </div>
        </div>

        {/* Client Details */}
        <div>
          <h4 className="text-sm font-semibold text-gray-700 mb-2">QUOTATION FOR:</h4>
          <p className="font-semibold text-gray-900">{client.name || "Client Name"}</p>
          {client.company && <p className="text-sm text-gray-600">{client.company}</p>}
          <p className="text-sm text-gray-600 whitespace-pre-line">{client.address}</p>
          <p className="text-sm text-gray-600">{client.phone}</p>
          <p className="text-sm text-gray-600">{client.email}</p>
        </div>

        {/* Items Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b-2 border-[var(--primary-color)]">
                <th className="text-left py-2 font-semibold">Item/Service</th>
                <th className="text-center py-2 font-semibold">Qty</th>
                <th className="text-right py-2 font-semibold">Price</th>
                <th className="text-right py-2 font-semibold">Tax</th>
                <th className="text-right py-2 font-semibold">Total</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.id} className="border-b">
                  <td className="py-3">
                    <div className="font-medium">{item.name || "Item"}</div>
                    {item.description && <div className="text-xs text-gray-600">{item.description}</div>}
                  </td>
                  <td className="text-center py-3">{item.quantity}</td>
                  <td className="text-right py-3">
                    {quotation.currency}
                    {item.unitPrice.toFixed(2)}
                  </td>
                  <td className="text-right py-3">{item.taxPercent}%</td>
                  <td className="text-right py-3 font-medium">
                    {quotation.currency}
                    {calculateLineTotal(item).toFixed(2)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Totals */}
        <div className="flex justify-end">
          <div className="w-64 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Subtotal:</span>
              <span className="font-medium">
                {quotation.currency}
                {calculateSubtotal().toFixed(2)}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Tax:</span>
              <span className="font-medium">
                {quotation.currency}
                {calculateTotalTax().toFixed(2)}
              </span>
            </div>
            <div className="flex justify-between border-t-2 border-[var(--primary-color)] pt-2 text-lg font-bold">
              <span>TOTAL:</span>
              <span className="text-[var(--primary-color)] font-semibold">
                {quotation.currency}
                {calculateTotal().toFixed(2)}
              </span>
            </div>
            <p className="text-xs text-gray-600 italic mt-2">
              {numberToWords(Math.floor(calculateTotal()))}{" "}
              {quotation.currency === "₹" ? "Rupees" : "Only"}
            </p>
          </div>
        </div>

        {/* Footer */}
        {(quotation.notes || quotation.terms || quotation.description) && (
          <div className="border-t pt-6 space-y-3">
            {quotation.description && (
              <div>
                <h5 className="text-xs font-semibold text-gray-700 mb-1">DESCRIPTION:</h5>
                <p className="text-xs text-gray-600">{quotation.description}</p>
              </div>
            )}
            {quotation.notes && (
              <div>
                <h5 className="text-xs font-semibold text-gray-700 mb-1">NOTES:</h5>
                <p className="text-xs text-gray-600">{quotation.notes}</p>
              </div>
            )}
            {quotation.terms && (
              <div>
                <h5 className="text-xs font-semibold text-gray-700 mb-1">TERMS & CONDITIONS:</h5>
                <p className="text-xs text-gray-600">{quotation.terms}</p>
              </div>
            )}
          </div>
        )}

        {/* Signature Section */}
        <div className="border-t pt-6 mt-6">
          <div className="grid grid-cols-2 gap-8">
            <div>
              <p className="text-sm font-semibold mb-4 text-gray-700">Client Signature</p>
              <div className="border-t border-gray-400 pt-2">
                <p className="text-xs text-gray-500">Date: _____________</p>
              </div>
            </div>
            <div>
              <p className="text-sm font-semibold mb-4 text-gray-700">Authorized Signatory</p>
              <div className="border-t border-gray-400 pt-2">
                <p className="text-xs text-gray-500">Date: _____________</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuotationPreview;