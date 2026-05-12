import Link from "next/link";
import { PaceCalculatorTool } from "@/components/pace-calculator-tool";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div>
          <p className="label">Free running & walking tool</p>
          <h1>Calculate pace per mile or kilometer in seconds.</h1>
          <p>
            Use this free pace calculator to turn finish times into running pace, walking pace,
            speed, and simple race splits. It works well for 5K, 10K, half marathon, marathon,
            and treadmill planning.
          </p>
          <div className="hero-actions">
            <a className="button" href="#pace-tool">Start calculating</a>
            <Link className="button-secondary" href="/about">Learn how pace works</Link>
          </div>
        </div>
        <div className="stat-grid">
          <article className="card">
            <h2>Useful for race day</h2>
            <p>Check target pace for a 5K, 10K, half marathon, or marathon before you head out.</p>
          </article>
          <article className="card">
            <h2>Instant speed conversion</h2>
            <p>See pace per km, pace per mile, and average speed in km/h from one entry.</p>
          </article>
          <article className="card">
            <h2>Beginner-friendly</h2>
            <p>Simple fields, large results, and helpful examples for runners and walkers.</p>
          </article>
        </div>
      </section>

      <div id="pace-tool">
        <PaceCalculatorTool />
      </div>

      <section className="info-grid section">
        <article className="card">
          <h2>What is pace in running?</h2>
          <p>
            Pace is the amount of time it takes to cover one mile or one kilometer. If you finish a
            5K in 30 minutes, your average pace is 6:00 per kilometer.
          </p>
        </article>
        <article className="card">
          <h2>Why runners use a pace calculator</h2>
          <p>
            A pace calculator helps compare workouts, plan negative splits, and find realistic target
            times for upcoming races without doing mental math mid-run.
          </p>
        </article>
        <article className="card">
          <h2>Works for walkers too</h2>
          <p>
            Walking plans, charity events, hiking estimates, and treadmill sessions all benefit from
            pace and speed calculations.
          </p>
        </article>
      </section>

      <section className="faq section">
        <h2>Pace calculator FAQ</h2>
        <div className="faq-grid">
          <article>
            <h3>How do I calculate pace per mile?</h3>
            <p>Enter your distance and total time. The calculator converts the result into average pace per mile automatically.</p>
          </article>
          <article>
            <h3>Can I use this for a marathon pace chart?</h3>
            <p>Yes. Enter your goal finish time and the tool will estimate split times for common race distances.</p>
          </article>
          <article>
            <h3>Does this work for kilometers and miles?</h3>
            <p>Yes. Switch the unit field to calculate running pace in either kilometers or miles.</p>
          </article>
        </div>
      </section>
    </>
  );
}
