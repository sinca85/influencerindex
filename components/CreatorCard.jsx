import { formatFollowers } from "@/lib/format";

export default function CreatorCard({ creator }) {
  return (
    <article className="creator-card" id={creator.id}>
      <img src={creator.avatar} alt={creator.name} />
      <div className="creator-top">
        <div>
          <h3>{creator.name}</h3>
          <small>{creator.city}, {creator.country}</small>
        </div>
        <span className="tag">{formatFollowers(creator.followers)}</span>
      </div>

      <div className="tags">
        <span className="tag">{creator.category}</span>
        <span className="tag">Eng. {creator.engagement}%</span>
        {creator.acceptsBarter && <span className="tag">Canjes</span>}
        {creator.acceptsPaid && <span className="tag">Pago</span>}
      </div>

      <div className="locked">
        Contacto bloqueado · Registrate como marca para ver redes y datos de contacto.
      </div>
    </article>
  );
}
