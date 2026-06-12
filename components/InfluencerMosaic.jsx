"use client";

import { useEffect, useMemo, useRef, useState } from "react";

export default function InfluencerMosaic({ creators = [] }) {
  const canvasRef = useRef(null);

  const [canvasSize, setCanvasSize] = useState({ width: 0, height: 0 });
  const [country, setCountry] = useState("Todos");
  const [province, setProvince] = useState("Todos");
  const [category, setCategory] = useState("Todos");
const [selectedCreator, setSelectedCreator] = useState(null);

useEffect(() => {
    if (!canvasRef.current) return;

    const observer = new ResizeObserver(([entry]) => {
      const rect = entry.contentRect;

      setCanvasSize({
        width: rect.width,
        height: rect.height,
      });
    });

    observer.observe(canvasRef.current);

    return () => observer.disconnect();
  }, []);

  const countries = useMemo(
    () => ["Todos", ...new Set(creators.map((c) => c.country).filter(Boolean))],
    [creators]
  );

  const provinces = useMemo(() => {
    const base =
      country === "Todos"
        ? creators
        : creators.filter((creator) => creator.country === country);

    return ["Todos", ...new Set(base.map((c) => c.province).filter(Boolean))];
  }, [creators, country]);

  const categories = useMemo(
    () => ["Todos", ...new Set(creators.map((c) => c.category).filter(Boolean))],
    [creators]
  );

  const filteredCreators = useMemo(() => {
    return creators.filter((creator) => {
      const matchCountry = country === "Todos" || creator.country === country;
      const matchProvince =
        province === "Todos" || creator.province === province;
      const matchCategory =
        category === "Todos" || creator.category === category;

      return matchCountry && matchProvince && matchCategory;
    });
  }, [creators, country, province, category]);

  const maxFollowers = Math.max(
    ...filteredCreators.map((creator) => creator.followers || 0),
    1
  );

  const mosaicItems = useMemo(() => {
    return filteredCreators
      .map((creator) => {
        const followers = creator.followers || 0;
        const weight = followers / maxFollowers;

        let span = 1;
        if (weight > 0.78) span = 4;
        else if (weight > 0.48) span = 3;
        else if (weight > 0.18) span = 2;

        return {
          ...creator,
          span,
        };
      })
      .sort((a, b) => b.span - a.span || b.followers - a.followers);
  }, [filteredCreators, maxFollowers]);

  const totalGridUnits = useMemo(() => {
    return mosaicItems.reduce((acc, item) => acc + item.span * item.span, 0);
  }, [mosaicItems]);

  const cellSize = useMemo(() => {
    if (!canvasSize.width || !canvasSize.height || !totalGridUnits) return 32;

    const area = canvasSize.width * canvasSize.height;
    const idealCell = Math.sqrt(area / totalGridUnits);

    return Math.max(18, Math.floor(idealCell));
  }, [canvasSize, totalGridUnits]);

const getMainPlatform = (creator) => {
  const platforms = ["Instagram", "TikTok", "YouTube"];
  const text = creator.id || creator.name || "";
  const sum = text.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0);
  return platforms[sum % platforms.length];
};

const getPlatformIcon = (platform) => {
  if (platform === "TikTok") return "♪";
  if (platform === "YouTube") return "▶";
  if (platform === "Twitch") return "◧";
  return "◎";
};

  return (
    <main className="wallPage">
      <section className="wallToolbar">
        <div>
          <h1>Influencer Wall</h1>
          <p>
            Un mural visual de creadores según ubicación, categoría y seguidores.
          </p>
        </div>

        <div className="wallFilters">
          <select
            value={country}
            onChange={(e) => {
              setCountry(e.target.value);
              setProvince("Todos");
            }}
          >
            {countries.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>

          <select value={province} onChange={(e) => setProvince(e.target.value)}>
            {provinces.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>

          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            {categories.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </div>
      </section>

      <section
        ref={canvasRef}
        className="wallCanvas"
        style={{
          gridTemplateColumns: `repeat(auto-fill, minmax(${cellSize}px, 1fr))`,
          gridAutoRows: `${cellSize}px`,
        }}
      >
        {mosaicItems.map((creator) => (
          <article
            className="wallTile"
            key={creator.id}
            style={{
                gridColumn: `span ${creator.span}`,
                gridRow: `span ${creator.span}`,
            }}
            title={`${creator.name} · ${creator.followers.toLocaleString(
                "es-AR"
            )} seguidores`}
            onClick={() => setSelectedCreator(creator)}
            >
            <img src={creator.avatar} alt={creator.name} />

            <div className="wallTileOverlay">
            <strong>{creator.name}</strong>
            <span>
                <b className={`platformIcon platform${getMainPlatform(creator)}`}>
                {getPlatformIcon(getMainPlatform(creator))}
                </b>
                {creator.followers.toLocaleString("es-AR")}
            </span>
            </div>
          </article>
        ))}
      </section>
      {selectedCreator && (
        <div className="creatorModalBackdrop" onClick={() => setSelectedCreator(null)}>
            <div className="creatorModalCard" onClick={(e) => e.stopPropagation()}>
            <button
                className="creatorModalClose"
                onClick={() => setSelectedCreator(null)}
            >
                ×
            </button>

            <img
                className="creatorModalAvatar"
                src={selectedCreator.avatar}
                alt={selectedCreator.name}
            />

            <div className="creatorModalContent">
                <div className="creatorModalPlatform">
                <span
                    className={`platformIcon platform${getMainPlatform(selectedCreator)}`}
                >
                    {getPlatformIcon(getMainPlatform(selectedCreator))}
                </span>
                {getMainPlatform(selectedCreator)}
                </div>

                <h2>{selectedCreator.name}</h2>
                <p>{selectedCreator.handle}</p>

                <div className="creatorModalStats">
                <div>
                    <strong>{selectedCreator.followers.toLocaleString("es-AR")}</strong>
                    <span>seguidores</span>
                </div>

                <div>
                    <strong>{selectedCreator.engagement}%</strong>
                    <span>engagement</span>
                </div>

                <div>
                    <strong>{selectedCreator.category}</strong>
                    <span>categoría</span>
                </div>
                </div>

                <div className="creatorModalMeta">
                {selectedCreator.city}, {selectedCreator.province}
                </div>

                <button className="creatorModalAction">
                Ver perfil simulado
                </button>
            </div>
            </div>
        </div>
        )}
    </main>
  );
}