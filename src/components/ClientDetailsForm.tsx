import React from "react";
import type { ClientDetails } from "../types/invoiceTypes";

interface Props {
  client: ClientDetails;
  setClient: (client: ClientDetails) => void;
}

const ClientDetailsForm: React.FC<Props> = ({ client, setClient }) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-xl font-semibold mb-4 text-gray-800">Client Details</h2>
      <div className="space-y-4">
        <input
          type="text"
          placeholder="Client Name *"
          value={client.name}
          onChange={(e) => setClient({ ...client, name: e.target.value })}
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          required
        />
        <input
          type="text"
          placeholder="Client Company (Optional)"
          value={client.company}
          onChange={(e) => setClient({ ...client, company: e.target.value })}
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
        <textarea
          placeholder="Client Address"
          value={client.address}
          onChange={(e) => setClient({ ...client, address: e.target.value })}
          rows={3}
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
        <input
          type="tel"
          placeholder="Client Phone"
          value={client.phone}
          onChange={(e) => setClient({ ...client, phone: e.target.value })}
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
        <input
          type="email"
          placeholder="Client Email"
          value={client.email}
          onChange={(e) => setClient({ ...client, email: e.target.value })}
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>
    </div>
  );
};

export default ClientDetailsForm;