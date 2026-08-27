export interface Character {
    name: string;
    role: string;
    house: string;
    image: string;
    description: string;
}

export interface House {
    name: string;
    founder: string;
    traits: string[];
    image: string;
    color: string;
}

export interface Spell {
    name: string;
    pronunciation: string;
    type: string;
    description: string;
    effect: string;
}

export interface Location {
    name: string;
    category: string;
    description: string;
    image: string;
}

export interface Ingredient {
    id: string;
    name: string;
    icon: string;
    description: string;
}

export interface ArchiveEntry {
    title: string;
    subtitle: string;
    content: string;
    image?: string;
}

export interface Wand {
    wood: string;
    core: string;
    length: string;
    flexibility: string;
}