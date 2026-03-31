import { Handle, Position } from '@xyflow/react';
import useStore from '../store/useStore';
import './Node.css';

function AiNode({ id, data }) {
  const updateNodeData = useStore((state) => state.updateNodeData);

  return (
    <div className="custom-node ai-node">
      <Handle type="target" position={Position.Left} />
      <div className="node-header" style={{ background: '#d946ef' }}>
        <span className="node-title">🧠 AI Prompt</span>
      </div>
      <div className="node-content">
        <textarea
          className="node-input"
          placeholder="Enter prompt template... Use {input} for data"
          value={data.prompt || 'Summarize this: {input}'}
          onChange={(e) => updateNodeData(id, { prompt: e.target.value })}
          rows={3}
        />
        {data.executionResult && (
          <div className="execution-badge">
            ✓ Output: {typeof data.executionResult === 'string' ? data.executionResult.slice(0, 30) : 'Done'}...
          </div>
        )}
      </div>
      <Handle type="source" position={Position.Right} />
    </div>
  );
}

export default AiNode;
