import { avatarSize, formatFollowers } from "@/lib/format";

export default function CreatorWall({ creators }) {
  const sorted = [...creators].sort((a, b) => b.followers - a.followers);

  return (
    <div className="wall">
      <div className="wall-title">
        <span>Muro vivo de creadores</span>
        <span>El tamaño representa seguidores</span>
      </div>
      <div className="avatar-cloud">
        {sorted.map((creator) => {
          const size = avatarSize(creator.followers);
          return (
            <a
              href={`#${creator.id}`}
              className="avatar-card"
              key={creator.id}
              style={{ width: size, height: size }}
              title={`${creator.name} · ${formatFollowers(creator.followers)} seguidores`}
            >
              <img src={creator.avatar} alt={creator.name} />
              <span className="badge">{formatFollowers(creator.followers)}</span>
            </a>
          );
        })}
      </div>
    </div>
  );
}
