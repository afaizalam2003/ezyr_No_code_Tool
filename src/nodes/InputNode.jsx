import { Handle, Position } from '@xyflow/react';
import useStore from '../store/useStore';
import './Node.css';

function InputNode({ id, data }) {
  const updateNodeData = useStore((state) => state.updateNodeData);

  return (
    <div className="custom-node input-node">
      <div className="node-header" style={{ background: '#3b82f6' }}>
        <span className="node-title">📥 Input</span>
      </div>
      <div className="node-content">
        <textarea
          className="node-input"
          value={data.value || ''}
          onChange={(e) => updateNodeData(id, { value: e.target.value })}
          placeholder="Enter data..."
          rows={3}
        />
        {data.executionResult && (
          <div className="execution-badge">
            ✓ Sent: {JSON.stringify(data.executionResult).slice(0, 30)}...
          </div>
        )}
      </div>
      <Handle type="source" position={Position.Right} />
    </div>
  );
}

export default InputNode;
