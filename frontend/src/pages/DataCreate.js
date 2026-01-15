import React, { useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";

function DataCreate() {
  const [form, setForm] = useState({ name: "", kompaniya_raqami: "" });
  const [kg, setKg] = useState("");
  const [tonna, setTonna] = useState("");
  const [totalPrice, setTotalPrice] = useState(0);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const calculate = (kgVal, tonVal) => {
    const k = parseFloat(kgVal) || 0;
    const t = parseFloat(tonVal) || 0;
    setTotalPrice(k * t);
  };

  const handleKgChange = (e) => {
    const value = e.target.value;
    setKg(value);
    calculate(value, tonna);
  };

  const handleTonnaChange = (e) => {
    const value = e.target.value;
    setTonna(value);
    calculate(kg, value);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!token) {
      alert("Tizimga kirish muddati tugagan. Iltimos, qayta kiring.");
      navigate("/login");
      return;
    }

    const payload = {
      name: form.name.trim(),
      kompaniya_raqami: form.kompaniya_raqami.toString(),
      asfalt_miqdori: parseFloat(tonna) || 0,
      total_price: parseFloat(totalPrice) || 0,
    };

    try {
      setLoading(true);
      await api.post("/data/create/", payload, {
        headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      });
      alert("✅ Ma'lumot muvaffaqiyatli saqlandi!");
      navigate("/");
    } catch (err) {
      console.error("Xatolik tafsiloti:", err.response?.data);
      const errorMsg = err.response?.data ? JSON.stringify(err.response.data) : "Serverga ulanishda xatolik!";
      alert("❌ Saqlashda xatolik: " + errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card} className="fade-in">
        <h2 style={styles.title}>➕ Yangi qo‘shish</h2>

        <form onSubmit={handleSubmit}>
          <label style={styles.label}>Zavod nomi</label>
          <input name="name" value={form.name} onChange={handleChange} required style={styles.input} />

          <label style={styles.label}>Kompaniya raqami</label>
          <input name="kompaniya_raqami" value={form.kompaniya_raqami} onChange={handleChange} required style={styles.input} />

          <div style={{ display: "flex", gap: "10px" }}>
            <div style={{ flex: 1 }}>
              <label style={styles.label}>Kg</label>
              <input type="number" step="any" value={kg} onChange={handleKgChange} required style={styles.input} />
            </div>
            <div style={{ flex: 1 }}>
              <label style={styles.label}>Tonna</label>
              <input type="number" step="any" value={tonna} onChange={handleTonnaChange} required style={styles.input} />
            </div>
          </div>

          <div style={styles.infoBox}>
            <span style={styles.infoLabel}>📊 Umumiy hisob:</span>
            <span style={styles.infoValue}>{totalPrice.toLocaleString()}</span>
          </div>

          <div style={styles.actions}>
            <button type="button" onClick={() => navigate("/")} style={styles.cancelBtn}>
              Bekor qilish
            </button>
            <button disabled={loading} type="submit" style={styles.submitBtn}>
              {loading ? "Saqlanmoqda..." : "Saqlash"}
            </button>
          </div>
        </form>
      </div>

      {/* Fade-in animatsiya */}
      <style>
        {`
          .fade-in {
            opacity: 0;
            transform: translateY(10px);
            animation: fadeInUp 0.5s forwards;
          }
          @keyframes fadeInUp {
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
        `}
      </style>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    padding: "40px",
    background: "linear-gradient(135deg, #e0f2fe 0%, #fef9c3 100%)", // Orqa fon
    minHeight: "100vh",
    transition: "background 0.5s ease",
  },
  card: {
    width: "100%",
    maxWidth: "400px",
    padding: "25px",
    background: "#fff",
    borderRadius: "12px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
  },
  title: { textAlign: "center", marginBottom: "20px", color: "#111827" },
  label: { display: "block", marginBottom: "5px", fontSize: "14px", fontWeight: "600", color: "#374151" },
  input: { width: "100%", padding: "10px", marginBottom: "15px", borderRadius: "8px", border: "1px solid #d1d5db", boxSizing: "border-box" },
  infoBox: { background: "#eff6ff", padding: "15px", borderRadius: "10px", display: "flex", justifyContent: "space-between", marginBottom: "20px" },
  infoLabel: { fontWeight: "600", color: "#1e40af" },
  infoValue: { fontWeight: "bold", color: "#1e40af", fontSize: "18px" },
  actions: { display: "flex", gap: "10px" },
  cancelBtn: { flex: 1, padding: "12px", borderRadius: "8px", border: "none", background: "#e5e7eb", cursor: "pointer" },
  submitBtn: { flex: 1, padding: "12px", borderRadius: "8px", border: "none", background: "#2563eb", color: "#fff", cursor: "pointer", fontWeight: "bold" },
};

export default DataCreate;
