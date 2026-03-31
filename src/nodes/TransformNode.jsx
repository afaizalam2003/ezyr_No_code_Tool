import { Handle, Position } from '@xyflow/react';
import useStore from '../store/useStore';
import './Node.css';

function TransformNode({ id, data }) {
  const updateNodeData = useStore((state) => state.updateNodeData);

  return (
    <div className="custom-node transform-node">
      <Handle type="target" position={Position.Left} />
      <div className="node-header" style={{ background: '#8b5cf6' }}>
        <span className="node-title">⚡ Transform</span>
      </div>
      <div className="node-content">
        <select
          className="node-select"
          value={data.operation || 'uppercase'}
          onChange={(e) => updateNodeData(id, { operation: e.target.value })}
        >
          <option value="uppercase">UPPERCASE</option>
          <option value="lowercase">lowercase</option>
          <option value="reverse">Reverse</option>
          <option value="length">Get Length</option>
          <option value="parseJSON">Parse JSON</option>
          <option value="stringify">Stringify</option>
        </select>
        {data.executionResult && (
          <div className="execution-badge">
            ✓ Output: {JSON.stringify(data.executionResult).slice(0, 30)}...
          </div>
        )}
      </div>
      <Handle type="source" position={Position.Right} />
    </div>
  );
}

export default TransformNode;
