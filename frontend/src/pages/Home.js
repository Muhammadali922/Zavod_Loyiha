import React, { useEffect, useMemo, useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";

function Home() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [refresh, setRefresh] = useState(false);

  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const fetchData = async () => {
    if (!token) return;
    try {
      setLoading(true);
      const { data } = await api.get("/data/list/", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const result = Array.isArray(data) ? data : data.results || [];
      setItems(result);
    } catch (err) {
      if (err.response?.status === 401) {
        localStorage.removeItem("token");
        navigate("/login");
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!token) navigate("/login");
    fetchData();
  }, [refresh]);

  const filteredItems = useMemo(() => {
    return items.filter(
      (item) =>
        item.name?.toLowerCase().includes(search.toLowerCase()) ||
        String(item.kompaniya_raqami || "").includes(search)
    );
  }, [search, items]);

  const handleDelete = async (id) => {
    if (!window.confirm("O‘chirishga ishonchingiz komilmi?")) return;
    try {
      await api.delete(`/data/delete/${id}/`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setRefresh((prev) => !prev);
    } catch {
      alert("O‘chirishda xatolik!");
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return "";
    return new Date(dateString).toLocaleString("uz-UZ", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  if (loading)
    return <div style={styles.loading}>⏳ Yuklanmoqda...</div>;

  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <div>
          <h2 style={styles.title}>Ma'lumotlar paneli</h2>
          <p style={styles.subtitle}>{filteredItems.length} ta yozuv topildi</p>
        </div>
        <button
          onClick={() => navigate("/data/create/")}
          style={styles.addButton}
        >
          + Yangi qo‘shish
        </button>
      </div>

      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="🔍 Qidirish..."
        style={styles.search}
      />

      <div style={styles.grid}>
        {filteredItems.length ? (
          filteredItems.map((item) => (
            <div key={item.id} style={styles.card} className="fade-in">
              <div style={styles.cardTop}>
                <h3 style={styles.cardTitle}>{item.name}</h3>
                <span style={styles.badge}>ID: {item.id}</span>
              </div>

              <div style={styles.infoRow}>
                <p style={styles.label}>🏗 Asfalt miqdori:</p>
                <p style={styles.value}>{item.asfalt_miqdori}</p>
              </div>

              <div style={styles.infoRow}>
                <p style={styles.label}>🏢 Kompaniya raqami:</p>
                <p style={styles.value}>{item.kompaniya_raqami}</p>
              </div>

              <div style={styles.infoRow}>
                <p style={styles.label}>📊 Umumiy hisob:</p>
                <p style={styles.totalValue}>
                  {Number(item.total_price || 0).toLocaleString()}
                </p>
              </div>

              <p style={styles.date}>
                🗓 Yaratilgan: {formatDate(item.yaratilgan_sana)}
              </p>

              <div style={styles.actions}>
                <button
                  onClick={() => navigate(`/data/update/${item.id}/`)}
                  style={styles.editBtn}
                >
                  Tahrirlash
                </button>
                <button
                  onClick={() => handleDelete(item.id)}
                  style={styles.deleteBtn}
                >
                  O‘chirish
                </button>
              </div>
            </div>
          ))
        ) : (
          <div style={styles.empty}>Hech narsa topilmadi</div>
        )}
      </div>
      {/* Fade-in animatsiya uchun CSS */}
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
  page: {
    padding: "30px",
    background:
      "linear-gradient(135deg, #e0f2fe 0%, #fef9c3 100%)",
    minHeight: "100vh",
    fontFamily: "sans-serif",
    transition: "background 0.5s ease",
  },
  header: { display: "flex", justifyContent: "space-between", marginBottom: "20px" },
  title: { margin: 0, fontSize: "24px", color: "#1e293b" },
  subtitle: { color: "#64748b", fontSize: "13px" },
  addButton: {
    padding: "10px 20px",
    borderRadius: "8px",
    border: "none",
    background: "#4f46e5",
    color: "#fff",
    cursor: "pointer",
    fontWeight: "600",
    transition: "transform 0.2s",
  },
  search: {
    width: "100%",
    padding: "12px",
    marginBottom: "25px",
    borderRadius: "10px",
    border: "1px solid #cbd5e1",
    boxSizing: "border-box",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
    gap: "20px",
  },
  card: {
    background: "#fff",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 4px 6px -1px rgba(0,0,0,0.1)",
    border: "1px solid #e2e8f0",
    transition: "transform 0.2s, box-shadow 0.2s",
  },
  cardTop: { display: "flex", justifyContent: "space-between", marginBottom: "15px" },
  cardTitle: { margin: 0, fontSize: "17px", color: "#0f172a" },
  badge: {
    fontSize: "11px",
    background: "#f1f5f9",
    padding: "2px 6px",
    borderRadius: "4px",
    color: "#64748b",
  },
  infoRow: { display: "flex", justifyContent: "space-between", marginBottom: "8px" },
  label: { fontSize: "13px", color: "#64748b", margin: 0 },
  value: { fontSize: "13px", fontWeight: "600", color: "#334155", margin: 0 },
  totalValue: { fontSize: "14px", fontWeight: "700", color: "#2563eb", margin: 0 },
  date: { fontSize: "12px", color: "#94a3b8", marginTop: "15px", borderTop: "1px solid #f1f5f9", paddingTop: "10px" },
  actions: { display: "flex", gap: "8px", marginTop: "15px" },
  editBtn: {
    flex: 1,
    padding: "7px",
    borderRadius: "6px",
    border: "none",
    background: "#f0fdf4",
    color: "#16a34a",
    cursor: "pointer",
    fontWeight: "600",
    transition: "transform 0.2s",
  },
  deleteBtn: {
    flex: 1,
    padding: "7px",
    borderRadius: "6px",
    border: "none",
    background: "#fef2f2",
    color: "#dc2626",
    cursor: "pointer",
    fontWeight: "600",
    transition: "transform 0.2s",
  },
  loading: { textAlign: "center", marginTop: "50px" },
  empty: { textAlign: "center", gridColumn: "1/-1", color: "#64748b" },
};

export default Home;
