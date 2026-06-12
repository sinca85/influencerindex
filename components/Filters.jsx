export default function Filters() {
  return (
    <div className="filters">
      <select className="filter" defaultValue="">
        <option value="">País</option>
        <option>Argentina</option>
        <option>Uruguay</option>
        <option>Chile</option>
      </select>
      <select className="filter" defaultValue="">
        <option value="">Provincia</option>
        <option>Entre Ríos</option>
        <option>Buenos Aires</option>
        <option>Córdoba</option>
        <option>Santa Fe</option>
      </select>
      <select className="filter" defaultValue="">
        <option value="">Categoría</option>
        <option>Gastronomía</option>
        <option>Fitness</option>
        <option>Moda</option>
        <option>Tecnología</option>
        <option>Gaming</option>
      </select>
      <select className="filter" defaultValue="">
        <option value="">Seguidores</option>
        <option>0 - 5K</option>
        <option>5K - 20K</option>
        <option>20K - 100K</option>
        <option>100K+</option>
      </select>
      <input className="filter" placeholder="Buscar creador..." />
    </div>
  );
}
