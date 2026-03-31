import { Handle, Position } from '@xyflow/react';
import useStore from '../store/useStore';
import './Node.css';

function ConditionNode({ id, data }) {
  const updateNodeData = useStore((state) => state.updateNodeData);

  return (
    <div className="custom-node condition-node">
      <Handle type="target" position={Position.Left} />
      <div className="node-header" style={{ background: '#f97316' }}>
        <span className="node-title">🔀 Condition</span>
      </div>
      <div className="node-content">
        <input
          type="text"
          className="node-input"
          value={data.condition || ''}
          onChange={(e) => updateNodeData(id, { condition: e.target.value })}
          placeholder="value > 10"
        />
        {data.executionResult !== undefined && (
          <div className="execution-badge">
            ✓ Result: {data.executionResult ? 'TRUE' : 'FALSE'}
          </div>
        )}
      </div>
      <Handle type="source" position={Position.Right} id="true" style={{ top: '30%' }} />
      <Handle type="source" position={Position.Right} id="false" style={{ top: '70%' }} />
    </div>
  );
}

export default ConditionNode;
