import {
  Slide,
  Heading,
  Lede,
  Body,
  Em,
  Figure,
  Claim,
  DefList,
  Stat,
} from "@/components/deck/slide";
import { Cards } from "@/components/deck/table";
import { PartDivider } from "./part-divider";
import {
  CreditFlow,
  MarketAnatomy,
  ResolutionMachine,
} from "@/components/viz/diagrams";
import { FeedDemo } from "@/components/demo/feed";
import { MarketDemo } from "@/components/demo/market";
import { ContestDemo } from "@/components/demo/contest";

export function PartTwo() {
  return (
    <>
      <PartDivider id="part-ii" numeral="II" />
      <WhatIs />
      <Anatomy />
      <DemoFeed />
      <DemoMarket />
      <Credits />
      <Resolution />
      <DemoContest />
      <Social />
      <Built />
    </>
  );
}

function WhatIs() {
  return (
    <Slide id="what-is">
      <Heading eyebrow="§ 2.1 — What it is">
        You ask a question about your own life.
        <br />
        Your friends put credits behind an answer.
      </Heading>
      <div className="grid gap-10 md:grid-cols-[1fr_1fr]">
        <div className="space-y-5">
          <Lede>
            That is the entire product, and it is deliberately that small.
            Everything else in this deck is a consequence of getting people to do
            that, often, for years, with people they know.
          </Lede>
          <Body>
            A market is a question with two or more outcomes and a closing time.
            Anyone can open one. Staking credits on an outcome moves its implied
            probability, because the pools <Em>are</Em> the price — there is no
            market maker and no counterparty, only everybody else who staked.
            When the question closes, the person who asked it declares what
            happened and shows their evidence, and everyone who had money on it
            gets a day to overrule them.
          </Body>
          <Body>
            It looks like a trading terminal on purpose. Charts, pools,
            positions, a live tape. What it is not, at any point, is a place
            money comes out of.
          </Body>
        </div>
        <div>
          <Cards
            items={[
              {
                n: "01",
                title: "Anyone can ask",
                body: "No listing committee, no compliance review per question. The long tail is the corpus.",
              },
              {
                n: "02",
                title: "Stakes are sized",
                body: "Five credits and five hundred are different statements. Conviction is a number here.",
              },
              {
                n: "03",
                title: "Friends are the room",
                body: "Markets are played inside real graphs, so every stake carries who was watching.",
              },
              {
                n: "04",
                title: "Everything resolves",
                body: "A question with no answer is worthless to us. Resolution is enforced by the clock.",
              },
              {
                n: "05",
                title: "The crowd audits the truth",
                body: "A majority of stakers can overturn the person who declared. Trust becomes a field.",
              },
              {
                n: "06",
                title: "Nothing pays out",
                body: "Credits are bought, never sold. The exit does not exist to be regulated.",
              },
            ]}
          />
        </div>
      </div>
    </Slide>
  );
}

function Anatomy() {
  return (
    <Slide id="anatomy" wide>
      <Heading eyebrow="§ 2.2 — Anatomy">The unit: one market.</Heading>
      <Figure
        n="2.1"
        frame={false}
        caption="Every element on this screen is a column in the dataset. The chart is the belief time-series; the pools are conviction; the stake panel is the moment of commitment; the comment thread underneath it is the stated reason. None of it was built for research, which is exactly why people use it."
      >
        <MarketAnatomy />
      </Figure>
    </Slide>
  );
}

function DemoFeed() {
  return (
    <Slide id="demo-feed" wide align="top">
      <Heading eyebrow="§ 2.3 — Demo, live">
        The feed. Note what is being asked.
      </Heading>
      <div className="mb-6">
        <Lede>
          A marathon time, a lease, a release train, a friend who is always late.
          Three of these four questions could not be listed on a regulated
          exchange, and all four have an answer within the month.
        </Lede>
      </div>
      <FeedDemo />
    </Slide>
  );
}

function DemoMarket() {
  return (
    <Slide id="demo-market" wide align="top">
      <Heading eyebrow="§ 2.4 — Demo, live and driveable">
        Take a position. Watch the price move against you.
      </Heading>
      <div className="mb-6">
        <Lede>
          This is the production pool arithmetic, not a mock. Your stake joins
          the pool for its outcome and then takes a share of the whole pool if it
          wins, so buying conviction is self-limiting — the more you back an
          answer, the less each additional credit returns.
        </Lede>
      </div>
      <MarketDemo />
    </Slide>
  );
}

function Credits() {
  return (
    <Slide id="credits" wide>
      <Heading eyebrow="§ 2.5 — The currency">
        Money flows in. Nothing converts back out.
      </Heading>
      <Figure
        n="2.2"
        frame={false}
        caption="The complete monetary system. A purchase mints credits from nothing, which is why there is no treasury to run dry, no backing ratio to defend and no supply cap to satisfy. Inside a market credits only ever change hands. The exit is not restricted — it was never built."
      >
        <CreditFlow />
      </Figure>
      <div className="mt-8 grid gap-8 md:grid-cols-3">
        <Stat
          value="No"
          label="Order book, market maker or spread"
          sub="Nothing to make a market in, so nothing to be a broker-dealer for."
        />
        <Stat
          value="No"
          label="Withdrawal, redemption or transfer"
          sub="The one feature every regulator in this space is actually asking about."
        />
        <Stat
          value="No"
          label="Rake, fee or commission"
          sub="We do not want a cut of volume. We want the record volume leaves behind."
        />
      </div>
    </Slide>
  );
}

