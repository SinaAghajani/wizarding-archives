import SectionTitle from "@/components/ui/SectionTitle";
import SpellCaster from "@/components/spells/SpellCaster";
import { spells } from "@/data/spells";

export default function SpellsPage() {
  return (
    <section className="min-h-screen bg-[#07060a] px-6 pb-24 pt-36 text-white sm:px-10 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          eyebrow="The Art of Magic"
          title="Spellbook"
          description="Explore ancient charms and magical incantations. Choose a spell and cast it into the darkness."
        />

        <div className="mt-16">
          <SpellCaster spells={spells} />
        </div>
      </div>
    </section>
  );
}
