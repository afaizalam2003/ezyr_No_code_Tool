import { Handle, Position } from '@xyflow/react';
import './Node.css';

function OutputNode({ data }) {
  return (
    <div className="custom-node output-node">
      <Handle type="target" position={Position.Left} />
      <div className="node-header" style={{ background: '#10b981' }}>
        <span className="node-title">📤 Output</span>
      </div>
      <div className="node-content">
        {data.executionResult ? (
          <div className="output-result">
            <pre>{JSON.stringify(data.executionResult, null, 2)}</pre>
          </div>
        ) : (
          <div className="output-placeholder">Waiting for data...</div>
        )}
      </div>
    </div>
  );
}

export default OutputNode;
