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
import { PartDivider } from "./part-divider";
import { ZeroSumLoop } from "@/components/viz/diagrams";
import { CohortGrid } from "@/components/viz/charts";
import { EconomicsModel } from "@/components/demo/economics";

export function PartFive() {
  return (
    <>
      <PartDivider id="part-v" numeral="V" />
      <ZeroSum />
      <Economics />
      <Unit />
      <Cohorts />
    </>
  );
}

function ZeroSum() {
  return (
    <Slide id="zero-sum" wide>
      <Heading eyebrow="§ 5.1 — The loop">
        Every market is zero-sum.
        <br />
        That is what keeps people buying.
      </Heading>
      <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
        <Figure
          n="5.1"
          frame={false}
          caption="Credits do not multiply inside a market. They move. Stake the same twelve friends against each other week after week and the distribution stops being flat: some hold most of the pool, some hold nothing. Both ends of that distribution push in the same direction."
        >
          <ZeroSumLoop />
        </Figure>
        <div className="space-y-5">
          <Lede>
            This is not a side effect we tolerate. It is the revenue model, and
            it is the reason a currency that cannot be sold is a{" "}
            <Em>better</Em> business than one that can.
          </Lede>
          <Body>
            An exchange earns on volume and has to defend a spread. We earn when
            somebody runs out. And in a game played against people you know, in
            front of a leaderboard you care about, running out is not a stopping
            point — it is the moment you buy more. Meanwhile the people at the
            top of the group have a lead that is only worth defending if there
            are people around to defend it against, so they recruit.
          </Body>
          <Body>
            Poker chips and gacha economies run on exactly this shape, and both
            are among the most durable consumer economies ever built. The
            difference is that every round of ours also produces a resolved,
            scored, socially-attributed data point.
          </Body>
          <Claim label="Why credits are never sold">
            The moment credits convert back to money, this loop inverts: winning
            becomes an exit rather than a reason to keep playing, and the product
            becomes a regulated exchange with a rake. Not selling is not a
            limitation we accepted. It is the mechanism.
          </Claim>
        </div>
      </div>
    </Slide>
  );
}

function Economics() {
  return (
    <Slide id="economics" wide align="top">
      <Heading eyebrow="§ 5.2 — The model, driveable">
        Push on the assumptions. The equation is short.
      </Heading>
      <div className="mb-7">
        <Lede>
          There is one revenue equation in this business and it fits on a line:
          how many players the pools clean out, how many of those buy again, how
          much they buy, and how many friends each buyer brings with them.
          Everything else is a consequence.
        </Lede>
      </div>
      <EconomicsModel />
    </Slide>
  );
}

function Unit() {
  return (
    <Slide id="unit" wide>
      <Heading eyebrow="§ 5.3 — Unit economics">
        No rake, no spread, no inventory, no cost of goods.
      </Heading>
      <div className="grid gap-10 md:grid-cols-[1fr_1fr]">
        <div className="fade-seq grid grid-cols-2 gap-x-8 gap-y-8">
          <Stat value="~98%" label="Gross margin on credit sales" sub="Payment processing is the only true variable cost." />
          <Stat value="£2.40" label="Blended acquisition cost, modelled" sub="Friend-graph invitation does most of the work." />
          <Stat value="£21.60" label="24-month LTV at base assumptions" sub="Repurchase-driven, not subscription-driven." />
          <Stat value="9.0×" label="LTV / CAC at base" sub="Held against a 3× bar with room to spare." />
          <Stat value="~0" label="Marginal cost of a data point" sub="The corpus is a by-product of a profitable consumer loop." />
          <Stat value="£0" label="Regulatory capital required" sub="No custody, no float, no client money. Nothing to ring-fence." />
        </div>
        <div className="space-y-5">
          <Body>
            The unusual line is the last one. A cash-settled prediction market
            holds client money, which means custody, segregated accounts,
            licensing per jurisdiction, and a compliance function before the
            first pound of revenue. We hold none, because there is nothing to
            give back.
          </Body>
          <Body>
            The second unusual line is the marginal cost of data. Every research
            company in the world pays for its data — panels, incentives,
            fieldwork — and that cost scales linearly with the size of the
            dataset. Ours is generated by a loop that is{" "}
            <Em>itself profitable</Em>. We are paid to collect it.
          </Body>
          <Claim label="What this means for the raise">
            The consumer business does not need to be a large business. It needs
            to be a self-funding one, because its real output is not revenue —
            it is the asset that Layers 2 and 3 are sold on.
          </Claim>
        </div>
      </div>
    </Slide>
  );
}

function Cohorts() {
  return (
    <Slide id="cohorts" wide>
      <Heading eyebrow="§ 5.4 — Retention">
        Later cohorts retain better, because the graph is already here.
      </Heading>
      <div className="grid gap-10 lg:grid-cols-[1.3fr_0.7fr] lg:items-center">
        <Figure
          n="5.2"
          caption="Modelled monthly retention by joining cohort. The improvement down the grid is not a product-quality assumption — it is graph density. A player joining in month eight arrives to find eleven people they know already playing, and social products retain on who is already inside, not on features."
        >
          <CohortGrid />
        </Figure>
        <div className="space-y-5">
          <Body>
            The retention floor matters more than the early decay. What we are
            underwriting is not a ninety-day curve; it is the level the curve
            settles at, because that floor multiplied by repurchase{" "}
            <Em>is</Em> the revenue line.
          </Body>
          <Body>
            Two mechanisms hold the floor up and neither is a growth hack.
            Friendship groups make leaving socially costly. And an open position
            on a market that has not closed yet is a reason to come back that the
            product creates for itself, every single day.
          </Body>
        </div>
      </div>
    </Slide>
  );
}
