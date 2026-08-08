import {
  Slide,
  Heading,
  Lede,
  Body,
  Em,
  Figure,
  Claim,
  NumberedList,
  Stat,
} from "@/components/deck/slide";
import { PartDivider } from "./part-divider";
import { SensorDiagram } from "@/components/viz/diagrams";
import { CalibrationPlot, CompoundingCurve } from "@/components/viz/charts";
import { RecordAnatomy } from "@/components/demo/record";

export function PartFour() {
  return (
    <>
      <PartDivider id="part-iv" numeral="IV" />
      <Sensor />
      <Record />
      <Layers />
      <Compounding />
      <Calibration />
      <Unscrapable />
    </>
  );
}

function Sensor() {
  return (
    <Slide id="sensor" wide>
      <Heading eyebrow="§ 4.1 — The thesis, mechanically">
        The app is the sensor. The dataset is the business.
      </Heading>
      <Figure
        n="4.1"
        frame={false}
        caption="Left: six things a person does because they are enjoying themselves. Right: six things those actions deposit, none of which the person is thinking about. Nothing on the right requires the user to co-operate with research — which is why this instrument does not decay the way panels do."
      >
        <SensorDiagram />
      </Figure>
      <div className="mt-6 grid gap-10 md:grid-cols-2">
        <Body>
          Consumer products that accidentally produce industrial-grade data are
          the most valuable pattern in software. Search queries became the
          advertising industry. Ratings became the credit bureau. Card swipes
          became consumer spending panels. In every case the user was doing
          something for their own reasons and the measurement was free.
        </Body>
        <Claim label="The pattern">
          The company that owns the measurement instrument for a category ends up
          worth more than everyone measured by it. We are building the
          instrument for expectation.
        </Claim>
      </div>
    </Slide>
  );
}

function Record() {
  return (
    <Slide id="record" wide align="top">
      <Heading eyebrow="§ 4.2 — The artifact">
        &ldquo;The data&rdquo; is a vague word. Here is a row of it.
      </Heading>
      <div className="mb-6">
        <Lede>
          One market, closed and resolved. Open any field. This is what a single
          evening of four friends arguing about a launch date leaves behind — and
          the product generated all of it without anybody being asked a research
          question.
        </Lede>
      </div>
      <RecordAnatomy />
    </Slide>
  );
}

function Layers() {
  return (
    <Slide id="layers">
      <Heading eyebrow="§ 4.3 — Composition">
        Six layers of signal, all of them live today.
      </Heading>
      <NumberedList
        items={[
          {
            term: "Probability as a time-series, not a value",
            body: "Every outcome carries the full path of the crowd's belief, at revision granularity. This is the field that cannot be reconstructed later at any price.",
          },
          {
            term: "Conviction, in units",
            body: "Positions are sized. The corpus separates a shrug from a conviction, which no survey scale has ever managed and no anonymous order book attributes to a person.",
          },
          {
            term: "The social graph on every position",
            body: "Named accounts inside real friendship groups. Who moved, who followed, how long information took to cross a group — belief diffusion, observed directly.",
          },
          {
            term: "Stated reasoning, bound to the stake",
            body: "Comments attached to the position that was open when they were written. The argument and the number, timestamped together.",
          },
          {
            term: "Outcomes, with a trust signal attached",
            body: "Human-declared, crowd-audited. Every resolution carries its contest rate — a measure of how much the people with money on it believed the call.",
          },
          {
            term: "Per-person, per-topic calibration",
            body: "Every resolution updates every participant's track record. The scoring layer is what turns six raw signals into something that can be sold.",
          },
        ]}
      />
    </Slide>
  );
}

function Compounding() {
  return (
    <Slide id="compounding" wide>
      <Heading eyebrow="§ 4.4 — Compounding">
        The corpus is the only asset here that gets harder to catch every day.
      </Heading>
      <div className="grid gap-8 lg:grid-cols-[1.4fr_0.6fr] lg:items-center">
        <Figure
          n="4.2"
          caption="Modelled cumulative resolved markets. Growth is driven by two multipliers at once — more players, and more markets per player as friendship graphs densify — which is why the curve steepens rather than flattening. The annotations mark the three points at which the corpus crosses a commercial threshold."
        >
          <CompoundingCurve />
        </Figure>
        <div className="space-y-6">
          <Stat
            value="n × m"
            label="Records grow in two dimensions at once"
            sub="More people, and more markets each — a denser graph asks more questions per person."
          />
          <Body>
            A resolved market is not one row. It is a belief path, a set of
            sized positions, a slice of social graph, an argument, an outcome,
            and a scoring update for every participant.
          </Body>
          <Body>
            The commercial consequence: a competitor who launches in year three
            does not start three years behind. They start behind by{" "}
            <Em>everything that resolved while they were not there</Em>, and
            that gap widens for as long as we keep running.
          </Body>
        </div>
      </div>
    </Slide>
  );
}

function Calibration() {
  return (
    <Slide id="calibration" wide>
      <Heading eyebrow="§ 4.5 — Scoring">
        Calibration is the product. Everything else is exhaust.
      </Heading>
      <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:items-center">
        <Figure
          n="4.3"
          caption="A reliability diagram. The dim line is the raw crowd — confident in the middle, badly calibrated at the edges. The bright line is the population weighted by proven track record. Both are computable only because every market resolves."
        >
          <CalibrationPlot />
        </Figure>
        <div className="space-y-5">
          <Lede>
            When someone says &ldquo;seventy per cent&rdquo;, does it happen
            seventy per cent of the time? That question has an answer here, per
            person, per topic, updated on every resolution.
          </Lede>
          <Body>
            This is what converts a pile of opinions into an instrument. A raw
            crowd average is worth roughly what a survey is worth. A crowd
            average <Em>weighted by who has been right before</Em> is worth what
            an analyst is worth — and unlike an analyst, it scales, it does not
            move firm, and its track record is auditable back to the day it
            started.
          </Body>
          <Body>
            It is also the barrier. Calibration means nothing until you have
            years of resolved outcomes across a large, diverse population. A
            competitor can copy the interface in a quarter. They cannot copy
            three years of people being wrong in public.
          </Body>
        </div>
      </div>
    </Slide>
  );
}

function Unscrapable() {
  return (
    <Slide id="unscrapable">
      <Heading eyebrow="§ 4.6 — Why it holds">
        You cannot go back and ask
        <br />
        what somebody thought last March.
      </Heading>
      <div className="grid gap-10 md:grid-cols-2">
        <div className="space-y-5">
          <Lede>
            Almost every dataset that looks defensible is, in the end,
            re-collectable. Prices can be re-scraped. Text can be re-crawled.
            Reviews can be bought.
          </Lede>
          <Body>
            A belief time-series cannot. It exists only if an instrument was
            running at the moment the belief was held, with real conviction
            behind it, in front of the people it was held among, and with the
            outcome recorded afterwards. Ask the same person in June what they
            thought in March and you get a memory contaminated by knowing the
            answer — which is worse than nothing, because it looks like data.
          </Body>
        </div>
        <div className="space-y-6">
          <Claim label="The one-line version">
            Every market that resolves today is a data point no competitor can
            ever generate, at any valuation, because the moment it described has
            already passed.
          </Claim>
          <Body>
            This is the difference between a moat that is defended and a moat
            that is <Em>arithmetic</Em>. We do not have to out-execute a fast
            follower on data. We only have to have been running first, and keep
            running.
          </Body>
        </div>
      </div>
    </Slide>
  );
}
