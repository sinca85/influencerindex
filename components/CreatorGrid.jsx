import CreatorCard from "./CreatorCard";

export default function CreatorGrid({ creators }) {
  return (
    <div className="grid">
      {creators.map((creator) => (
        <CreatorCard key={creator.id} creator={creator} />
      ))}
    </div>
  );
}
