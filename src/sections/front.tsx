import { Slide, Display, Lede, Em, Stat } from "@/components/deck/slide";
import { contents } from "@/lib/deck";

export function Front() {
  return (
    <>
      <Cover />
      <Abstract />
      <Contents />
    </>
  );
}

function Cover() {
  return (
    <Slide id="cover" wide>
      <div className="grid gap-16 lg:grid-cols-[1.25fr_0.75fr] lg:items-end">
        <div>
          <p className="smallcaps mb-8">
            Consensus &nbsp;·&nbsp; Seed round &nbsp;·&nbsp; Confidential
          </p>
          <Display>
            An instrument for
            <br />
            human judgment.
          </Display>
          <hr className="rule-double my-9" />
          <Lede>
            Consensus is a social prediction market that never pays anybody out.
            That single constraint is what lets it do something no exchange,
            pollster or survey panel has ever managed: record what real people,
            inside real friendship groups, believed about the future — how
            strongly, in whose company, for what stated reason, and{" "}
            <Em>whether they turned out to be right</Em>.
          </Lede>
          <p className="smallcaps mt-8">
            A CN Solar Labs company &nbsp;·&nbsp; cnsolarlabs.com
          </p>
        </div>

        <div className="fade-seq grid gap-7">
          <Stat
            value="Live"
            label="Shipping in production today"
            sub="v2.consensus.solar — markets, realtime pricing, contested resolution, payments"
          />
          <Stat
            value="0"
            label="Credits that can ever be cashed out"
            sub="Money flows in and nothing converts back. No order book, no withdrawal rail."
          />
          <Stat
            value="£2.5m"
            label="Raising, on a seed round"
            sub="18 months to a licensable corpus and the first enterprise cohort"
          />
        </div>
      </div>
    </Slide>
  );
}

function Abstract() {
  return (
    <Slide id="abstract">
      <p className="smallcaps mb-8">Abstract</p>
      <div className="grid gap-8 md:grid-cols-2">
        <div className="space-y-5">
          <p className="font-serif text-[1.02rem] leading-[1.72] text-fg">
            Every consequential decision a person or a company makes is a
            forecast wearing different clothes. Hire this one. Ship in October.
            Sign the lease. Back the founder. The forecast is the unit — and
            almost none of them are written down, none are scored, and nobody
            can tell you which of the people in the room has been right before.
          </p>
          <p className="font-serif text-[0.98rem] leading-[1.72] text-muted">
            The instruments we do have are each capped by their own structure.
            Surveys take one static answer from people with nothing at stake.
            Cash-settled exchanges price forty big questions beautifully and
            everything else not at all, from behind anonymity, under securities
            law. Forecasting communities have rigour and a few thousand members.
            Internal prediction tools start every engagement from zero, with no
            track record on anybody.
          </p>
        </div>
        <div className="space-y-5">
          <p className="font-serif text-[0.98rem] leading-[1.72] text-muted">
            Consensus takes the opposite route. It is a consumer product first —
            fast, social, played between friends over questions that matter to
            them and nobody else. Credits are bought and never sold, so there is
            no financial instrument to regulate, no rake to take, and no ceiling
            on what may be asked. Every market is zero-sum, which turns the
            social loop into the revenue model: pools redistribute, players get
            cleaned out, and credits get bought again.
          </p>
          <p className="font-serif text-[1.02rem] leading-[1.72] text-fg">
            What accumulates underneath is the asset. A conviction-weighted,
            socially-attributed, reason-annotated, outcome-resolved record of
            human belief, growing every day, and impossible to reconstruct after
            the fact by anyone who was not running the sensor at the time. The
            product is the sensor. <Em>The dataset is the business.</Em>
          </p>
          <p className="font-serif text-[0.86rem] leading-[1.6] text-faint">
            This document sets out the product as it exists today, the market it
            addresses, the compounding argument, the unit economics, and the
            round we are raising to get there.
          </p>
        </div>
      </div>
    </Slide>
  );
}

function Contents() {
  const groups = contents();
  return (
    <Slide id="contents" wide align="top">
      <div className="mb-7 flex items-baseline justify-between border-b border-line-2 pb-3">
        <h2 className="font-serif text-[clamp(1.8rem,3vw,2.4rem)] font-semibold">
          Contents
        </h2>
        <span className="smallcaps">Press C anywhere</span>
      </div>
      <div className="grid gap-x-12 gap-y-6 md:grid-cols-2 lg:grid-cols-3">
        {groups.map(({ part, entries }) => (
          <section key={part.numeral}>
            <p className="smallcaps mb-3">
              Part {part.numeral} — {part.title}
            </p>
            <ul className="m-0 list-none p-0">
              {entries.map((e) => (
                <li key={e.id}>
                  <a
                    href={`#${e.id}`}
                    className="flex items-baseline gap-3 border-b border-line py-1 transition-colors hover:text-fg"
                  >
                    <span className="tabular w-7 shrink-0 text-[0.66rem] text-faint">
                      {e.section}
                    </span>
                    <span className="font-serif text-[0.88rem] text-muted transition-colors hover:text-fg">
                      {e.title}
                    </span>
                    <span className="tabular ml-auto text-[0.62rem] text-ghost">
                      {String(e.page).padStart(2, "0")}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </Slide>
  );
}
