export interface InvoiceItem {
  id: string;
  name: string;
  description: string;
  quantity: number;
  unitPrice: number;
  taxPercent: number;
}

export interface CompanyDetails {
  name: string;
  address: string;
  phone: string;
  email: string;
  gstin: string;
  logo: string;
}

export interface ClientDetails {
  name: string;
  company: string;
  address: string;
  phone: string;
  email: string;
}

export interface InvoiceData {
  invoiceNumber: string;
  invoiceDate: string;
  dueDate: string;
  paymentTerms: string;
  currency: string;
  description: string;
  notes: string;
  terms: string;
}

export interface InvoiceMeta {
  invoiceNumber: string;
  date: string;
  dueDate: string;
}
