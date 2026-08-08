import { Slide } from "@/components/deck/slide";
import { PartTitle } from "@/components/deck/table";
import { PARTS, SLIDES } from "@/lib/deck";

/** The half-title page that opens each part, built from the contents manifest. */
export function PartDivider({ id, numeral }: { id: string; numeral: string }) {
  const part = PARTS.find((p) => p.numeral === numeral);
  if (!part) throw new Error(`Unknown part: ${numeral}`);
  const sections = SLIDES.filter(
    (s) => s.part === numeral && s.section !== null,
  ).map((s) => ({ section: s.section, title: s.title }));

  return (
    <Slide id={id} wide>
      <PartTitle
        numeral={part.numeral}
        title={part.title}
        blurb={part.blurb}
        sections={sections}
      />
    </Slide>
  );
}
