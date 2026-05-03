import './LearningPath.css';

const LEARNING_STEPS = [
  {
    id: 'step-1',
    step: '01',
    title: 'Understand the foundations',
    text: 'Start with Git and GitHub so workflow files make sense in the context of real repositories.',
  },
  {
    id: 'step-2',
    step: '02',
    title: 'Read workflow structure',
    text: 'Learn how triggers, jobs, and steps fit together to automate tests, builds, and deployments.',
  },
  {
    id: 'step-3',
    step: '03',
    title: 'Practice with examples',
    text: 'Use small repeatable examples to build confidence before moving into more advanced CI/CD pipelines.',
  },
];

function LearningPath() {
  return (
    <section className="learning-path" aria-labelledby="learning-path-title">
      <div className="learning-path-copy">
        <p className="section-label">Learning Path</p>
        <h2 id="learning-path-title">A simple roadmap for getting comfortable with GitHub Actions</h2>
        <p className="section-text">
          Follow the sequence below to move from the basics into practical workflow automation without feeling overwhelmed.
        </p>
      </div>
      <div className="learning-path-grid">
        {LEARNING_STEPS.map((item) => (
          <article key={item.id} className="learning-path-card">
            <span className="learning-path-step">{item.step}</span>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default LearningPath;
