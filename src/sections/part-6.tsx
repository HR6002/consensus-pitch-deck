import {
  Slide,
  Heading,
  Lede,
  Body,
  Em,
  Figure,
  Claim,
  DefList,
} from "@/components/deck/slide";
import { PartDivider } from "./part-divider";
import { LayerStack } from "@/components/viz/diagrams";
import { RevenueRamp } from "@/components/viz/charts";
import { EnterpriseDemo } from "@/components/demo/enterprise";
import { IndexTerminal } from "@/components/demo/index-terminal";

export function PartSix() {
  return (
    <>
      <PartDivider id="part-vi" numeral="VI" />
      <ThreeLayers />
      <DemoEnterprise />
      <DemoIndex />
      <Ramp />
    </>
  );
}

function ThreeLayers() {
  return (
    <Slide id="three-layers" wide>
      <Heading eyebrow="§ 6.1 — Structure">
        Three layers. Sequenced, not simultaneous.
      </Heading>
      <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
        <Figure
          n="6.1"
          frame={false}
          caption="Each layer is worthless without the one beneath it. Layer 3 has nothing to license without Layer 1's volume; Layer 2 cannot be differentiated without Layer 1's track records. The sequencing is not a roadmap preference — it is a dependency."
        >
          <LayerStack />
        </Figure>
        <div className="space-y-5">
          <DefList
            rows={[
              {
                k: "Layer 1 — Consumer",
                v: "Free, social, habitual. Monetised entirely by credit repurchase. Self-funding, and the only source of the population everything else is sold on.",
              },
              {
                k: "Layer 2 — Enterprise",
                v: "Private decision markets, per seat. The first real revenue line, and the fastest — sold on calibration that already exists rather than on a polling feature.",
              },
              {
                k: "Layer 3 — Data",
                v: "Calibration-weighted indices and licensed access. The largest and slowest, and the one that cannot be started early at any price.",
              },
            ]}
          />
          <Claim label="Sequencing discipline">
            Companies die trying to sell Layer 3 in year one. We will not have
            anything worth licensing until the corpus is large enough to weight,
            and saying so is not modesty — it is the reason the milestones in
            §7.4 are shaped the way they are.
          </Claim>
        </div>
      </div>
    </Slide>
  );
}

function DemoEnterprise() {
  return (
    <Slide id="demo-enterprise" wide align="top">
      <Heading eyebrow="§ 6.2 — Layer 2, live">
        The whole sales meeting is one toggle.
      </Heading>
      <div className="mb-6">
        <Lede>
          A company runs a private market on a launch date. One person one vote,
          it is comfortably fine. Weighted by who has been right before — on
          track records earned years before this company bought a seat — it is a{" "}
          <Em>coin flip that lands badly</Em>. We arrive with the second number.
        </Lede>
      </div>
      <EnterpriseDemo />
    </Slide>
  );
}

function DemoIndex() {
  return (
    <Slide id="demo-index" wide align="top">
      <Heading eyebrow="§ 6.3 — Layer 3, live">
        Not sentiment. Calibrated probability.
      </Heading>
      <div className="mb-6">
        <Lede>
          Social platforms already sell sentiment, and sentiment is a
          commodity — it tells you what people are saying today. These are
          probabilities: weighted by proven forecasters, marked against outcomes
          that resolved, delivered as a running series a fund or a newsroom can
          take a position on.
        </Lede>
      </div>
      <IndexTerminal />
    </Slide>
  );
}

function Ramp() {
  return (
    <Slide id="ramp" wide>
      <Heading eyebrow="§ 6.4 — The model">
        £94m ARR in year five, and the shape matters
        <br />
        more than the number.
      </Heading>
      <div className="grid gap-8 lg:grid-cols-[1.35fr_0.65fr] lg:items-center">
        <Figure
          n="6.2"
          caption="Illustrative five-year model. Layer 1 carries the first two years alone and never becomes the largest line. Layer 2 overtakes it in year four on seat expansion. Layer 3 contributes nothing until year three by design, because until then there is nothing honest to sell."
        >
          <RevenueRamp />
        </Figure>
        <div className="space-y-5">
          <Body>
            Two things to take from the shape. The consumer line is real revenue
            from month one, so the data collection is never a cost centre
            waiting on an enterprise deal to justify it.
          </Body>
          <Body>
            And the mix inverts. By year five the majority of revenue comes from
            the two layers that a competitor cannot enter without first spending
            three years running a consumer product they have no reason to
            believe will work.
          </Body>
          <p className="border-t border-line pt-3 font-serif text-[0.82rem] leading-[1.6] text-faint">
            Model, not forecast. Assumptions are in §5.2 and are driveable —
            push on them in the room.
          </p>
        </div>
      </div>
    </Slide>
  );
}
