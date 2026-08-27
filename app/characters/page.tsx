import CharacterGrid from "@/components/characters/CharacterGrid";
import SectionTitle from "@/components/ui/SectionTitle";
import { characters } from "@/data/characters";

export default function CharactersPage() {
  return (
    <section className="min-h-screen bg-[#07060a] px-6 pb-24 pt-36 text-white sm:px-10 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          eyebrow="The Wizarding World"
          title="Characters"
          description="Meet the witches, wizards and legendary figures whose stories shaped the magical world."
        />

        <div className="mt-16">
          <CharacterGrid characters={characters} />
        </div>
      </div>
    </section>
  );
}
