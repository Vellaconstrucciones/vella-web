export default function Proyectos() {
  return (
    <div style={{ padding: "2rem", backgroundColor: "#f3fdf3", minHeight: "100vh" }}>
      <h1 style={{ color: "#006400", marginBottom: "2rem" }}>Nuestros Trabajos</h1>
      <div style={{ display: "grid", gap: "2rem" }}>
        <div style={{ border: "1px solid #ccc", borderRadius: "12px", overflow: "hidden", background: "white" }}>
          <img src="/images/projects/bauen136.jpg" alt="Bauen 136" style={{ width: "100%", height: "auto" }} />
          <p style={{ padding: "1rem" }}>📍 Bauen 136 – Córdoba 3537, Rosario, Santa Fe</p>
        </div>
      </div>
    </div>
  );
}