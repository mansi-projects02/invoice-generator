import React from "react";
import { Trash2, Plus } from "lucide-react";
import type { InvoiceItem } from "../../types/invoiceTypes";

interface Props {
  items: InvoiceItem[];
  setItems: (items: InvoiceItem[]) => void;
  currency: string;
}

const InvoiceItemsForm: React.FC<Props> = ({ items, setItems, currency }) => {
  const addItem = () => {
    setItems([
      ...items,
      {
        id: Date.now().toString(),
        name: "",
        description: "",
        quantity: 1,
        unitPrice: 0,
        taxPercent: 0,
      },
    ]);
  };

  const removeItem = (id: string) => {
    if (items.length > 1) {
      setItems(items.filter((item) => item.id !== id));
    }
  };

  const updateItem = (id: string, field: keyof InvoiceItem, value: any) => {
    setItems(
      items.map((item) => (item.id === id ? { ...item, [field]: value } : item))
    );
  };

  const calculateLineTotal = (item: InvoiceItem) => {
    const subtotal = item.quantity * item.unitPrice;
    const tax = (subtotal * item.taxPercent) / 100;
    return subtotal + tax;
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-xl font-semibold mb-4 text-gray-800">Invoice Items</h2>
      <div className="space-y-4">
        {items.map((item, index) => (
          <div key={item.id} className="border rounded-lg p-4 bg-gray-50">
            <div className="flex justify-between items-start mb-3">
              <span className="text-sm font-medium text-gray-700">Item {index + 1}</span>
              {items.length > 1 && (
                <button
                  onClick={() => removeItem(item.id)}
                  className="text-red-500 hover:text-red-700"
                  aria-label={`Remove item ${index + 1}`}
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>
            <div className="grid grid-cols-2 gap-3">
              <label htmlFor={`name-${item.id}`} className="sr-only">Item Name</label>
              <input
                id={`name-${item.id}`}
                type="text"
                placeholder="Item Name *"
                value={item.name}
                onChange={(e) => updateItem(item.id, "name", e.target.value)}
                className="col-span-2 px-3 py-2 border rounded-lg text-sm"
                required
              />
              <label htmlFor={`desc-${item.id}`} className="sr-only">Item Description</label>
              <input
                id={`desc-${item.id}`}
                type="text"
                placeholder="Description"
                value={item.description}
                onChange={(e) => updateItem(item.id, "description", e.target.value)}
                className="col-span-2 px-3 py-2 border rounded-lg text-sm"
              />
              <label htmlFor={`qty-${item.id}`} className="sr-only">Quantity</label>
              <input
                id={`qty-${item.id}`}
                type="number"
                placeholder="Qty"
                value={item.quantity}
                onChange={(e) =>
                  updateItem(item.id, "quantity", parseFloat(e.target.value) || 0)
                }
                className="px-3 py-2 border rounded-lg text-sm"
              />
              <label htmlFor={`price-${item.id}`} className="sr-only">Unit Price</label>
              <input
                id={`price-${item.id}`}
                type="number"
                placeholder="Unit Price"
                value={item.unitPrice}
                onChange={(e) =>
                  updateItem(item.id, "unitPrice", parseFloat(e.target.value) || 0)
                }
                className="px-3 py-2 border rounded-lg text-sm"
              />
              <label htmlFor={`tax-${item.id}`} className="sr-only">Tax Percentage</label>
              <input
                id={`tax-${item.id}`}
                type="number"
                placeholder="Tax %"
                value={item.taxPercent}
                onChange={(e) =>
                  updateItem(item.id, "taxPercent", parseFloat(e.target.value) || 0)
                }
                className="px-3 py-2 border rounded-lg text-sm"
              />
              <div className="px-3 py-2 bg-gray-100 rounded-lg text-sm font-medium flex items-center">
                Total: {currency}
                {calculateLineTotal(item).toFixed(2)}
              </div>
            </div>
          </div>
        ))}
        <button
          onClick={addItem}
          className="w-full py-2 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-blue-500 hover:text-blue-500 flex items-center justify-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Add Item
        </button>
      </div>
    </div>
  );
};

export default InvoiceItemsForm;