function Resolution() {
  return (
    <Slide id="resolution" wide>
      <Heading eyebrow="§ 2.6 — Ground truth">
        Somebody has to say what happened.
        <br />
        Everybody else gets to disagree.
      </Heading>
      <Figure
        n="2.3"
        frame={false}
        caption="Live in production. The creator declares from evidence — they were there, nobody else can be — but they hold a position in their own market, so their word alone cannot end it. Declaring pays nobody: it opens a twenty-four hour window, emails every participant, and gives each of them one vote. A strict majority refunds the market entirely."
      >
        <ResolutionMachine />
      </Figure>
      <div className="mt-8 grid gap-10 md:grid-cols-2">
        <Body>
          Two properties matter more than they look. First,{" "}
          <Em>payouts happen when the window shuts</Em>, not when the creator
          declares — so &ldquo;funds are held for a day&rdquo; is true by
          construction rather than by a lock somebody has to remember to apply.
          Second, a creator who never declares loses the market to a refund after
          seven days, so stakes cannot be held hostage by someone who stopped
          opening the app.
        </Body>
        <Claim label="Why this is a data feature, not a support feature">
          A resolved market carries an outcome <em>and</em> a measurement of how
          much the crowd trusted the person who called it. Contest rate is a
          native trust signal on ground truth — and no other forecasting dataset
          in the world has one.
        </Claim>
      </div>
    </Slide>
  );
}

function DemoContest() {
  return (
    <Slide id="demo-contest" wide align="top">
      <Heading eyebrow="§ 2.7 — Demo, driveable">
        Six of nine, and the market invalidates.
      </Heading>
      <div className="mb-6">
        <Lede>
          Click the voters. The threshold is a strict majority of the people with
          money on the market — and the creator does not get a vote in their own.
        </Lede>
      </div>
      <ContestDemo />
    </Slide>
  );
}

function Social() {
  return (
    <Slide id="social">
      <Heading eyebrow="§ 2.8 — The graph">
        Anonymity is the feature every competitor sells.
        <br />
        It is the one thing we will not build.
      </Heading>
      <div className="grid gap-10 md:grid-cols-[0.95fr_1.05fr]">
        <div className="space-y-5">
          <Lede>
            An anonymous exchange can tell you what a price did. It can never
            tell you who moved first, who followed them, and how long the
            information took to cross a group of people who know each other.
          </Lede>
          <Body>
            Because every stake on Consensus is attached to a named account
            inside a friendship graph, the corpus contains something no market
            data vendor sells: <Em>belief diffusion</Em>. Who changed their
            position within an hour of whom. Which people are consistently early.
            Whether being early is a skill that has followers, and whether those
            followers get better.
          </Body>
        </div>
        <DefList
          rows={[
            {
              k: "Friends and follows",
              v: "The social layer is the retention mechanism and the measurement instrument at once. You come back because your friends are winning; we learn the shape of the group while you do.",
            },
            {
              k: "Leaderboards inside real groups",
              v: "Standing among twelve people you actually know is worth defending in a way a global rank never is. That is what makes a non-cash currency feel expensive.",
            },
            {
              k: "Reasoning attached to positions",
              v: "Comments are tied to the stake that was open when they were written — so the corpus holds the argument as well as the number, timestamped against it.",
            },
            {
              k: "Private and org-scoped markets",
              v: "The same mechanics inside a boundary that never leaks. This is the seed of the enterprise product, and it already exists in the schema.",
            },
          ]}
        />
      </div>
    </Slide>
  );
}

function Built() {
  return (
    <Slide id="built" wide>
      <Heading eyebrow="§ 2.9 — Status">
        None of this is a design file.
        <br />
        It is deployed, and it settles by itself.
      </Heading>
      <Lede>
        The hard parts are not the screens. They are the parts that have to be
        true when nobody is watching: that a contested market refunds correctly,
        that a payout cannot fire early, that a preview build cannot write to
        live balances. Those are done.
      </Lede>
      <div className="mt-6">
        <DefList
          rows={[
            {
              k: "Settlement runs in the database",
              v: "Markets settle on a ten-minute schedule inside Postgres, not on a web cron — so the contest window is accurate to ten minutes rather than to a day.",
            },
            {
              k: "The refund path is proven, not asserted",
              v: "The full lifecycle — declare, contest, majority, refund, payout arithmetic — runs as a verification script against the live schema inside a transaction that always rolls back. It is checked, not hoped for.",
            },
            {
              k: "Row-level security with explicit grants",
              v: "Table permissions are declared rather than inherited from defaults, and audited by script after every schema change. That distinction has already closed one credit-minting hole in this codebase.",
            },
            {
              k: "Payments are live",
              v: "Credit purchase runs through Stripe today, and pledged credits convert into real charitable donations through a reviewed queue — the only path by which money leaves, and it does not leave to a user.",
            },
            {
              k: "Every pull request gets a real database",
              v: "Schema changes spin up their own Postgres branch; anything holding production credentials in a preview refuses to start rather than quietly writing to live balances.",
            },
            {
              k: "Errors report with addresses scrubbed",
              v: "Reporting is tunnelled through our own domain so ad-blockers cannot silence it, with addresses redacted on the way out and session replay off.",
            },
          ]}
        />
      </div>
      <p className="mt-5 max-w-[76ch] font-serif text-[0.95rem] leading-[1.6] text-muted">
        We are not asking for money to find out whether the thing works. We are
        asking because <Em>it works and almost nobody is on it yet</Em>.
      </p>
    </Slide>
  );
}
