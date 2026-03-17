import React from "react";
import Image from "next/image";

const Hero = () => {
  return (
    <div className="w-full px-4 sm:px-8 md:px-16 py-12 md:py-20 max-sm:pt-20">
      <div className="relative w-full aspect-video rounded-2xl overflow-hidden">
        <Image
          src="/Hero.png"
          alt="Hero Image"
          fill
          priority
          className="object-cover"
        />
      </div>
    </div>
  );
};

export default Hero;
