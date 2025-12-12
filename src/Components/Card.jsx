import React, { useState } from "react";

const Card = ({ image, title, description, link }) => {
  const [isHovered, setIsHovered] = useState(false);
  return (
    <>
      <div
        className="bg-white rounded-xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-2"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div className="relative overflow-hidden h-48">
          <img
            src={image}
            alt={title}
            className={`w-full h-full object-cover transition-transform duration-500 ${
              isHovered ? "scale-110" : "scale-100"
            }`}
          />
        </div>

        <div className="p-6">
          <h3 className="text-2xl font-bold text-gray-800 mb-3">{title}</h3>
          <p className="text-gray-600 mb-4 leading-relaxed">{description}</p>

          <button
            className={`w-full py-2 px-4 rounded-lg font-semibold transition-all duration-300 ${
              isHovered
                ? "bg-blue-600 text-white"
                : "bg-blue-500 text-white hover:bg-blue-600"
            }`}
          >
            Learn More
          </button>
        </div>
      </div>
    </>
  );
};

export default Card;
