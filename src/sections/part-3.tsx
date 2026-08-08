import {
  Slide,
  Heading,
  Lede,
  Body,
  Em,
  Figure,
  Claim,
  Stat,
} from "@/components/deck/slide";
import { Matrix } from "@/components/deck/table";
import { PartDivider } from "./part-divider";
import { BreadthDepth, TamNest } from "@/components/viz/charts";

export function PartThree() {
  return (
    <>
      <PartDivider id="part-iii" numeral="III" />
      <Surveys />
      <Exchanges />
      <MatrixSlide />
      <Tam />
    </>
  );
}

function Surveys() {
  return (
    <Slide id="surveys">
      <Heading eyebrow="§ 3.1 — The incumbent">
        Market research is a $118bn industry
        <br />
        built on asking people who do not care.
      </Heading>
      <div className="grid gap-10 md:grid-cols-[1.05fr_0.95fr]">
        <div className="space-y-5">
          <Lede>
            The respondent is paid for the answer, not for the answer being
            right. Nobody tells them what happened. Nothing is scored. The same
            panel is sold to the next client next week, having learned nothing.
          </Lede>
          <Body>
            The structural problem is not sample quality or panel fatigue,
            though both are real and worsening. It is that a survey has{" "}
            <Em>no ground truth attached</Em>. There is no way, even in
            principle, to discover that the third respondent has been right about
            this category eleven times running — because nobody ever went back
            and checked.
          </Body>
          <Body>
            Consensus scores every participant against outcomes that actually
            happened, continuously, as a by-product of a game they are playing
            for fun. That is not a better survey. It is a different kind of
            object.
          </Body>
        </div>
        <div className="space-y-7">
          <Claim label="The asymmetry">
            A survey company can buy respondents tomorrow. It cannot buy eleven
            resolved outcomes those respondents were measured against, because
            the past has already happened and nobody was recording.
          </Claim>
          <div className="grid grid-cols-2 gap-x-8">
            <Stat value="1" label="Data points per respondent, per study" />
            <Stat
              value="2,914"
              label="Belief revisions in a single Consensus market"
              sub="From a market with 61 participants, open 26 days."
            />
          </div>
        </div>
      </div>
    </Slide>
  );
}

function Exchanges() {
  return (
    <Slide id="exchanges" wide>
      <Heading eyebrow="§ 3.2 — The adjacent">
        Everyone is fighting over the deep, narrow corner.
      </Heading>
      <div className="grid gap-8 lg:grid-cols-[1.35fr_0.65fr] lg:items-center">
        <Figure
          n="3.1"
          caption="The prediction-market fight of the last three years has been entirely on the left-hand edge: more liquidity, on the same forty questions, for the same anonymous professionals. Consensus is not competing there. It is occupying the quadrant that a payout rail makes structurally unreachable."
        >
          <BreadthDepth />
        </Figure>
        <div className="space-y-5">
          <Body>
            Polymarket and Kalshi are excellent businesses and poor comparables.
            Their moat is liquidity; their ceiling is the regulator; their data
            is an anonymous order book on questions that CNN was going to cover
            anyway.
          </Body>
          <Body>
            The instant money can come out, every question has to be defensible
            to a regulator, and the questions that make this dataset valuable —
            personal, local, organisational, thousands per week —{" "}
            <Em>are exactly the ones that never clear that bar</Em>.
          </Body>
          <Body>
            We gave up the cash-out. In exchange we got the whole right-hand side
            of this chart to ourselves.
          </Body>
        </div>
      </div>
    </Slide>
  );
}

function MatrixSlide() {
  return (
    <Slide id="matrix" wide>
      <Heading eyebrow="§ 3.3 — Position">
        Seven properties. Nobody else has more than four.
      </Heading>
      <Matrix
        columns={["Consensus", "Polymarket / Kalshi", "Metaculus", "Surveys", "Internal tools"]}
        rows={[
          { label: "Real, sized stakes", cells: [true, true, false, false, false] },
          {
            label: "Thousands of questions per week",
            cells: [true, false, false, true, false],
          },
          { label: "Named social graph on every position", cells: [true, false, false, false, "partial"] },
          { label: "Crowd-audited ground truth", cells: [true, false, "self-reported", false, false] },
          { label: "Stated reasoning tied to the stake", cells: [true, false, true, false, false] },
          { label: "Private / organisation layer", cells: [true, false, false, "panel", true] },
          { label: "No payout rail to regulate", cells: [true, false, true, true, true] },
          { label: "Pre-existing track record on day one", cells: [true, false, false, false, false] },
        ]}
      />
      <p className="mt-6 max-w-[76ch] font-serif text-[0.95rem] leading-[1.7] text-muted">
        The last row is the commercial one. Every other vendor selling a private
        prediction market arrives knowing nothing about the people in the room.
        We arrive already knowing which of them has been right.
      </p>
    </Slide>
  );
}

function Tam() {
  return (
    <Slide id="tam" wide>
      <Heading eyebrow="§ 3.4 — Size">
        We are not selling into a new budget line.
      </Heading>
      <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
        <Figure
          n="3.2"
          frame={false}
          caption="Illustrative sizing. TAM is global market research and decision-intelligence spend; SAM is the attitudinal and predictive share addressable as software rather than services; SOM is our own five-year model across three revenue layers."
        >
          <TamNest />
        </Figure>
        <div className="space-y-5">
          <Lede>
            The money already exists and is already being spent — badly — on
            surveys, panels, analyst subscriptions and internal polling tools
            that nobody trusts enough to act on.
          </Lede>
          <Body>
            A £40k annual research contract that produces one static answer per
            quarter is competing, on our side of the table, with a live
            probability that moves in front of the executive and shows its
            working. We do not have to invent demand for knowing what people
            think will happen. We have to be a better instrument for it, at a
            price that makes the incumbent look absurd.
          </Body>
          <Body>
            And underneath all of it sits a consumer product that pays for its
            own data collection — which is the part no research company has ever
            had, and the reason our marginal cost of a new data point is{" "}
            <Em>negative</Em>.
          </Body>
        </div>
      </div>
    </Slide>
  );
}
