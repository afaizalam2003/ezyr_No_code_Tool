import { useCallback, useRef, useEffect } from 'react';
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';

import useStore from '../store/useStore';
import InputNode from '../nodes/InputNode';
import TransformNode from '../nodes/TransformNode';
import ApiNode from '../nodes/ApiNode';
import ConditionNode from '../nodes/ConditionNode';
import OutputNode from '../nodes/OutputNode';
import AiNode from '../nodes/AiNode';
import CustomCodeNode from '../nodes/CustomCodeNode';
import { executeFlow } from '../workers/executor';

import './Canvas.css';

const nodeTypes = {
  inputNode: InputNode,
  transformNode: TransformNode,
  apiNode: ApiNode,
  conditionNode: ConditionNode,
  outputNode: OutputNode,
  aiNode: AiNode,
  customCodeNode: CustomCodeNode,
};

function Canvas({ isRunning, setIsRunning, executionResults, setExecutionResults }) {
  const reactFlowWrapper = useRef(null);
  
  const { nodes, edges, onNodesChange, onEdgesChange, onConnect, addNode, setExecutionResult } = useStore();

  const onDragOver = useCallback((event) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const onDrop = useCallback(
    (event) => {
      event.preventDefault();

      const type = event.dataTransfer.getData('application/reactflow');
      if (!type) return;

      const position = {
        x: event.clientX - 360, // Approximate offset
        y: event.clientY - 100,
      };

      addNode(type, position);
    },
    [addNode]
  );

  // Execute flow when isRunning changes to true
  useEffect(() => {
    if (isRunning) {
      executeFlow(nodes, edges, setExecutionResults).then(() => {
        setIsRunning(false);
      });
    }
  }, [isRunning]);

  // Update nodes with execution results
  useEffect(() => {
    Object.entries(executionResults).forEach(([nodeId, result]) => {
      setExecutionResult(nodeId, result);
    });
  }, [executionResults, setExecutionResult]);

  return (
    <div className="canvas-container" ref={reactFlowWrapper}>
      <ReactFlow
        nodes={nodes}
        edges={edges.map(e => ({ ...e, animated: isRunning, style: isRunning ? { stroke: '#d946ef', strokeWidth: 2, filter: 'drop-shadow(0 0 5px #d946ef)' } : {} }))}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onDrop={onDrop}
        onDragOver={onDragOver}
        nodeTypes={nodeTypes}
        fitView
        className="react-flow-dark"
      >
        <Background color="#334155" gap={20} />
        <Controls />
        <MiniMap
          nodeColor={(node) => {
            const colors = {
              inputNode: '#3b82f6',
              transformNode: '#8b5cf6',
              apiNode: '#f59e0b',
              conditionNode: '#f97316',
              outputNode: '#10b981',
              aiNode: '#d946ef',
              customCodeNode: '#f43f5e',
            };
            return colors[node.type] || '#64748b';
          }}
          maskColor="rgba(15, 17, 23, 0.8)"
        />
      </ReactFlow>
    </div>
  );
}

export default Canvas;
