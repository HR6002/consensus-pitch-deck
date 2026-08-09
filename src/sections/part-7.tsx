import {
  Slide,
  Heading,
  Display,
  Lede,
  Body,
  Em,
  Figure,
  Claim,
  NumberedList,
  DefList,
  Stat,
} from "@/components/deck/slide";
import { Cards } from "@/components/deck/table";
import { PartDivider } from "./part-divider";
import { UseOfFunds } from "@/components/viz/charts";

export function PartSeven() {
  return (
    <>
      <PartDivider id="part-vii" numeral="VII" />
      <WhyNow />
      <Moat />
      <Risks />
      <Roadmap />
      <Ask />
      <Close />
    </>
  );
}

function WhyNow() {
  return (
    <Slide id="why-now">
      <Heading eyebrow="§ 7.1 — Timing">
        Four things became true at once,
        <br />
        and only recently.
      </Heading>
      <NumberedList
        items={[
          {
            term: "Prediction markets stopped needing an explanation",
            body: "Three years ago this deck opened with a definition. It no longer has to. Election cycles put probability language in front of a mainstream audience, and the behaviour — checking a number, arguing with it — is now familiar to people who will never open a brokerage account.",
          },
          {
            term: "The cost of running one collapsed",
            body: "Realtime pricing, per-pull-request databases, settlement inside Postgres, payments in an afternoon. A product that needed a team of fifteen and a data centre in 2010 is currently being run by a very small team on infrastructure that costs less than a research subscription.",
          },
          {
            term: "Calibrated human judgment became scarce and valuable",
            body: "The more that generated text costs nothing, the more a verified record of a specific person having been right eleven times is worth. Every model in the world is trained on what people said; almost nothing is trained on what turned out to be true, attributed to who called it.",
          },
          {
            term: "The regulatory line finally has a clear side to stand on",
            body: "Enforcement across this category has focused, without exception, on the payout: custody, settlement, cash out. A product with no withdrawal rail is not near that line — it is on the other side of it, and increasingly clearly so.",
          },
        ]}
      />
    </Slide>
  );
}

function Moat() {
  return (
    <Slide id="moat" wide>
      <Heading eyebrow="§ 7.2 — Defensibility">
        Four moats. Three of them compound without us.
      </Heading>
      <Cards
        items={[
          {
            n: "01",
            title: "The time-series cannot be back-filled",
            body: "A belief path only exists if an instrument was running when the belief was held. A competitor starting in year three is behind by everything that resolved before they arrived, and the gap widens daily.",
          },
          {
            n: "02",
            title: "A track record does not travel",
            body: "A calibration score is meaningless outside the population that produced it. Users cannot take their standing to a rival, and a rival cannot import it — the switching cost is the asset itself.",
          },
          {
            n: "03",
            title: "No payout rail, no regulatory ceiling",
            body: "We can operate broadly, ask anything, and move into markets where cash-settled competitors legally cannot follow. This is a permanent structural advantage, not a temporary arbitrage.",
          },
          {
            n: "04",
            title: "Enterprise workflow beats speculation for stickiness",
            body: "Once a leadership team makes decisions against a live probability with its working attached, going back to a quarterly survey is a visible downgrade. Renewal is a workflow question, not a licence question.",
          },
        ]}
      />
      <div className="mt-8 grid gap-10 md:grid-cols-2">
        <Body>
          The first two are the ones worth underwriting. They are not defended by
          execution — they accrue simply because we started running the sensor
          before anyone else did, and every day of operation makes the position
          arithmetically harder to attack.
        </Body>
        <Claim label="The honest limit">
          None of these protect the consumer product from being copied. The
          interface is not the moat and we have never claimed it is. What is not
          copyable is what the interface has already recorded.
        </Claim>
      </div>
    </Slide>
  );
}

function Risks() {
  return (
    <Slide id="risks">
      <Heading eyebrow="§ 7.3 — The honest section">
        The four questions we would ask, sitting where you are.
      </Heading>
      <DefList
        rows={[
          {
            k: "If nothing cashes out, do the stakes feel real?",
            v: (
              <>
                This is the load-bearing risk and we will not pretend otherwise.
                Credits need scarcity and status or conviction-weighting is
                meaningless. Our answer is that status inside a group of twelve
                people you actually know is a stronger motivator than money —
                which is an empirical claim, and the first eighteen months are
                designed to test it in public.
              </>
            ),
          },
          {
            k: "Can calibration scores be gamed?",
            v: (
              <>
                Once a track record is worth something, people will try. The
                contest mechanism is the first defence and it already ships.
                Beyond it: scoring is per-topic and volume-weighted, markets a
                user created do not count towards their own score, and collusion
                across a friendship graph is the single most detectable pattern
                in a dataset that <Em>is</Em> a friendship graph.
              </>
            ),
          },
          {
            k: "Is private data actually private?",
            v: (
              <>
                Layer 3 only exists long-term if that trust is real rather than a
                policy paragraph. Org-scoped markets never enter the public
                corpus, and licensed output is aggregated and calibration-
                weighted, never per-person. If we get this wrong once, Layer 2
                and Layer 3 both end.
              </>
            ),
          },
          {
            k: "Does an AI resolve markets?",
            v: (
              <>
                No — and that is the right answer, not a limitation. Resolution
                is human-declared from evidence and crowd-audited, because the
                audit trail is itself part of what makes the corpus valuable. AI
                assists with drafting a market. It does not decide what happened.
              </>
            ),
          },
        ]}
      />
      <p className="mt-7 max-w-[74ch] font-serif text-[0.95rem] leading-[1.7] text-muted">
        There is a fifth risk we cannot mitigate and will not dress up: the
        consumer product has to actually be fun. If people do not want to play,
        none of the rest of this deck happens. That is the risk you are being
        asked to take.
      </p>
    </Slide>
  );
}

