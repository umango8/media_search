import React from "react";

const ResultCard = ({ item }) => {
  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition duration-300">
      
      {/* Media */}
      {item.type === "photo" && (
        <img
          src={item.src}
          alt={item.title || "image"}
          className="w-full h-48 object-cover"
        />
      )}

      {item.type === "video" && (
        <video
          src={item.src}
          autoPlay
          loop
          muted
          className="w-full h-48 object-cover"
        />
      )}

      {/* Title */}
      <div className="p-4">
        <h1 className="text-gray-800 font-semibold text-lg line-clamp-2">
          {item.title}
        </h1>
      </div>
    </div>
  );
};

export default ResultCard;
