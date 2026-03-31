import { useState } from 'react';
import Canvas from './components/Canvas';
import Sidebar from './components/Sidebar';
import CodeViewer from './components/CodeViewer';
import TopBar from './components/TopBar';
import './App.css';

function App() {
  const [isRunning, setIsRunning] = useState(false);
  const [executionResults, setExecutionResults] = useState({});

  return (
    <div className="app">
      <TopBar 
        isRunning={isRunning}
        onRun={() => setIsRunning(true)}
        onStop={() => setIsRunning(false)}
      />
      <div className="main-layout">
        <Sidebar />
        <div className="center-panel">
          <Canvas 
            isRunning={isRunning}
            setIsRunning={setIsRunning}
            executionResults={executionResults}
            setExecutionResults={setExecutionResults}
          />
        </div>
        <CodeViewer executionResults={executionResults} />
      </div>
    </div>
  );
}

export default App;
