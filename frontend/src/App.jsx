import { useEffect, useState } from "react";
import axios from "axios";
import {
  Wallet, TrendingUp, TrendingDown, Plus,
  LayoutDashboard, ArrowLeftRight, BarChart3,
  Pencil, Trash2, X
} from "lucide-react";
import {
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend
} from "recharts";
import "./App.css";

const API_URL = "http://localhost:5000/api/transactions";
const COLORS = ["#6366f1", "#14b8a6", "#f59e0b", "#ec4899", "#0ea5e9", "#8b5cf6"];

function App() {
  const [transactions, setTransactions] = useState([]);
  const [activeTab, setActiveTab] = useState("Dashboard");
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const [form, setForm] = useState({
    title: "",
    amount: "",
    type: "expense",
    category: "Food",
    date: new Date().toISOString().slice(0, 10)
  });

  const fetchTransactions = async () => {
    try {
      const response = await axios.get(API_URL);
      setTransactions(response.data);
    } catch (error) {
      console.error(error);
      alert("Cannot connect to backend. Please check the server.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + Number(t.amount), 0);

  const expenses = transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + Number(t.amount), 0);

  const balance = income - expenses;

  const categoryData = Object.values(
    transactions
      .filter((t) => t.type === "expense")
      .reduce((result, t) => {
        const category = t.category || "Other";
        if (!result[category]) {
          result[category] = { name: category, value: 0 };
        }
        result[category].value += Number(t.amount);
        return result;
      }, {})
  );

  const filteredTransactions = transactions.filter((t) =>
    `${t.title} ${t.category} ${t.type}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const money = (amount) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0
    }).format(amount);

  const resetForm = () => {
    setForm({
      title: "",
      amount: "",
      type: "expense",
      category: "Food",
      date: new Date().toISOString().slice(0, 10)
    });
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.title.trim() || !form.amount || !form.category.trim()) {
      alert("Please fill in all fields.");
      return;
    }

    if (Number(form.amount) <= 0) {
      alert("Amount must be greater than zero.");
      return;
    }

    const data = {
      ...form,
      title: form.title.trim(),
      category: form.category.trim(),
      amount: Number(form.amount)
    };

    try {
      if (editingId) {
        await axios.put(`${API_URL}/${editingId}`, data);
        alert("Transaction updated successfully!");
      } else {
        await axios.post(API_URL, data);
        alert("Transaction added successfully!");
      }

      resetForm();
      await fetchTransactions();
    } catch (error) {
      alert(error.response?.data?.message || "Unable to save transaction.");
    }
  };

  const handleEdit = (t) => {
    setEditingId(t._id);
    setForm({
      title: t.title,
      amount: t.amount,
      type: t.type,
      category: t.category,
      date: t.date ? new Date(t.date).toISOString().slice(0, 10) : ""
    });
    setActiveTab("Transactions");
    window.scrollTo(0, 0);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this transaction?")) return;

    try {
      await axios.delete(`${API_URL}/${id}`);
      await fetchTransactions();
    } catch (error) {
      alert(error.response?.data?.message || "Unable to delete transaction.");
    }
  };

  const formatDate = (date) =>
    new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric"
    });

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-logo"><Wallet size={23} /></div>
          <span>SpendWise</span>
        </div>

        <p className="menu-label">WORKSPACE</p>

        <button
          className={`nav-item ${activeTab === "Dashboard" ? "active" : ""}`}
          onClick={() => setActiveTab("Dashboard")}
        >
          <LayoutDashboard size={19} /> Dashboard
        </button>

        <button
          className={`nav-item ${activeTab === "Transactions" ? "active" : ""}`}
          onClick={() => setActiveTab("Transactions")}
        >
          <ArrowLeftRight size={19} /> Transactions
        </button>

        <button
          className={`nav-item ${activeTab === "Analytics" ? "active" : ""}`}
          onClick={() => setActiveTab("Analytics")}
        >
          <BarChart3 size={19} /> Analytics
        </button>

        <div className="sidebar-footer">
          <div className="footer-icon"><Wallet size={18} /></div>
          <strong>Spend smarter.</strong>
          <p>Take control of your finances.</p>
          <small>SpendWise © 2026</small>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
  <div>
    <div className="welcome-banner">
      ✦ YOUR PERSONAL FINANCE DASHBOARD
    </div>
    <h1>{activeTab}</h1>
            <p>
  {activeTab === "Dashboard"
    ? "Track your income, expenses and balance at a glance."
    : activeTab === "Transactions"
    ? "Manage, edit and track all your transactions."
    : "Analyze your spending patterns and category-wise expenses."}
</p>
          </div>
          <div className="avatar">S</div>
        </header>

        {loading ? (
          <div className="panel">Loading your transactions...</div>
        ) : (
          <>
            <section className="summary-grid">
              <div className="summary-card balance-card">
                <div className="summary-heading">
                  <span>Total Balance</span>
                  <div className="summary-icon"><Wallet size={20} /></div>
                </div>
                <h2>{money(balance)}</h2>
                <p>Your available balance</p>
              </div>

              <div className="summary-card">
                <div className="summary-heading">
                  <span>Total Income</span>
                  <div className="summary-icon income-icon"><TrendingUp size={20} /></div>
                </div>
                <h2>{money(income)}</h2>
                <p>Money received</p>
              </div>

              <div className="summary-card">
                <div className="summary-heading">
                  <span>Total Expenses</span>
                  <div className="summary-icon expense-icon"><TrendingDown size={20} /></div>
                </div>
                <h2>{money(expenses)}</h2>
                <p>Money spent</p>
              </div>
            </section>

            {activeTab === "Dashboard" && (
              <section className="content-grid">
                <div className="panel">
                  <div className="panel-heading">
                    <div>
                      <h3>Recent Transactions</h3>
                      <p>Your latest financial activity</p>
                    </div>
                    <button className="text-button" onClick={() => setActiveTab("Transactions")}>
                      View all
                    </button>
                  </div>

                  {transactions.length === 0 ? (
                    <p className="empty-state">No transactions yet. Add your first one!</p>
                  ) : (
                    <div className="transaction-list">
                      {transactions.slice(0, 6).map((t) => (
                        <div className="transaction-row" key={t._id}>
                          <div className="transaction-left">
                            <div className={`transaction-symbol ${t.type}`}>
                              {t.type === "income" ? <TrendingUp size={18} /> : <TrendingDown size={18} />}
                            </div>
                            <div>
                              <strong>{t.title}</strong>
                              <p>{t.category} · {formatDate(t.date)}</p>
                            </div>
                          </div>
                          <strong className={t.type}>
                            {t.type === "income" ? "+" : "-"}{money(Number(t.amount))}
                          </strong>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="panel">
                  <div className="panel-heading">
                    <div>
                      <h3>Expense Breakdown</h3>
                      <p>Spending by category</p>
                    </div>
                  </div>
                  {categoryData.length === 0 ? (
                    <p className="empty-state">No expense data available.</p>
                  ) : (
                    <div className="chart-container">
                      <ResponsiveContainer width="100%" height={280}>
                        <PieChart>
                          <Pie data={categoryData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={85} paddingAngle={3}>
                            {categoryData.map((entry, index) => (
                              <Cell key={entry.name} fill={COLORS[index % COLORS.length]} />
                            ))}
                          </Pie>
                          <Tooltip formatter={(value) => money(value)} />
                          <Legend />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                  )}
                </div>
              </section>
            )}

            {activeTab === "Transactions" && (
              <section className="transactions-content">
                <div className="panel">
                  <div className="panel-heading">
                    <div>
                      <h3>{editingId ? "Edit Transaction" : "Add New Transaction"}</h3>
                      <p>Enter the details of your transaction</p>
                    </div>
                    {editingId && (
                      <button className="cancel-button" onClick={resetForm}>
                        <X size={16} /> Cancel
                      </button>
                    )}
                  </div>

                  <form className="transaction-form" onSubmit={handleSubmit}>
                    <div className="form-group">
                      <label>Title</label>
                      <input
                        value={form.title}
                        onChange={(e) => setForm({ ...form, title: e.target.value })}
                        placeholder="e.g. Monthly Salary"
                      />
                    </div>

                    <div className="form-group">
                      <label>Amount (₹)</label>
                      <input
                        type="number"
                        min="0.01"
                        step="0.01"
                        value={form.amount}
                        onChange={(e) => setForm({ ...form, amount: e.target.value })}
                        placeholder="Enter amount"
                      />
                    </div>

                    <div className="form-group">
                      <label>Transaction Type</label>
                      <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
                        <option value="expense">Expense</option>
                        <option value="income">Income</option>
                      </select>
                    </div>

                    <div className="form-group">
                      <label>Category</label>
                      <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                        <option>Food</option>
                        <option>Shopping</option>
                        <option>Transport</option>
                        <option>Entertainment</option>
                        <option>Salary</option>
                        <option>Education</option>
                        <option>Health</option>
                        <option>Bills</option>
                        <option>Other</option>
                      </select>
                    </div>

                    <div className="form-group">
                      <label>Date</label>
                      <input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
                    </div>

                    <button type="submit" className="primary-button">
                      <Plus size={18} /> {editingId ? "Update Transaction" : "Add Transaction"}
                    </button>
                  </form>
                </div>

                <div className="panel">
                  <div className="panel-heading">
                    <div>
                      <h3>All Transactions</h3>
                      <p>View and manage your records</p>
                    </div>
                    <input
                      className="search-input"
                      placeholder="Search..."
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                    />
                  </div>

                  {filteredTransactions.length === 0 ? (
                    <p className="empty-state">No matching transactions found.</p>
                  ) : (
                    <div className="transaction-list">
                      {filteredTransactions.map((t) => (
                        <div className="transaction-row" key={t._id}>
                          <div className="transaction-left">
                            <div className={`transaction-symbol ${t.type}`}>
                              {t.type === "income" ? <TrendingUp size={18} /> : <TrendingDown size={18} />}
                            </div>
                            <div>
                              <strong>{t.title}</strong>
                              <p>{t.category} · {formatDate(t.date)}</p>
                            </div>
                          </div>
                          <div className="transaction-actions">
                            <strong className={t.type}>
                              {t.type === "income" ? "+" : "-"}{money(Number(t.amount))}
                            </strong>
                            <button onClick={() => handleEdit(t)} title="Edit"><Pencil size={17} /></button>
                            <button onClick={() => handleDelete(t._id)} title="Delete"><Trash2 size={17} /></button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </section>
            )}

            {activeTab === "Analytics" && (
              <section className="panel analytics-panel">
                <div className="panel-heading">
                  <div>
                    <h3>Spending Analytics</h3>
                    <p>Understand where your money goes</p>
                  </div>
                </div>
                {categoryData.length === 0 ? (
                  <p className="empty-state">Add expenses to see your analytics.</p>
                ) : (
                  <div className="large-chart">
                    <ResponsiveContainer width="100%" height={380}>
                      <PieChart>
                        <Pie data={categoryData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={125} label>
                          {categoryData.map((entry, index) => (
                            <Cell key={entry.name} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip formatter={(value) => money(value)} />
                        <Legend />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                )}
              </section>
            )}
          </>
        )}
      </main>
    </div>
  );
}

export default App;