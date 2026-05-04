import React, { useEffect, useState } from "react";
import Image1 from "../assets/09eeb480040652c3f21c44ef21cf1721.jpg";
import Image2 from "../assets/1ff0fafa4a92ecd72df56a4a20df775c.jpg";
import Image3 from "../assets/74aeb100a5c7d966e3016efb37b05875.jpg";

const displays = [
  { id: 1, title: "LTTA TALK", image: Image1, info: "SEASON 1" },
  { id: 2, title: "LTTA TALK", image: Image2, info: "SEASON 2" },
  { id: 3, title: "LTTA TALK", image: Image3, info: "SEASON 3" },
];

const Hero = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % displays.length);
    }, 6000);

    return () => clearInterval(interval);
  }, []);

  const current = displays[index];

  return (
    <div className="relative w-full h-screen">
      {/* Background Image */}
      <img
        src={current.image}
        alt={current.title}
        className="w-full h-screen object-cover transition-opacity duration-700"
      />

      {/* Overlay Text */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white bg-black/30">
        <h2
          className="text-4xl md:text-[150px] font-bold text-transparent"
          style={{ WebkitTextStroke: "2px white" }}
        >
          {current.title}
        </h2>
        <p className="text-xl mt-4 md:text-6xl md:mt-12 font-bold text-amber-400">{current.info}</p>
        <hr className="w-[100px] md:w-[300px] mt-2 h-0.5 border-none bg-amber-400 rounded" />
      </div>
    </div>
  );
};

export default Hero;
