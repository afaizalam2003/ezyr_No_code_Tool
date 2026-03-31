import { FileInput, Zap, Globe, GitBranch, FileOutput, Brain, Terminal } from 'lucide-react';
import './Sidebar.css';

const blockTypes = [
  {
    type: 'inputNode',
    label: 'Input',
    icon: FileInput,
    color: '#3b82f6',
    description: 'Source of data'
  },
  {
    type: 'transformNode',
    label: 'Transform',
    icon: Zap,
    color: '#8b5cf6',
    description: 'Modify data'
  },
  {
    type: 'apiNode',
    label: 'API',
    icon: Globe,
    color: '#f59e0b',
    description: 'External call'
  },
  {
    type: 'conditionNode',
    label: 'Condition',
    icon: GitBranch,
    color: '#f97316',
    description: 'If/else routing'
  },
  {
    type: 'outputNode',
    label: 'Output',
    icon: FileOutput,
    color: '#10b981',
    description: 'Display result'
  },
  {
    type: 'aiNode',
    label: 'AI Prompt',
    icon: Brain,
    color: '#d946ef',
    description: 'LLM completion'
  },
  {
    type: 'customCodeNode',
    label: 'Custom Script',
    icon: Terminal,
    color: '#f43f5e',
    description: 'Write raw JS'
  }
];

function Sidebar() {
  const onDragStart = (event, nodeType) => {
    event.dataTransfer.setData('application/reactflow', nodeType);
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <h3>Blocks</h3>
        <span className="sidebar-subtitle">Drag to canvas</span>
      </div>
      <div className="block-library">
        {blockTypes.map((block) => {
          const Icon = block.icon;
          return (
            <div
              key={block.type}
              className="block-item"
              draggable
              onDragStart={(e) => onDragStart(e, block.type)}
              style={{ borderLeftColor: block.color }}
            >
              <div className="block-icon" style={{ color: block.color }}>
                <Icon size={20} />
              </div>
              <div className="block-info">
                <div className="block-label">{block.label}</div>
                <div className="block-description">{block.description}</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Sidebar;
