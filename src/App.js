import React, { useState } from 'react';
import axios from 'axios';
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import './App.css';
// import PDFAnalyzer from './components/PDFAnalyzer';
// import AccessibilityTool from './components/AccessibilityTool';


function App() {
  // 🔹 Validation States
  const [url, setUrl] = useState('');
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [iframeError, setIframeError] = useState(null);

  // 🔹 Narration States
  // const [narrationText, setNarrationText] = useState('');
  // const [narrationUrl, setNarrationUrl] = useState(null);
  // const [narrationLoading, setNarrationLoading] = useState(false);
  // const [narrationError, setNarrationError] = useState(null);

  // ==========================
  // 🔹 Validation API Call
  // ==========================

  const handleValidationSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setIframeError(null);
    try {
      const response = await axios.post(
        'http://localhost:8000/api/validate/',
        { url },
        { headers: { 'Content-Type': 'application/json' } }
      );
      setResults(response.data);
    } catch (err) {
      setError('Error validating: ' + err.message);
    }
    setLoading(false);
  };
  // ==========================
  // 🔹 Render
  // ==========================
  // Narration API Call
  
  // const handleNarrationSubmit = async (e) => {
  //   e.preventDefault();
  //   setNarrationLoading(true);
  //   setNarrationError(null);
  //   setNarrationUrl(null);
  //
  //   try {
  //     const response = await axios.post(
  //       'http://localhost:8000/api/narration/generate/',
  //       { text: narrationText, lang: 'en' }, // Change lang if needed
  //       { headers: { 'Content-Type': 'application/json' } }
  //     );
  //
  //     if (response.data.file_url) {
  //       setNarrationUrl(`http://localhost:8000${response.data.file_url}`);
  //     } else {
  //       setNarrationError('No audio generated');
  //     }
  //   } catch (err) {
  //     setNarrationError('Error generating narration: ' + err.message);
  //   }
  //   setNarrationLoading(false);
  // }; 
  return (
    <div className="App">
      <header className="app-header">
        <h1>AI WCAG Validator & Remediator</h1>
      </header>

      <Tabs>
        <TabList className="main-tab-list">         
          <Tab>Validation</Tab>
          {/* <Tab>Narration</Tab> */}
          {/* <Tab>PDF Analyzer</Tab> */}
          {/* <Tab>Accessibility Tool</Tab> */}
        </TabList>

        {/* ==========================
            Validation TAB 
        ========================== */} 
        <TabPanel>
          <form onSubmit={handleValidationSubmit} className="url-form">
            <input
              type="url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="Enter website URL"
              required
            />
            <button type="submit" disabled={loading}>
              {loading ? 'Validating...' : 'Validate'}
            </button>
          </form>
          {error && <p className="error">{error}</p>}

          <div className="split-container">
            <div className="results-sidebar">
              {results && (
                <div className="results">
                  <h2>Results for {results.url}</h2>
                  <p className="compliance">
                    Fully Compliant: {results.compliant ? 'Yes' : 'No'}
                  </p>
                  <Tabs>
                    <TabList className="tab-list">
                      <Tab>Summary</Tab>
                      <Tab>Details</Tab> 
                      <Tab>Reference</Tab> 
                      <Tab>Structure</Tab> 
                      <Tab>Contrast</Tab>
                    </TabList> 
                    <TabPanel> 
                      <div className="summary-grid"> 
                        <div className="summary-box error"> 
                          Errors: {results.summary.errors} 
                        </div> 
                        <div className="summary-box contrast">
                          Contrast Errors: {results.summary.contrast_errors}
                        </div>
                        <div className="summary-box alert">
                          Alerts: {results.summary.alerts}
                        </div>
                        <div className="summary-box feature">
                          Features: {results.summary.features}
                        </div>
                        <div className="summary-box structure">
                          Structural Elements: {results.summary.structural_elements}
                        </div>
                        <div className="summary-box aria">
                          ARIA: {results.summary.aria}
                        </div> 
                      </div>
                    </TabPanel> 
                    <TabPanel>
                      <h3>Errors</h3>
                      <ul>{renderIssues(results.errors, results.suggestions)}</ul>
                      <h3>Alerts</h3>
                      <ul>{renderIssues(results.alerts, results.suggestions)}</ul>
                    </TabPanel>
                    <TabPanel>
                      <h3>Reference</h3>
                      <p> 
                        Based on WCAG 2.2 AA. For each issue, refer to help URLs
                        provided in details.
                      </p>
                    </TabPanel> 
                    <TabPanel> 
                      <h3>Structure</h3>
                      <ul> 
                        <li>Headings: {results.structural_elements.headings}</li>
                        <li>Lists: {results.structural_elements.lists}</li>
                        <li>Tables: {results.structural_elements.tables}</li>
                        <li>Landmarks: {results.structural_elements.landmarks}</li>
                      </ul> 
                      <h3>Features</h3>
                      <ul>{renderIssues(results.features, [])}</ul>
                    </TabPanel>
                    <TabPanel>
                      <h3>Contrast Errors</h3>
                      <ul>{renderIssues(results.contrast_errors, results.suggestions)}</ul>
                    </TabPanel>
                  </Tabs>
                </div> 
              )} 
            </div>
            <div className="preview-area">
              {results && (
                <> 
                  <h3>Website Preview (with Highlights)</h3>
                  {iframeError ? (
                    <p className="error">Failed to load preview: {iframeError}</p>
                  ) : ( 
                    <iframe
                      srcDoc={results.modified_html}
                      title="Website Preview with Highlights"
                      className="website-iframe"
                      onError={() =>
                        setIframeError(
                          'Unable to load highlighted preview. Check console for details.'
                        )
                      }
                      sandbox="allow-scripts allow-same-origin"
                    /> 
                  )}
                </>
              )}
            </div> 
          </div>
        </TabPanel> 
        {/* <TabPanel> 
          <div className="narration-container">
            <h2>AI Voice Narration</h2>
            <form onSubmit={handleNarrationSubmit} className="narration-form">
              <textarea
                value={narrationText}
                onChange={(e) => setNarrationText(e.target.value)}
                placeholder="Enter text for narration..."
                rows={4}
                required
              /> 
              <button type="submit" disabled={narrationLoading}>
                {narrationLoading ? 'Generating...' : 'Generate Narration'}
              </button>
            </form>

            {narrationError && <p className="error">{narrationError}</p>}

            {narrationUrl && (
              <div className="narration-result">
                <h3>Preview Narration</h3>
                <audio controls>
                  <source src={narrationUrl} type="audio/mpeg" />
                  Your browser does not support the audio element.
                </audio> 
                <p> 
                  <a href={narrationUrl} download="narration.mp3">
                    Download MP3
                  </a>
                </p>
              </div> 
            )} 
          </div>
        </TabPanel> */}
        {/* <TabPanel>
          <PDFAnalyzer />
        </TabPanel> */} 
        {/* <TabPanel>
          <AccessibilityTool />
        </TabPanel> */}
      </Tabs>
    </div>
  );
}

// Helper to render issues
function renderIssues(issues, suggestions) {
  return issues.map((issue, idx) => {
    const sug = suggestions.find((s) => s.issue_id === issue.id) || {};
    return (
      <li key={idx}> 
        <strong>{issue.description}</strong> (Impact: {issue.impact}, WCAG:{' '}
        {issue.tags?.join(', ')})
        <p> 
          Help:{' '} 
          <a href={issue.help_url} target="_blank" rel="noopener noreferrer">
            Reference 
          </a>
        </p>
        <details>
          <summary>Affected Elements ({issue.nodes?.length})</summary>
          <ul>
            {issue.nodes?.map((node, nIdx) => (
              <li key={nIdx}>
                <pre>{node.html}</pre>
              </li>
            ))}
          </ul>
        </details>
        <p>
          <strong>Suggestion:</strong> {sug.suggestion}
        </p>
        <pre>{sug.fixed_snippet}</pre>
      </li>
    );
  });
}
export default App;