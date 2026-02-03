import React, { useState } from "react";
import { CiDollar } from "react-icons/ci";
import { FiCalendar } from "react-icons/fi";
import { HiOutlineReceiptTax } from "react-icons/hi";
import { BiCategory } from "react-icons/bi";
import { MdDelete } from "react-icons/md";
import { FaRegEdit } from "react-icons/fa";
import axios from "axios";

function Content() {
  const conn = async() => {
    try {
      const res = await axios.post(
        "http://localhost:8080/blog/create",
        object
      );
      console.log(res.data);
    } catch (error) {
      console.error(error);
    }
    
  };

  const [activeTab, setActiveTab] = useState("expenses");
  const [showForm, setShowForm] = useState(false);
  const [expense, setExpense] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  const [formData, setFormData] = useState({
    amount: "",
    description: "",
    category: "",
    date: "",
  });

  const addexpense = (e) => {
    e.preventDefault();
    if (!formData.amount || !formData.description) return;

    if (editIndex !== null) {
      const updated = [...expense];
      updated[editIndex] = formData;
      setExpense(updated);
      setEditIndex(null);
    } else {
      setExpense([...expense, formData]);
    }

    setFormData({
      amount: "",
      description: "",
      category: "",
      date: "",
    });

    setShowForm(false);
  };

  const deletelist = (index) => {
    setExpense(expense.filter((_, i) => i !== index));
  };

  const editExpense = (index) => {
    setFormData(expense[index]);
    setEditIndex(index);
    setShowForm(true);
  };

  const totalExpenses = expense.reduce(
    (sum, item) => sum + Number(item.amount),
    0
  );

  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();

  const thisMonthExpenses = expense
    .filter((item) => {
      if (!item.date) return false;
      const d = new Date(item.date);
      return (
        d.getMonth() === currentMonth && d.getFullYear() === currentYear
      );
    })
    .reduce((sum, item) => sum + Number(item.amount), 0);

  const totalTransactions = expense.length;

  const totalCategories = new Set(
    expense.map((item) => item.category).filter(Boolean)
  ).size;

  return (
    <>
      <div className="grid grid-cols-4 gap-4 p-2 m-4">
        <div className="border rounded-xl p-4">
          <div className="flex justify-between items-center">
            <p className="text-sm text-gray-500">Total Expenses</p>
            <CiDollar size={22} className="text-gray-400" />
          </div>
          <p className="text-2xl font-semibold mt-4">
            ${totalExpenses.toFixed(2)}
          </p>
        </div>

        <div className="border rounded-xl p-4">
          <div className="flex justify-between items-center">
            <p className="text-sm text-gray-500">This Month</p>
            <FiCalendar size={20} className="text-gray-400" />
          </div>
          <p className="text-2xl font-semibold mt-4">
            ${thisMonthExpenses.toFixed(2)}
          </p>
        </div>

        <div className="border rounded-xl p-4">
          <div className="flex justify-between items-center">
            <p className="text-sm text-gray-500">Total Transactions</p>
            <HiOutlineReceiptTax size={22} className="text-gray-400" />
          </div>
          <p className="text-2xl font-semibold mt-4">
            {totalTransactions}
          </p>
        </div>

        <div className="border rounded-xl p-4">
          <div className="flex justify-between items-center">
            <p className="text-sm text-gray-500">Categories</p>
            <BiCategory size={22} className="text-gray-400" />
          </div>
          <p className="text-2xl font-semibold mt-4">
            {totalCategories}
          </p>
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
          onClick={() => {
            setShowForm(true);
            setEditIndex(null);
          }}
          className="bg-black text-white px-4 py-2 rounded-lg"
        >
          + Add Expense
        </button>
      </div>
      {activeTab === "expenses" && (
        <div className="border rounded-2xl p-6 mt-6 mx-4">
          <h2 className="text-lg font-medium mb-4">Expense History</h2>

          {expense.length === 0 ? (
            <div className="text-center text-gray-500 py-16">
              No expenses recorded yet.
            </div>
          ) : (
            <table className="w-full border-collapse">
              <thead className="border-b text-sm text-gray-500">
                <tr>
                  <th className="text-left px-4 py-3">Date</th>
                  <th className="text-left px-4 py-3">Description</th>
                  <th className="text-left px-4 py-3">Category</th>
                  <th className="text-right px-4 py-3">Amount</th>
                  <th className="text-center px-4 py-3">Actions</th>
                </tr>
              </thead>

              <tbody>
                {expense.map((item, index) => (
                  <tr
                    key={index}
                    className="border-b last:border-b-0 hover:bg-gray-50"
                  >
                    <td className="px-4 py-3">{item.date}</td>
                    <td className="px-4 py-3">{item.description}</td>
                    <td className="px-4 py-3">
                      <span className="bg-green-400 text-white text-sm px-2 py-1 rounded-lg">
                        {item.category}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right font-semibold">
                      ${item.amount}
                    </td>
                    <td className="px-4 py-3 text-center">
                      <button
                        onClick={() => deletelist(index)}
                        className="p-2 border rounded-lg hover:bg-red-50"
                      >
                        <MdDelete />
                      </button>
                      <button
                        onClick={() => editExpense(index)}
                        className="p-2 border rounded-lg ml-2 hover:bg-gray-100"
                      >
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
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
          <div className="bg-white rounded-xl p-6 w-full max-w-md">
            <h2 className="text-lg font-semibold mb-4">
              {editIndex !== null ? "Edit Expense" : "Add Expense"}
            </h2>

            <form onSubmit={addexpense} className="space-y-4">
              <input
                type="number"
                placeholder="Amount"
                value={formData.amount}
                onChange={(e) =>
                  setFormData({ ...formData, amount: e.target.value })
                }
                className="w-full border p-2 rounded-lg"
              />

              <input
                type="text"
                placeholder="Description"
                value={formData.description}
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
                <option value="">Select category</option>
                <option>Food</option>
                <option>Transport</option>
                <option>Shopping</option>
                <option>Health</option>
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
                  className="border px-4 py-2 rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-black text-white px-4 py-2 rounded-lg"
                >
                  {editIndex !== null ? "Update" : "Add"}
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
