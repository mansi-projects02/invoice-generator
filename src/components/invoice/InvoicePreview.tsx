import React from "react";
import type { CompanyDetails, ClientDetails, InvoiceItem, InvoiceData } from "../../types/invoiceTypes";

interface InvoicePreviewProps {
  company: CompanyDetails;
  client: ClientDetails;
  items: InvoiceItem[];
  invoice: InvoiceData;
}

const InvoicePreview: React.FC<InvoicePreviewProps> = ({
  company,
  client,
  items,
  invoice,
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
    <div className="bg-white rounded-lg shadow-lg p-8 sticky top-4">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-start border-b-2 pb-6">
          <div>
            {company.logo && (
              <img src={company.logo} alt="Logo" className="h-16 mb-3 object-contain" />
            )}
            <h3 className="text-2xl font-bold text-gray-900">{company.name || "Company Name"}</h3>
            <p className="text-sm text-gray-600 whitespace-pre-line mt-1">{company.address}</p>
            <p className="text-sm text-gray-600">{company.phone}</p>
            <p className="text-sm text-gray-600">{company.email}</p>
            {company.gstin && <p className="text-sm text-gray-600">GSTIN: {company.gstin}</p>}
          </div>
          <div className="text-right">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">INVOICE</h2>
            <p className="text-sm text-gray-600">
              Invoice: <span className="font-semibold">{invoice.invoiceNumber}</span>
            </p>
            <p className="text-sm text-gray-600">Date: {invoice.invoiceDate}</p>
            <p className="text-sm text-gray-600">Due Date: {invoice.dueDate}</p>
            <p className="text-sm text-gray-600">Terms: {invoice.paymentTerms}</p>
          </div>
        </div>

        {/* Bill To */}
        <div>
          <h3 className="text-sm font-semibold text-gray-700 mb-2">BILL TO:</h3>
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
              <tr className="border-b-2 border-gray-900">
                <th className="text-left py-2 font-semibold">Item</th>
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
                    {invoice.currency}
                    {item.unitPrice.toFixed(2)}
                  </td>
                  <td className="text-right py-3">{item.taxPercent}%</td>
                  <td className="text-right py-3 font-medium">
                    {invoice.currency}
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
                {invoice.currency}
                {calculateSubtotal().toFixed(2)}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Tax:</span>
              <span className="font-medium">
                {invoice.currency}
                {calculateTotalTax().toFixed(2)}
              </span>
            </div>
            <div className="flex justify-between border-t-2 pt-2 text-lg font-bold">
              <span>TOTAL:</span>
              <span>
                {invoice.currency}
                {calculateTotal().toFixed(2)}
              </span>
            </div>
            <p className="text-xs text-gray-600 italic mt-2">
              {numberToWords(Math.floor(calculateTotal()))}{" "}
              {invoice.currency === "₹" ? "Rupees" : "Only"}
            </p>
          </div>
        </div>

        {/* Footer */}
        {(invoice.notes || invoice.terms) && (
          <div className="border-t pt-6 space-y-3">
            {invoice.notes && (
              <div>
                <h4 className="text-xs font-semibold text-gray-700 mb-1">NOTES:</h4>
                <p className="text-xs text-gray-600">{invoice.notes}</p>
              </div>
            )}
            {invoice.terms && (
              <div>
                <h4 className="text-xs font-semibold text-gray-700 mb-1">TERMS & CONDITIONS:</h4>
                <p className="text-xs text-gray-600">{invoice.terms}</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default InvoicePreview;