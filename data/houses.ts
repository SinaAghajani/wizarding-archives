import type { House } from "@/components/houses/HouseCard";

export const houses: House[] = [
    {
        name: "Gryffindor",
        founder: "Godric Gryffindor",
        traits: ["Courage", "Bravery", "Nerve", "Chivalry"],
        image: "/images/houses/gryffindor.jpg",
        color: "#b83a32",
    },
    {
        name: "Slytherin",
        founder: "Salazar Slytherin",
        traits: ["Ambition", "Cunning", "Leadership", "Resourcefulness"],
        image: "/images/houses/slytherin.jpg",
        color: "#6f9b76",
    },
    {
        name: "Ravenclaw",
        founder: "Rowena Ravenclaw",
        traits: ["Wisdom", "Creativity", "Learning", "Curiosity"],
        image: "/images/houses/ravenclaw.jpg",
        color: "#7d9fc2",
    },
    {
        name: "Hufflepuff",
        founder: "Helga Hufflepuff",
        traits: ["Loyalty", "Patience", "Fairness", "Dedication"],
        image: "/images/houses/hufflepuff.jpg",
        color: "#d3af4c",
    },
];