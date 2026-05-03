import { useState } from 'react';

import HelpArea from './HelpArea';

function MainContent() {
  const [helpVisible, setHelpVisible] = useState(false);

  function toggleHelp() {
    setHelpVisible((isVisible) => !isVisible);
  }

  return (
    <main>
      <div className="main-content-header">
        <p className="section-label">Quick Reference</p>
        <h2>Explore the building blocks behind GitHub Actions</h2>
        <p className="section-text">
          Open the help cards to review the core ideas that make automated
          workflows easier to understand.
        </p>
      </div>
      <button onClick={toggleHelp}>{helpVisible ? 'Hide' : 'Show'} Help</button>
      {helpVisible && <HelpArea />}
    </main>
  );
}

export default MainContent;
