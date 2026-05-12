export const metadata = {
  title: "About",
  description: "Learn how the Pace Calculator works and who it helps.",
};

export default function AboutPage() {
  return (
    <article className="copy-block">
      <h1>About Pace Calculator</h1>
      <p>
        Pace Calculator is a lightweight training tool for runners, walkers, coaches, and anyone
        planning a distance-based workout. It turns total time into pace per kilometer, pace per
        mile, and average speed without requiring a login or app install.
      </p>
      <h2>Who it is for</h2>
      <ul className="inline-list">
        <li>Runners preparing for 5K, 10K, half marathon, or marathon races</li>
        <li>Walkers tracking distance challenges or treadmill sessions</li>
        <li>Coaches who need quick benchmark pace checks</li>
      </ul>
      <h2>Why this site exists</h2>
      <p>
        Search demand for simple pace, split, and speed calculators stays strong because people want
        immediate answers. This site focuses on speed, readability, and accessibility instead of
        feature bloat.
      </p>
    </article>
  );
}
