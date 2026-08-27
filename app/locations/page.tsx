import SectionTitle from "@/components/ui/SectionTitle";
import MagicMap from "@/components/locations/MagicMap";
import { locations } from "@/data/locations";

export default function LocationsPage() {
  return (
    <section className="min-h-screen bg-[#07060a] px-6 pb-24 pt-36 text-white sm:px-10 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          eyebrow="Beyond The Castle"
          title="Magical Locations"
          description="Journey through hidden streets, ancient forests, enchanted castles and places where magic has left its mark."
        />

        <div className="mt-16">
          <MagicMap locations={locations} />
        </div>
      </div>
    </section>
  );
}
