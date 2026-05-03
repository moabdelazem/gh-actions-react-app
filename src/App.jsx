import MainContent from './components/MainContent';
import LearningPath from './components/LearningPath';
import logo from './assets/images/logo.png';

function App() {
  return (
    <div className="app-shell">
      <header className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Workflow Automation Starter</p>
          <h1>Learn &amp; Master GitHub Actions</h1>
          <p className="hero-text">
            Build confidence with the essentials behind Git, GitHub, and
            GitHub Actions in a focused, beginner-friendly space.
          </p>
          <div className="hero-highlights" aria-label="Key learning areas">
            <span>Version control basics</span>
            <span>Repository collaboration</span>
            <span>CI/CD workflow automation</span>
          </div>
        </div>
        <div className="hero-logo-card">
          <div id="logo-img">
            <img src={logo} alt="GitHub Actions logo" />
          </div>
          <p>Practical concepts, clean examples, and quick references.</p>
        </div>
      </header>
      <LearningPath />
      <section className="content-shell">
        <MainContent />
      </section>
    </div>
  );
}

export default App;
