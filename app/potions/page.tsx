import SectionTitle from "@/components/ui/SectionTitle";
import PotionLab from "@/components/potions/PotionLab";
import { ingredients } from "@/data/potions";

export default function PotionsPage() {
  return (
    <section className="min-h-screen bg-[#07060a] px-6 pb-24 pt-36 text-white sm:px-10 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          eyebrow="The Alchemist's Chamber"
          title="Potion Lab"
          description="Gather rare ingredients, experiment with magical combinations and brew something extraordinary."
        />

        <div className="mt-16">
          <PotionLab ingredients={ingredients} />
        </div>
      </div>
    </section>
  );
}
