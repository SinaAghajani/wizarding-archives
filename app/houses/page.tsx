import HouseGrid from "@/components/houses/HouseGrid";
import SectionTitle from "@/components/ui/SectionTitle";
import { houses } from "@/data/houses";

export default function HousesPage() {
  return (
    <section className="min-h-screen bg-[#07060a] px-6 pb-24 pt-36 text-white sm:px-10 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          eyebrow="The Four Houses"
          title="Choose Your House"
          description="Four houses. Four legacies. Discover the values, traditions and personalities that define each magical house."
        />

        <div className="mt-16">
          <HouseGrid houses={houses} />
        </div>
      </div>
    </section>
  );
}
