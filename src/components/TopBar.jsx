import { Play, Square, Trash2 } from 'lucide-react';
import useStore from '../store/useStore';
import './TopBar.css';

function TopBar({ isRunning, onRun, onStop }) {
  const clearCanvas = useStore((state) => state.clearCanvas);

  return (
    <div className="topbar">
      <div className="topbar-left">
        <h1 className="topbar-title">Ezyr Canvas</h1>
        <span className="topbar-tagline">Glass Box Visual Engineering</span>
      </div>
      <div className="topbar-controls">
        {!isRunning ? (
          <button className="btn btn-primary" onClick={onRun}>
            <Play size={16} />
            Run
          </button>
        ) : (
          <button className="btn btn-danger" onClick={onStop}>
            <Square size={16} />
            Stop
          </button>
        )}
        <button className="btn btn-secondary" onClick={clearCanvas}>
          <Trash2 size={16} />
          Clear
        </button>
      </div>
    </div>
  );
}

export default TopBar;
