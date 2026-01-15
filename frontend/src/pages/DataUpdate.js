import React, { useEffect, useState } from "react";
import api from "../api/axios";
import { useNavigate, useParams } from "react-router-dom";

function DataUpdate() {
  const { id } = useParams();
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const [form, setForm] = useState({ name: "", kompaniya_raqami: "" });
  const [kg, setKg] = useState("");
  const [tonna, setTonna] = useState("");
  const [totalPrice, setTotalPrice] = useState(0);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);

  const calculate = (kgVal, tonVal) => {
    const k = parseFloat(kgVal) || 0;
    const t = parseFloat(tonVal) || 0;
    setTotalPrice(k * t);
  };

  useEffect(() => {
    if (!token || !id) return;

    const fetchOldData = async () => {
      try {
        const res = await api.get(`/data/detail/${id}/`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        const data = res.data;
        setForm({
          name: data.name || "",
          kompaniya_raqami: data.kompaniya_raqami || "",
        });
        setTonna(data.asfalt_miqdori || "");

        if (data.total_price && data.asfalt_miqdori) {
          const calculatedKg = data.total_price / data.asfalt_miqdori;
          setKg(calculatedKg.toFixed(2));
        }
        setTotalPrice(data.total_price || 0);
      } catch (error) {
        console.error("❌ Yuklashda xatolik:", error);
        alert("Ma'lumot topilmadi!");
        navigate("/");
      } finally {
        setLoading(false);
      }
    };

    fetchOldData();
  }, [id, token, navigate]);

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
    const payload = {
      name: form.name.trim(),
      kompaniya_raqami: form.kompaniya_raqami.toString(),
      asfalt_miqdori: parseFloat(tonna) || 0,
      total_price: parseFloat(totalPrice) || 0,
    };

    try {
      setUpdating(true);
      await api.put(`/data/update/${id}/`, payload, {
        headers: { Authorization: `Bearer ${token}` },
      });
      alert("✅ Yangilandi!");
      navigate("/");
    } catch (error) {
      alert("❌ Yangilashda xatolik yuz berdi!");
    } finally {
      setUpdating(false);
    }
  };

  if (loading) return <div style={styles.loading}>⏳ Yuklanmoqda...</div>;

  return (
    <div style={styles.container}>
      <div style={styles.card} className="fade-in">
        <h2 style={styles.title}>✏️ Tahrirlash</h2>
        <p style={styles.subtitle}>Ma'lumotlarni o'zgartiring</p>

        <form onSubmit={handleSubmit}>
          <label style={styles.label}>Zavod nomi</label>
          <input name="name" value={form.name} onChange={handleChange} required style={styles.input} />

          <label style={styles.label}>Kompaniya raqami</label>
          <input name="kompaniya_raqami" value={form.kompaniya_raqami} onChange={handleChange} required style={styles.input} />

          <div style={styles.row}>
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
            <button type="button" onClick={() => navigate("/")} style={styles.cancelBtn}>Bekor qilish</button>
            <button disabled={updating} type="submit" style={styles.submitBtn}>{updating ? "Saqlanmoqda..." : "Yangilash"}</button>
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
    borderRadius: "16px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.05)",
    border: "1px solid #e2e8f0",
  },
  title: { textAlign: "center", margin: "0 0 5px 0", color: "#1e293b" },
  subtitle: { textAlign: "center", margin: "0 0 25px 0", fontSize: "14px", color: "#64748b" },
  label: { display: "block", marginBottom: "6px", fontSize: "13px", fontWeight: "600", color: "#475569" },
  input: { width: "100%", padding: "12px", marginBottom: "15px", borderRadius: "10px", border: "1px solid #cbd5e1", boxSizing: "border-box", outline: "none" },
  row: { display: "flex", gap: "10px" },
  infoBox: { background: "#f8fafc", padding: "15px", borderRadius: "10px", display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px", border: "1px dashed #cbd5e1" },
  infoLabel: { fontWeight: "600", color: "#64748b" },
  infoValue: { fontWeight: "bold", color: "#2563eb", fontSize: "18px" },
  actions: { display: "flex", gap: "10px" },
  cancelBtn: { flex: 1, padding: "12px", borderRadius: "10px", border: "none", background: "#f1f5f9", color: "#64748b", cursor: "pointer", fontWeight: "600" },
  submitBtn: { flex: 1, padding: "12px", borderRadius: "10px", border: "none", background: "#4f46e5", color: "#fff", cursor: "pointer", fontWeight: "600" },
  loading: { textAlign: "center", padding: "100px", fontSize: "18px", color: "#64748b" },
};

export default DataUpdate;
