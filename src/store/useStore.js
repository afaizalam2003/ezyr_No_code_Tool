import { create } from 'zustand';
import { addEdge, applyNodeChanges, applyEdgeChanges } from '@xyflow/react';

const useStore = create((set, get) => ({
  // ── Marketplace ──────────────────────────────────────────────
  marketplaceSubsystems: [],

  publishSubsystem: (subsystem) => {
    set({ marketplaceSubsystems: [subsystem, ...get().marketplaceSubsystems] });
  },

  installSubsystem: (subsystem) => {
    // Offset installed nodes so they don't overlap existing ones
    const offset = { x: 100 + Math.random() * 80, y: 100 + Math.random() * 80 };
    const newNodes = subsystem.nodes.map((n) => ({
      ...n,
      id: `${n.id}-inst-${Date.now()}`,
      position: { x: n.position.x + offset.x, y: n.position.y + offset.y },
    }));
    const idMap = {};
    subsystem.nodes.forEach((n, i) => { idMap[n.id] = newNodes[i].id; });
    const newEdges = subsystem.edges.map((e) => ({
      ...e,
      id: `${e.id}-inst-${Date.now()}`,
      source: idMap[e.source] || e.source,
      target: idMap[e.target] || e.target,
    }));
    set({
      nodes: [...get().nodes, ...newNodes],
      edges: [...get().edges, ...newEdges],
    });
  },

  // ── Canvas ───────────────────────────────────────────────────
  nodes: [
    {
      id: 'input-1',
      type: 'inputNode',
      position: { x: 100, y: 200 },
      data: { label: 'Input', value: 'hello world' }
    },
    {
      id: 'transform-1',
      type: 'transformNode',
      position: { x: 400, y: 200 },
      data: { label: 'Transform', operation: 'uppercase' }
    },
    {
      id: 'output-1',
      type: 'outputNode',
      position: { x: 700, y: 200 },
      data: { label: 'Output', value: '' }
    }
  ],
  edges: [
    { id: 'e1-2', source: 'input-1', target: 'transform-1', animated: false },
    { id: 'e2-3', source: 'transform-1', target: 'output-1', animated: false }
  ],

  onNodesChange: (changes) => {
    set({
      nodes: applyNodeChanges(changes, get().nodes),
    });
  },

  onEdgesChange: (changes) => {
    set({
      edges: applyEdgeChanges(changes, get().edges),
    });
  },

  onConnect: (connection) => {
    set({
      edges: addEdge({ ...connection, animated: false }, get().edges),
    });
  },

  addNode: (type, position) => {
    const id = `${type}-${Date.now()}`;
    const nodeDefaults = {
      inputNode: { label: 'Input', value: '' },
      transformNode: { label: 'Transform', operation: 'uppercase' },
      apiNode: { label: 'API', url: 'https://api.example.com' },
      conditionNode: { label: 'Condition', condition: 'value > 10' },
      outputNode: { label: 'Output', value: '' },
      aiNode: { label: 'AI Prompt', prompt: 'Summarize this: {input}' },
      customCodeNode: { label: 'Custom Script', code: 'return input;' }
    };

    const newNode = {
      id,
      type,
      position,
      data: nodeDefaults[type] || { label: type }
    };

    set({ nodes: [...get().nodes, newNode] });
  },

  updateNodeData: (nodeId, data) => {
    set({
      nodes: get().nodes.map((node) =>
        node.id === nodeId
          ? { ...node, data: { ...node.data, ...data } }
          : node
      ),
    });
  },

  clearCanvas: () => {
    set({ nodes: [], edges: [] });
  },

  setExecutionResult: (nodeId, result) => {
    set({
      nodes: get().nodes.map((node) =>
        node.id === nodeId
          ? { ...node, data: { ...node.data, executionResult: result } }
          : node
      ),
    });
  },

  animateEdge: (edgeId, animated) => {
    set({
      edges: get().edges.map((edge) =>
        edge.id === edgeId
          ? { ...edge, animated, style: animated ? { stroke: '#6366f1', strokeWidth: 2 } : {} }
          : edge
      ),
    });
  }
}));

export default useStore;
export { useStore };
