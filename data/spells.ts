import type { Spell } from "@/components/spells/SpellCard";

export const spells: Spell[] = [
    {
        name: "Lumos",
        pronunciation: "LOO-mos",
        type: "Charm",
        description: "Creates a narrow beam of light from the tip of a wand.",
        effect: "Illuminates the surrounding darkness.",
    },
    {
        name: "Expecto Patronum",
        pronunciation: "ex-PEK-toh pa-TROH-num",
        type: "Charm",
        description:
            "Summons a powerful magical guardian known as a Patronus.",
        effect: "Conjures a protective Patronus.",
    },
    {
        name: "Expelliarmus",
        pronunciation: "ex-PEL-ee-AR-mus",
        type: "Charm",
        description:
            "A defensive spell designed to disarm an opponent.",
        effect: "Forces an opponent to release their wand.",
    },
    {
        name: "Wingardium Leviosa",
        pronunciation: "win-GAR-dee-um levi-OH-sa",
        type: "Charm",
        description: "Allows an object to be lifted and controlled through magic.",
        effect: "Makes an object levitate.",
    },
    {
        name: "Accio",
        pronunciation: "AK-ee-oh",
        type: "Charm",
        description: "Summons an object toward the caster.",
        effect: "Brings a chosen object directly to you.",
    },
    {
        name: "Stupefy",
        pronunciation: "STOO-puh-fy",
        type: "Charm",
        description: "A defensive spell capable of stunning an opponent.",
        effect: "Stuns the target.",
    },
    {
        name: "Protego",
        pronunciation: "pro-TAY-go",
        type: "Charm",
        description: "Creates a magical shield against incoming attacks.",
        effect: "Blocks or deflects magical attacks.",
    },
    {
        name: "Alohomora",
        pronunciation: "al-LOH-ho-MOR-ah",
        type: "Charm",
        description: "A magical charm traditionally used to unlock objects.",
        effect: "Unlocks doors and other locked objects.",
    },
    {
        name: "Nox",
        pronunciation: "NOCKS",
        type: "Charm",
        description: "A simple charm associated with extinguishing wand light.",
        effect: "Extinguishes the light created by Lumos.",
    },
];