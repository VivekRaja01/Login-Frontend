import React from "react";

export default function MovieRow({ title }) {
  const movies = Array.from({ length: 10 }).map((_, i) => ({
    id: i,
    img: `https://picsum.photos/300/200?random=${i}`,
  }));

  return (
    <div>
      <h2 className="text-xl font-bold mb-3">{title}</h2>
      <div className="flex overflow-x-scroll space-x-3 scrollbar-hide">
        {movies.map((m) => (
          <img
            key={m.id}
            src={m.img}
            alt=""
            className="w-64 rounded-lg hover:scale-105 transition-transform duration-300"
          />
        ))}
      </div>
    </div>
  );
}
