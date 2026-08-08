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
import { DecisionLadder } from "@/components/viz/diagrams";
import { BeliefCurve } from "@/components/viz/charts";

export function PartOne() {
  return (
    <>
      <PartDivider id="part-i" numeral="I" />
      <Thesis />
      <Forecasts />
      <Unrecorded />
      <Landscape />
    </>
  );
}

function Thesis() {
  return (
    <Slide id="thesis">
      <Heading eyebrow="§ 1.1 — The thesis">
        A prediction market that cannot pay you
        <br />
        is not a worse exchange. It is a different instrument.
      </Heading>

      <div className="grid gap-10 md:grid-cols-[1.05fr_0.95fr]">
        <div className="space-y-6">
          <Lede>
            Take the cash-out away from a prediction market and you lose the
            thing everyone assumes is the point — and you gain four things that
            are worth considerably more.
          </Lede>
          <Body>
            You lose price discovery on a handful of contracts that Wall Street
            was going to price anyway. You gain the right to ask <Em>any</Em>{" "}
            question, of <Em>anyone</Em>, in front of <Em>their friends</Em>,
            without a securities regime deciding which questions are permitted.
            You gain a revenue model that does not depend on volume. And you
            gain a population that will keep playing for years, because what
            they are competing for is standing among people they know.
          </Body>
          <Body>
            The record that falls out of that is the asset. Not opinions —
            opinions are free and worthless. Sized, timed, attributed, argued
            and, in the end, <Em>marked against what actually happened</Em>.
          </Body>
        </div>

        <div className="space-y-6">
          <Claim label="The claim">
            The most valuable dataset of the next decade is not another corpus of
            text. It is a continuously-updating, outcome-verified record of what
            people believe is about to happen — and the only way to build it is
            to run a consumer product people actually enjoy.
          </Claim>
          <div className="grid grid-cols-2 gap-x-8">
            <Stat
              value="10³"
              label="Questions per week a social product can carry"
              sub="An exchange lists tens. We are not competing for the same shelf."
            />
            <Stat
              value="n → ∞"
              label="Credits mintable on purchase"
              sub="No treasury, no backing ratio, nothing to run out of."
            />
          </div>
        </div>
      </div>
    </Slide>
  );
}

function Forecasts() {
  return (
    <Slide id="forecasts">
      <Heading eyebrow="§ 1.2 — Context">
        Every decision that matters is a forecast
        <br />
        with the probability left off.
      </Heading>
      <Lede>
        Nobody says &ldquo;I put this at seventy per cent.&rdquo; They say
        &ldquo;I think we&rsquo;ll be fine.&rdquo; The number is always there;
        it is simply never written down, which means it can never be wrong, and
        so nobody ever gets better.
      </Lede>
      <div className="mt-8">
        <Figure
          n="1.1"
          frame={false}
          caption="The same instrument, at five scales. In each row a probability is being asserted, acted on, and — in every case — thrown away the moment the decision is made."
        >
          <DecisionLadder />
        </Figure>
      </div>
    </Slide>
  );
}

function Unrecorded() {
  return (
    <Slide id="unrecorded">
      <Heading eyebrow="§ 1.3 — The gap">
        A survey gives you the dot.
        <br />
        We are interested in the line.
      </Heading>
      <div className="grid gap-8 lg:grid-cols-[1.4fr_0.6fr] lg:items-start">
        <Figure
          n="1.2"
          caption="One market, one hundred and twenty days. A poll samples this system once, at a moment of its choosing, from people who lose nothing by being wrong. Consensus records the whole path, including the hour the crowd changed its mind and the argument that changed it."
        >
          <BeliefCurve />
        </Figure>
        <div className="space-y-5">
          <Body>
            Belief is not a value. It is a <Em>trajectory</Em> — it moves,
            reverses, over- and under-shoots, and the moments it moves fastest
            are the moments worth paying for.
          </Body>
          <Body>
            Every research instrument in existence samples that trajectory at
            most a handful of times and calls the result an insight. What is
            missing is not more sampling. It is an instrument that is{" "}
            <Em>always on</Em>, because the people generating the signal are
            there for their own reasons.
          </Body>
          <p className="border-t border-line pt-3 font-serif text-[0.82rem] leading-[1.6] text-faint">
            Nielsen built a business on always-on measurement of what people
            watched. Nobody has built the equivalent for what people expect.
          </p>
        </div>
      </div>
    </Slide>
  );
}

function Landscape() {
  return (
    <Slide id="landscape">
      <Heading eyebrow="§ 1.4 — What exists today">
        Four honest attempts. Four structural ceilings.
      </Heading>
      <NumberedList
        items={[
          {
            term: "Surveys and panels — no skin, no update, no truth",
            body: (
              <>
                A respondent is paid to answer, not to be right, and is never
                told whether they were. The answer is a snapshot with no
                incentive behind it and no outcome attached to score it against.
                A $118bn industry sits on this foundation.
              </>
            ),
          },
          {
            term: "Cash-settled exchanges — deep, narrow, and legally boxed in",
            body: (
              <>
                Polymarket and Kalshi price a few hundred questions extremely
                well. Because money comes out, they operate under securities and
                gaming regimes that decide which questions are permitted — and
                &ldquo;will my flatmate actually move out in March&rdquo; is
                never going to be one of them. Their users optimise for
                anonymity; there is no social graph and no stated reasoning to
                capture.
              </>
            ),
          },
          {
            term: "Forecasting communities — rigorous, tiny, self-selected",
            body: (
              <>
                Metaculus and its neighbours have calibration and written
                reasoning, which is more than anyone else has. They also have a
                few tens of thousands of unusually analytical people, no stakes,
                and no consumer loop that would ever make that population look
                like a country.
              </>
            ),
          },
          {
            term: "Internal prediction markets — right idea, cold start every time",
            body: (
              <>
                Companies have tried this since the 1990s and the pilots keep
                dying for the same reason: on day one nobody has a track record,
                so the output is a poll with extra steps, and by the time you
                have enough resolved questions to weight anybody, the
                enthusiasm is gone.
              </>
            ),
          },
        ]}
      />
      <p className="mt-7 max-w-[74ch] font-serif text-[0.95rem] leading-[1.7] text-muted">
        Each of these is capped by a decision made at its foundation. Consensus
        is the first attempt to remove the cap by removing the cash-out — which
        is the constraint everyone else treats as the product.
      </p>
    </Slide>
  );
}
