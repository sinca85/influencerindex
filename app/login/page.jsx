import Header from "@/components/Header";

export default function LoginPage() {
  return (
    <main className="page">
      <div className="shell">
        <Header />
        <section className="login-card">
          <h1>Crear perfil</h1>
          <p>
            Próximo paso: conectar OAuth real. Por ahora estos botones dejan preparada la interfaz y el flujo.
          </p>

          <div className="social-buttons">
            <button className="social-button">
              <span>Conectar YouTube</span>
              <strong>Solo lectura</strong>
            </button>
            <button className="social-button">
              <span>Conectar Instagram</span>
              <strong>Solo lectura</strong>
            </button>
            <button className="social-button">
              <span>Conectar TikTok</span>
              <strong>Solo lectura</strong>
            </button>
          </div>

          <p style={{ marginTop: 18 }}>
            Permisos esperados: identidad de cuenta, avatar, username, cantidad de seguidores y piezas públicas seleccionables. Nunca publicar, editar ni leer mensajes.
          </p>
        </section>
      </div>
    </main>
  );
}
