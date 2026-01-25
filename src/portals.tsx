import { useState } from "react";

interface PortalProps {
  title: string;
  imageSrc: string;
  description: string;
}

function Portals({ title, imageSrc, description }: PortalProps) {
  const [showCard, setShowCard] = useState(false);

  return (
    <div onClick={() => setShowCard(true)}>
      {!showCard && (
        <div
          className="flex flex-col items-center space-y-4 cursor-pointer"
          onMouseEnter={() => setShowCard(true)}
        >
          <h2 className="text-xl font-bold text-wrap text-white">{title}</h2>
          <img
            src={imageSrc}
            alt="Cooper-Complex-2."
            className="w-50 h-50 rounded-full border-2 border-blue-500 shadow-2xl hover:scale-105 transition-transform duration-300 cursor-pointer"
          />
        </div>
      )}

      {showCard && (
        <div
          className="bg-white p-4 rounded-lg shadow-md  center cursor-pointer transition-all duration-500 ease-out h-90 w-75 opacity-100 scale-100"
          onClick={() => setShowCard(false)}
          onMouseLeave={() => setShowCard(false)}
        >
          <h2 className="text-xl font-bold text-wrap text-black">
            {title} Portal
          </h2>
          <img src={imageSrc} alt="Cooper-Complex-2." />
          <p className="font-semibold">{description}</p>
          <button className="mt-2 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">
            View Portal
          </button>
        </div>
      )}
    </div>
  );
}
export default Portals;
