import { useParams } from "react-router-dom";
import { usePersonDetails } from "../hooks/usePersonDetails";
import { useFilmsStore } from "../store/filmsStore";
import { useStarshipsStore } from "../store/starshipsStore";

import ReactFlow, { Background, Controls } from "reactflow";
import "reactflow/dist/style.css";

export const PersonPage = () => {
  const { id } = useParams();
  const { person } = usePersonDetails(Number(id));

  const films = useFilmsStore((s) => s.films);
  const starships = useStarshipsStore((s) => s.starships);

  if (!person) return <p>Loading...</p>;

  // ==== Nodes ====
  const nodes = [
    {
      id: `person-${person.id}`,
      position: { x: 0, y: 0 },
      data: { label: person.name },
      type: "default",
    },

    ...person.films.map((filmId, index) => ({
      id: `film-${filmId}`,
      position: { x: -200 + index * 200, y: 150 },
      data: { label: films[filmId]?.title ?? "Loading..." },
      type: "default",
    })),

    ...person.starships.map((shipId, index) => ({
      id: `ship-${shipId}`,
      position: { x: -300 + index * 200, y: 300 },
      data: { label: starships[shipId]?.name ?? "Loading..." },
      type: "default",
    })),
  ];

  const edges = [
    // edges(character -> films)
    ...person.films.map((filmId) => ({
      id: `edge-person-${filmId}`,
      source: `person-${person.id}`,
      target: `film-${filmId}`,
      animated: true,
    })),

    // films → starships
    ...person.starships.flatMap((shipId) =>
      person.films.map((filmId) => ({
        id: `edge-${filmId}-${shipId}`,
        source: `film-${filmId}`,
        target: `ship-${shipId}`,
        animated: true,
      }))
    ),
  ];

  return (
    <div style={{ width: "100%", height: "100vh" }}>
      <ReactFlow nodes={nodes} edges={edges} fitView>
        <Background />
        <Controls />
      </ReactFlow>
    </div>
  );
};
