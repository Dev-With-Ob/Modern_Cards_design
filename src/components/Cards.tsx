import React from "react";

const Card = () => {
  return (

      
      <div className="group relative w-full max-w-sm overflow-hidden rounded-2xl shadow-lg bg-white transition-all duration-500 hover:shadow-2xl">

        {/* Image */}
        <div className="overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
            alt="card"
            className="h-64 w-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
        </div>

        {/* Content */}
        <div className="p-6 transition-all duration-500 group-hover:-translate-y-2">
          
          <h2 className="text-xl font-bold text-gray-800 mb-2">
            Modern UI Card
          </h2>

          <p className="text-gray-600 text-sm mb-4">
            This is a clean and modern card component built using React and
            Tailwind CSS with smooth hover animations.
          </p>

          {/* Button */}
          <button className="px-4 py-2 rounded-lg bg-indigo-600 text-white text-sm font-medium transition-all duration-300 hover:bg-indigo-700 hover:scale-105">
            Learn More
          </button>

        </div>

        {/* Hover Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition duration-500"></div>

      </div>

  
  );
};

export default Card;