function Roadmap() {
  return (
    <Slide id="roadmap" wide>
      <Heading eyebrow="§ 7.4 — Milestones">
        Eighteen months, stated as things that either happened or did not.
      </Heading>
      <DefList
        rows={[
          {
            k: "Months 0–6 — Population",
            v: "iOS app shipped. Friend-graph invitation loop instrumented end to end. 50,000 registered players and a resolved-market corpus in six figures. Repurchase rate measured rather than modelled — the number in §5.2 replaced by an observed one.",
          },
          {
            k: "Months 6–12 — Calibration",
            v: "Per-person, per-topic scoring live and published to users. First calibration cohort with statistical power. Twelve enterprise design partners running private markets against their own employees' public track records.",
          },
          {
            k: "Months 12–18 — Revenue mix",
            v: "Enterprise seats converting from pilot to paid at a published price. First licensed index series in the hands of two paying institutional customers. Consumer line self-funding its own acquisition.",
          },
          {
            k: "The test we would fail on",
            v: "If, at month twelve, resolved-market volume per active player is not rising, the compounding argument in Part IV is wrong and we should be told so early. That metric is the one we will report against every month.",
          },
        ]}
      />
    </Slide>
  );
}

function Ask() {
  return (
    <Slide id="ask" wide>
      <Heading eyebrow="§ 7.5 — The round">
        £2.5m, for eighteen months
        <br />
        and one specific proof.
      </Heading>
      <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
        <Figure
          n="7.1"
          frame={false}
          caption="Use of funds. The majority goes to the only two things that matter in this period: more people playing, and the scoring layer that turns them into an asset. Nothing here is spent on a data-acquisition budget, because there isn't one."
        >
          <UseOfFunds />
        </Figure>
        <div className="fade-seq grid gap-7">
          <Stat
            value="£2.5m"
            label="Seed round"
            sub="Priced. Runway to month twenty-four at plan."
          />
          <Stat
            value="18 mo"
            label="To a corpus worth licensing"
            sub="And to an enterprise cohort sold on calibration that exists."
          />
          <Stat
            value="1"
            label="Thing we are proving"
            sub="That a social prediction market with no cash-out retains people — and that what it records is worth more than what it charges for."
          />
          <Body>
            The product is built and deployed. This round buys distribution and
            the scoring layer, not discovery. <Em>The sensor is running.</Em>
          </Body>
        </div>
      </div>
    </Slide>
  );
}

function Close() {
  return (
    <Slide id="close" wide>
      <div className="grid gap-14 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
        <div>
          <p className="smallcaps mb-8">In closing</p>
          <Display>
            The sensor is built.
            <br />
            The dataset compounds
            <br />
            from here.
          </Display>
          <hr className="rule-double my-9" />
          <Lede>
            Every market that resolves today is a data point no competitor can go
            back and generate later, at any price, because the moment it
            described has already passed. That is the whole investment case, and
            the clock on it started before this meeting.
          </Lede>
        </div>
        <div className="space-y-6">
          <DefList
            rows={[
              { k: "Product", v: "v2.consensus.solar" },
              { k: "This deck", v: "invest.consensus.solar" },
              { k: "Round", v: "£2.5m seed, priced" },
              { k: "Contact", v: "hysam@consensus.solar" },
            ]}
          />
          <Ownership />
          <p className="font-serif text-[0.8rem] leading-[1.6] text-faint">
            Confidential. Financial figures in Parts V and VI are illustrative
            models with stated assumptions, not forecasts, and are driveable in
            §5.2 — please push on them.
          </p>
        </div>
      </div>
    </Slide>
  );
}

/**
 * Ownership, stated once and on the last page an investor reads. The sensor and
 * the instrument built over it are deliberately two companies, and that is a
 * structural point rather than a legal footnote — so it is set as one.
 */
function Ownership() {
  return (
    <aside className="border-t border-line-2 pt-5">
      <p className="smallcaps mb-3">Ownership</p>
      <p className="font-serif text-[0.86rem] leading-[1.64] text-muted">
        Consensus is a wholly owned subsidiary of{" "}
        <Em>CN Solar Labs</Em>, a founder-controlled technology group building
        across data, infrastructure, distribution and capital. Consensus Data
        Terminal — the enterprise instrument read over this corpus — is a
        separate company inside the same group, held under the same roof and the
        same cap table.
      </p>
      <a
        href="https://cnsolarlabs.com"
        rel="noreferrer"
        className="smallcaps mt-4 inline-block transition-colors hover:text-fg"
      >
        cnsolarlabs.com &rarr;
      </a>
    </aside>
  );
}
