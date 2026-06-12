import Header from "@/components/Header";
import CreatorWall from "@/components/CreatorWall";
import CreatorGrid from "@/components/CreatorGrid";
import Filters from "@/components/Filters";
import { mockCreators } from "@/data/mockCreators";
import { getDb } from "@/lib/mongodb";

async function getCreators() {
  try {
    const db = await getDb();
    if (!db) return mockCreators;
    const creators = await db.collection("creators").find({}).sort({ followers: -1 }).limit(200).toArray();
    return creators.length ? creators.map((creator) => ({ ...creator, _id: String(creator._id) })) : mockCreators;
  } catch {
    return mockCreators;
  }
}

export default async function HomePage() {
  const creators = await getCreators();
  const totalFollowers = creators.reduce((acc, c) => acc + (c.followers || 0), 0);
  const cities = new Set(creators.map((c) => c.city)).size;

  return (
    <main className="page">
      <div className="shell">
        <Header />

        <section className="hero">
          <div>
            <h1>El índice local de creadores.</h1>
            <p>
              Influencer Index ordena creadores por ciudad, categoría, idioma y red social para que las marcas encuentren perfiles reales cerca de su mercado.
            </p>
            <div className="hero-actions">
              <a className="button primary" href="/login">Registrar perfil</a>
              <a className="button" href="#explorar">Explorar catálogo</a>
            </div>
            <div className="stats">
              <div className="stat"><b>{creators.length}</b><span>perfiles iniciales</span></div>
              <div className="stat"><b>{cities}</b><span>ciudades</span></div>
              <div className="stat"><b>{Math.round(totalFollowers / 1000)}K</b><span>seguidores combinados</span></div>
            </div>
          </div>
          <CreatorWall creators={creators} />
        </section>

        <section className="section" id="explorar">
          <div className="section-head">
            <div>
              <h2>Catálogo de creadores</h2>
              <p>Vista pública mock: los datos de contacto quedan bloqueados para marcas registradas.</p>
            </div>
          </div>
          <Filters />
          <CreatorGrid creators={creators} />
        </section>
      </div>
    </main>
  );
}
