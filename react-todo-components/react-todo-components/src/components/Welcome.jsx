import ProgressCard from './ProgressCard.jsx';

export default function Welcome({ progress, completedCount, totalCount }) {
  return (
    <section className="welcome">
      <div>
        <p className="eyebrow">MAKE TODAY COUNT</p>
        <h1>Stay focused.<br /><span>Get things done.</span></h1>
        <p className="subtitle">
          A little progress each day adds up to big results.
        </p>
      </div>

      <ProgressCard
        progress={progress}
        completedCount={completedCount}
        totalCount={totalCount}
      />
    </section>
  );
}
