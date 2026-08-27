import SectionTitle from "@/components/ui/SectionTitle";
import ArchiveBook, {
  type ArchiveEntry,
} from "@/components/archives/ArchiveBook";

const archives: ArchiveEntry[] = [
  {
    title: "The Founding",
    subtitle: "Ancient History",
    content:
      "Four remarkable witches and wizards came together to establish a school where young magical minds could learn, grow and discover their potential.",
  },
  {
    title: "The Castle",
    subtitle: "Hogwarts",
    content:
      "Hidden beyond the reach of ordinary eyes, the ancient castle has stood for centuries, protecting generations of magical knowledge.",
  },
  {
    title: "The Marauders",
    subtitle: "A Secret Map",
    content:
      "Four friends created an enchanted map capable of revealing every corridor, passage and person within the castle.",
  },
  {
    title: "The Prophecy",
    subtitle: "Forgotten Records",
    content:
      "Among the oldest records lie fragments of prophecies whose meanings have influenced the fate of the magical world.",
  },
];

export default function ArchivesPage() {
  return (
    <section className="min-h-screen bg-[#07060a] px-6 pb-24 pt-36 text-white sm:px-10 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          eyebrow="Restricted Section"
          title="The Archives"
          description="Ancient records, forgotten stories and fragments of magical history preserved through the ages."
        />

        <div className="mt-16">
          <ArchiveBook entries={archives} />
        </div>
      </div>
    </section>
  );
}
