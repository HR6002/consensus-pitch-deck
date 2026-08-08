import { Nav } from "@/components/deck/nav";
import { Front } from "@/sections/front";
import { PartOne } from "@/sections/part-1";
import { PartTwo } from "@/sections/part-2";
import { PartThree } from "@/sections/part-3";
import { PartFour } from "@/sections/part-4";
import { PartFive } from "@/sections/part-5";
import { PartSix } from "@/sections/part-6";
import { PartSeven } from "@/sections/part-7";

export default function Deck() {
  return (
    <main>
      <Nav />
      <Front />
      <PartOne />
      <PartTwo />
      <PartThree />
      <PartFour />
      <PartFive />
      <PartSix />
      <PartSeven />
    </main>
  );
}
