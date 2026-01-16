import React, { useState } from "react";
import { CiDollar } from "react-icons/ci";
import { FiSearch, FiEdit2, FiTrash2, FiChevronDown } from "react-icons/fi";
import { MdDelete } from "react-icons/md";
import { FaRegEdit } from "react-icons/fa";

function Content() {
  const [activeTab, setActiveTab] = useState("expenses");
  const [showForm, setShowForm] = useState(false);
  const [expense, setExpense] = useState([]);


  const [formData, setFormData] = useState({
    amount: "",
    description: "",
    category: "",
    date: "",
  });

  const addexpense = (e) => {
    e.preventDefault();

    if (!formData.amount || !formData.description) return;

    setExpense([...expense, formData]);
    setFormData({
      amount: "",
      description: "",
      category: "",
      date: "",
    });

    setShowForm(false);
  };
  const deletelist = (indexToDelete) => {
  setExpense(expense.filter((_, index) => index !== indexToDelete));
};
  return (
    <>
      <div className="grid grid-cols-4 gap-4 p-2 m-4">
        <div className="border rounded-xl p-4">
          <div className="flex justify-between items-center">
            <p className="text-sm text-gray-500">Total Expenses</p>
            <CiDollar />
          </div>
          <div className="mt-4">
            <p className="text-2xl font-semibold">$0.00</p>
          </div>
        </div>

        <div className="border rounded-xl p-4">
          <div className="flex justify-between items-center">
            <p className="text-sm text-gray-500">This Month</p>
            <CiDollar />
          </div>
          <div className="mt-4">
            <p className="text-2xl font-semibold">$0.00</p>
          </div>
        </div>

        <div className="border rounded-xl p-4">
          <div className="flex justify-between items-center">
            <p className="text-sm text-gray-500">Total Transactions</p>
            <CiDollar />
          </div>
          <div className="mt-4">
            <p className="text-2xl font-semibold">0</p>
          </div>
        </div>

        <div className="border rounded-xl p-4">
          <div className="flex justify-between items-center">
            <p className="text-sm text-gray-500">Categories</p>
            <CiDollar />
          </div>
          <div className="mt-4">
            <p className="text-2xl font-semibold">0</p>
          </div>
        </div>
      </div>

      <div className="flex justify-between items-center mt-4 px-4">
        <div className="flex gap-2 bg-gray-100 p-1 rounded-full">
          <button
            onClick={() => setActiveTab("expenses")}
            className={`px-6 py-2 text-sm rounded-full ${
              activeTab === "expenses" ? "bg-white shadow" : ""
            }`}
          >
            Expenses
          </button>
          <button
            onClick={() => setActiveTab("analytics")}
            className={`px-6 py-2 text-sm rounded-full ${
              activeTab === "analytics" ? "bg-white shadow" : ""
            }`}
          >
            Analytics
          </button>
        </div>

        <button
          onClick={() => setShowForm(true)}
          className="flex items-center gap-2 bg-black text-white px-4 py-2 rounded-lg"
        >
          + Add Expense
        </button>
      </div>
      {activeTab === "expenses" && (
        <div className="border rounded-2xl p-6 mt-6 mx-4">
          <h2 className="text-lg font-medium mb-4">Expense History</h2>
          <div className="flex gap-4 mb-10">
            <div className="flex items-center gap-2 bg-gray-100 px-4 py-3 rounded-xl flex-1">
              <FiSearch className="text-gray-400" />
              <input
                type="text"
                placeholder="Search expenses..."
                className="bg-transparent outline-none w-full text-sm"
              />
            </div>

            <select className="flex items-center gap-2 bg-gray-100 px-4 py-3 rounded-xl text-sm">
              <option>Select a category</option>
              <option>Healthcare</option>
              <option>Food & Dining</option>
              <option>Transportation</option>
              <option>Shopping</option>
              <option>Bills&utilities</option>
              <option>Healthcare</option>
              <option>Travel</option>
              <option>Education</option>
              <option>Personal Care</option>
              <option>Other</option>
            </select>
    

            <select className="flex items-center gap-2 bg-gray-100 px-4 py-3 rounded-xl text-sm">
              <option>Date</option>
              <option>Amount</option>
              <option>Category</option>
            </select>
          </div>
          {expense.length === 0 ? (
            <div className="text-center text-gray-500 py-16">
              No expenses recorded yet. Add your first expense to get started!
            </div>
          ) : (
            <table className="w-full text-left">
              <thead className="border-b">
                <tr className="text-sm text-gray-500">
                  <th>Date</th>
                  <th>Description</th>
                  <th>Category</th>
                  <th>Amount</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {expense.map((item, index) => (
                  <tr key={index} className="">
                    <td>{item.date}</td>
                    <td>{item.description}</td>
                    <td className=""> <div className="bg-green-400 w-30 rounded-lg p-1 flex items-center content-center">{item.category}</div></td>
                    <td className="font-semibold">${item.amount}</td>
                    <td>
                      <button onClick={()=>deletelist(index)} className="p-2 border mt-2 rounded-lg">
                        <MdDelete />
                      </button>
                      <button className="p-2 border ml-2 mt-2 rounded-lg" onClick={()=> edititem(item)}>
                        <FaRegEdit />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}

      {showForm && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-md">
            <h2 className="text-lg font-semibold mb-4">Add Expense</h2>

            <form className="space-y-4">
              <p className="font-bold">Amount($):</p>
              <input
                type="number"
                value={formData.amount}
                placeholder="0.00"
                onChange={(e) =>
                  setFormData({ ...formData, amount: e.target.value })
                }
                className="w-full border p-2 rounded-lg"
              />

              <input
                type="text"
                value={formData.description}
                placeholder="Enter Expense Description..."
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                className="w-full border p-2 rounded-lg"
              />

              <select
                value={formData.category}
                onChange={(e) =>
                  setFormData({ ...formData, category: e.target.value })
                }
                className="w-full border p-2 rounded-lg"
              >
                <option value="">Select a category</option>
                <option>Healthcare</option>
                <option>Food & Dining</option>
                <option>Transportation</option>
                <option>Shopping</option>
                <option>Bills&utilities</option>
                <option>Healthcare</option>
                <option>Travel</option>
                <option>Education</option>
                <option>Personal Care</option>
                <option>Other</option>
              </select>

              <input
                type="date"
                value={formData.date}
                onChange={(e) =>
                  setFormData({ ...formData, date: e.target.value })
                }
                className="w-full border p-2 rounded-lg"
              />

              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="px-4 py-2 border rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  onClick={addexpense}
                  className="px-4 py-2 bg-black text-white rounded-lg"
                >
                  Add
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
export default Content;
