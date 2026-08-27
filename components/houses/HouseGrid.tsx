"use client";

import HouseCard, { House } from "./HouseCard";

interface HouseGridProps {
  houses: House[];
}

export default function HouseGrid({ houses }: HouseGridProps) {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
      {houses.map((house, index) => (
        <HouseCard key={house.name} house={house} index={index} />
      ))}
    </div>
  );
}
