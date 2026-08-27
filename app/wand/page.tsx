import SectionTitle from "@/components/ui/SectionTitle";
import WandSelector from "@/components/wand/WandSelector";

export default function WandPage() {
  return (
    <section className="min-h-screen bg-[#07060a] px-6 pb-24 pt-36 text-white sm:px-10 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          eyebrow="The Wandmaker's Chamber"
          title="Choose Your Wand"
          description="The wand chooses the wizard. Explore different woods and magical cores to discover your perfect companion."
        />

        <div className="mt-16">
          <WandSelector />
        </div>
      </div>
    </section>
  );
}
