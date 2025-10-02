import React from 'react';
import { ValueCard } from '../ui/ValueCard';
import innovationImg from '/public/innovation.png';
import integrityImg from '/public/integrity.png';
import excellenceImg from '/public/excellence.png';
import collaborationImg from '/public/collaboration.png';

export const CoreValuesSection: React.FC = () => {
  const values = [
    {
      title: "Innovation",
      description: "We embrace creativity and forward-thinking to deliver cutting-edge solutions.",
      image: innovationImg
    },
    {
      title: "Integrity",
      description: "Transparency and honesty are the cornerstones of our business practices.",
      image: integrityImg
    },
    {
      title: "Excellence",
      description: "We are committed to delivering quality in everything we do.",
      image: excellenceImg
    },
    {
      title: "Collaboration",
      description: "Working together with clients and partners to achieve shared goals.",
      image: collaborationImg
    }
  ];

  return (
    <section className="justify-center items-stretch z-0 flex w-full flex-col overflow-hidden bg-[#F2F4F3] pt-[60px] pb-[120px] px-20 max-md:max-w-full max-md:pb-[100px] max-md:px-5">
      <h2 className="text-center text-4xl font-bold leading-none bg-clip-text max-md:max-w-full">
        Our Core Values
      </h2>
      <div className="flex w-full items-center gap-[40px_60px] flex-wrap mt-[60px] max-md:max-w-full max-md:mt-10">
        {values.map((value, index) => (
          <ValueCard
            key={index}
            title={value.title}
            description={value.description}
            image={value.image}
          />
        ))}
      </div>
    </section>
  );
};
