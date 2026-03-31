import { Handle, Position } from '@xyflow/react';
import useStore from '../store/useStore';
import './Node.css';

function CustomCodeNode({ id, data }) {
  const updateNodeData = useStore((state) => state.updateNodeData);

  return (
    <div className="custom-node custom-code-node">
      <Handle type="target" position={Position.Left} />
      <div className="node-header" style={{ background: '#f43f5e' }}>
        <span className="node-title">💻 Custom Script</span>
      </div>
      <div className="node-content">
        <textarea
          className="node-input"
          placeholder="return input + ' modified';"
          value={data.code || ''}
          onChange={(e) => updateNodeData(id, { code: e.target.value })}
          rows={4}
          style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '12px' }}
        />
        {data.executionResult && (
          <div className="execution-badge">
            ✓ Output: {typeof data.executionResult === 'object' ? JSON.stringify(data.executionResult).slice(0, 30) : String(data.executionResult).slice(0, 30)}...
          </div>
        )}
      </div>
      <Handle type="source" position={Position.Right} />
    </div>
  );
}

export default CustomCodeNode;
