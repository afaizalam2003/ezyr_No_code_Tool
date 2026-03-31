import { Handle, Position } from '@xyflow/react';
import useStore from '../store/useStore';
import './Node.css';

function ApiNode({ id, data }) {
  const updateNodeData = useStore((state) => state.updateNodeData);

  return (
    <div className="custom-node api-node">
      <Handle type="target" position={Position.Left} />
      <div className="node-header" style={{ background: '#f59e0b' }}>
        <span className="node-title">🌐 API</span>
      </div>
      <div className="node-content">
        <input
          type="text"
          className="node-input"
          value={data.url || ''}
          onChange={(e) => updateNodeData(id, { url: e.target.value })}
          placeholder="https://api.example.com"
        />
        <small style={{ color: '#94a3b8', fontSize: '11px' }}>Mock API (simulated)</small>
        {data.executionResult && (
          <div className="execution-badge">
            ✓ Response: {JSON.stringify(data.executionResult).slice(0, 30)}...
          </div>
        )}
      </div>
      <Handle type="source" position={Position.Right} />
    </div>
  );
}

export default ApiNode;
