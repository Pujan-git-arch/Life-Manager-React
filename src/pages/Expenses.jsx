import React, { useState, useEffect } from "react";
import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

export default function Expenses() {
  const [form, setForm] = useState({
    title: "",
    amount: "",
    category: "Other",
    date: "",
  });
  const [list, setList] = useState([]);
  const [editing, setEditing] = useState(null);
  const [budget, setBudget] = useState(
    () => Number(localStorage.getItem("lm_budget")) || 0
  ); // Store budget in localStorage
  const [filter, setFilter] = useState("all"); // all, thisMonth, lastMonth

  // Save budget in localStorage
  useEffect(() => {
    localStorage.setItem("lm_budget", budget);
  }, [budget]);

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const addOrUpdate = () => {
    if (!form.title || !form.amount) return;

    if (editing) {
      setList((prev) =>
        prev.map((item) =>
          item.id === editing
            ? { ...form, id: editing, amount: Number(form.amount) }
            : item
        )
      );
      setEditing(null);
    } else {
      setList((prev) => [
        ...prev,
        { ...form, id: Date.now(), amount: Number(form.amount) },
      ]);
    }

    setForm({ title: "", amount: "", category: "Other", date: "" });
  };

  const remove = (id) => setList((prev) => prev.filter((it) => it.id !== id));
  const edit = (item) => {
    setForm({
      title: item.title,
      amount: String(item.amount),
      category: item.category,
      date: item.date,
    });
    setEditing(item.id);
  };

  // Filter expenses by month
  const filteredList = list.filter((it) => {
    if (!it.date) return false;
    const itemDate = new Date(it.date);
    const now = new Date();

    if (filter === "thisMonth") {
      return (
        itemDate.getMonth() === now.getMonth() &&
        itemDate.getFullYear() === now.getFullYear()
      );
    }
    if (filter === "lastMonth") {
      const lastMonth = new Date(now.getFullYear(), now.getMonth() - 1);
      return (
        itemDate.getMonth() === lastMonth.getMonth() &&
        itemDate.getFullYear() === lastMonth.getFullYear()
      );
    }
    return true; // 'all'
  });

  const total = filteredList.reduce((sum, it) => sum + Number(it.amount), 0);
  const remaining = budget - total;

  const byCategory = filteredList.reduce((acc, it) => {
    acc[it.category] = (acc[it.category] || 0) + Number(it.amount);
    return acc;
  }, {});

  const pieData = {
    labels: Object.keys(byCategory),
    datasets: [
      {
        data: Object.values(byCategory),
        backgroundColor: [
          "#4f46e5",
          "#ef4444",
          "#f59e0b",
          "#10b981",
          "#3b82f6",
        ],
        borderWidth: 1,
      },
    ],
  };

  return (
    <div className="container">
      <div className="card">
        <h2>Expense Tracker</h2>

        {/* Budget input */}
        <div className="form-row" style={{ marginBottom: 12 }}>
          <input
            type="number"
            className="input"
            placeholder="Set your monthly budget"
            value={budget}
            onChange={(e) => setBudget(Number(e.target.value))}
          />
          <div style={{ padding: "10px 0" }}>Remaining: Rs {remaining}</div>
        </div>

        {/* Expense Form */}
        <div className="form-row">
          <input
            name="title"
            className="input"
            placeholder="Title"
            value={form.title}
            onChange={handle}
          />
          <input
            name="amount"
            className="input"
            placeholder="Amount"
            value={form.amount}
            onChange={handle}
          />
        </div>

        <div className="form-row">
          <select
            name="category"
            value={form.category}
            onChange={handle}
            className="input"
          >
            <option>Food</option>
            <option>Transport</option>
            <option>Shopping</option>
            <option>Rent</option>
            <option>Other</option>
          </select>
          <input
            type="date"
            name="date"
            className="input"
            value={form.date}
            onChange={handle}
          />
        </div>

        <div className="form-row">
          <button className="button" onClick={addOrUpdate}>
            {editing ? "Update" : "Add"}
          </button>
          {editing && (
            <button
              className="small-btn"
              onClick={() => {
                setEditing(null);
                setForm({ title: "", amount: "", category: "Other", date: "" });
              }}
            >
              Cancel
            </button>
          )}
        </div>

        {/* Filters */}
        <div className="flex" style={{ gap: 12, marginBottom: 12 }}>
          <button className="small-btn" onClick={() => setFilter("all")}>
            All
          </button>
          <button className="small-btn" onClick={() => setFilter("thisMonth")}>
            This Month
          </button>
          <button
            className="small-btn"
            onClick={() => setFilter("lastMonth")}
          >
            Last Month
          </button>
        </div>

        {/* Pie chart */}
        {Object.keys(byCategory).length > 0 && (
          <div style={{ maxWidth: 400, marginBottom: 12 }}>
            <Pie data={pieData} />
          </div>
        )}

        {/* Expense List */}
        <div>
          {filteredList.length === 0 ? (
            <p>No items</p>
          ) : (
            filteredList.map((it) => (
              <div
                key={it.id}
                className="flex card"
                style={{ alignItems: "center", marginBottom: 8 }}
              >
                <div style={{ flex: 1 }}>
                  <strong>{it.title}</strong>
                  <div style={{ fontSize: 13, color: "#6b7280" }}>
                    {it.category} • {it.date || "No date"}
                  </div>
                </div>
                <div style={{ marginRight: 12 }}>Rs {it.amount}</div>
                <button className="small-btn" onClick={() => edit(it)}>
                  Edit
                </button>
                <button className="small-btn" onClick={() => remove(it.id)}>
                  Delete
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
