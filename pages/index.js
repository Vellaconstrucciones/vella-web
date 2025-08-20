import Link from "next/link";

export default function Home() {
  return (
    <div style={{ backgroundColor: "#f3fdf3", minHeight: "100vh", padding: "2rem" }}>
      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h1 style={{ color: "#006400" }}>Vella Construcciones</h1>
        <nav>
          <Link href="/proyectos" style={{ marginLeft: "1rem", color: "#006400" }}>Nuestros Trabajos</Link>
        </nav>
      </header>
      <main style={{ marginTop: "2rem" }}>
        <h2 style={{ color: "#333" }}>Más de 40 años en el rubro</h2>
        <p>Especialistas en aberturas de aluminio, herrería de obras y montajes.</p>
      </main>

      <a href="https://wa.me/5493415554688?text=Hola,%20estoy%20interesado%20en" 
         target="_blank" 
         style={{ 
            position: "fixed", 
            bottom: "20px", 
            right: "20px", 
            backgroundColor: "white", 
            borderRadius: "50%", 
            border: "2px solid #25d366",
            padding: "12px"
         }}>
        <img src="/images/whatsapp.png" alt="WhatsApp" width="40" height="40" />
      </a>

      <a href="tel:+5493415618234" 
         style={{ 
            position: "fixed", 
            bottom: "90px", 
            right: "20px", 
            backgroundColor: "white", 
            border: "2px solid #006400",
            borderRadius: "50%", 
            padding: "12px" 
         }}>
        <img src="/images/phone.png" alt="Llamar" width="40" height="40" />
      </a>
    </div>
  );
}