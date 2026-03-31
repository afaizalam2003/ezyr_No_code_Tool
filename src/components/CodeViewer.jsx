import Editor from '@monaco-editor/react';
import { Code, Terminal } from 'lucide-react';
import { useState } from 'react';
import useStore from '../store/useStore';
import './CodeViewer.css';

function CodeViewer({ executionResults }) {
  const [tab, setTab] = useState('code'); // 'code' or 'log'
  const { nodes, edges } = useStore();
  const hasResults = Object.keys(executionResults).length > 0;

  const generateCode = () => {
    let code = '// Ezyr Visual Flow -> JavaScript Code Generation\n\n';
    nodes.forEach(node => {
      code += `// ${node.data.label || node.type} (${node.id})\n`;
      if (node.type === 'inputNode') {
        code += `const ${node.id.replace(/-/g,'_')} = ${JSON.stringify(node.data.value || '')};\n`;
      } else if (node.type === 'transformNode') {
        const sourceEdge = edges.find(e => e.target === node.id);
        const sourceVar = sourceEdge ? sourceEdge.source.replace(/-/g,'_') : 'null';
        code += `const ${node.id.replace(/-/g,'_')} = executeTransform(${sourceVar}, '${node.data.operation || 'uppercase'}');\n`;
      } else if (node.type === 'aiNode') {
        const sourceEdge = edges.find(e => e.target === node.id);
        const sourceVar = sourceEdge ? sourceEdge.source.replace(/-/g,'_') : '""';
        code += `const ${node.id.replace(/-/g,'_')} = await callLLM(\`${node.data.prompt || '{input}'}\`.replace('{input}', ${sourceVar}));\n`;
      } else if (node.type === 'conditionNode') {
        const sourceEdge = edges.find(e => e.target === node.id);
        const sourceVar = sourceEdge ? sourceEdge.source.replace(/-/g,'_') : 'null';
        code += `const ${node.id.replace(/-/g,'_')} = evaluateCondition(${sourceVar}, '${node.data.condition || 'true'}');\n`;
      } else if (node.type === 'apiNode') {
        const sourceEdge = edges.find(e => e.target === node.id);
        const sourceVar = sourceEdge ? sourceEdge.source.replace(/-/g,'_') : 'null';
        code += `const ${node.id.replace(/-/g,'_')} = await fetchAPI('${node.data.url}', { body: ${sourceVar} });\n`;
      } else if (node.type === 'customCodeNode') {
        const sourceEdge = edges.find(e => e.target === node.id);
        const sourceVar = sourceEdge ? sourceEdge.source.replace(/-/g,'_') : 'null';
        code += `const ${node.id.replace(/-/g,'_')} = await (async (input) => {\n  ${node.data.code?.replace(/\n/g, '\n  ') || 'return input;'}\n})(${sourceVar});\n`;
      } else if (node.type === 'outputNode') {
        const sourceEdge = edges.find(e => e.target === node.id);
        const sourceVar = sourceEdge ? sourceEdge.source.replace(/-/g,'_') : 'null';
        code += `console.log("Output: ", ${sourceVar});\n`;
      } else {
        code += `// Implementation for ${node.type} omitted\n`;
      }
      code += '\n';
    });
    return code;
  };

  return (
    <div className="code-viewer">
      <div className="code-viewer-header" style={{ display: 'flex', gap: '20px', padding: '10px 15px' }}>
        <div 
          onClick={() => setTab('code')} 
          style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px', opacity: tab === 'code' ? 1 : 0.5, fontWeight: tab === 'code' ? 600 : 400 }}
        >
          <Code size={16} /> Generated Code
        </div>
        <div 
          onClick={() => setTab('log')} 
          style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px', opacity: tab === 'log' ? 1 : 0.5, fontWeight: tab === 'log' ? 600 : 400 }}
        >
          <Terminal size={16} /> Execution Log
        </div>
      </div>
      <div className="code-viewer-content">
        {tab === 'code' ? (
          <div style={{ flex: 1, borderRadius: '12px', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.1)', boxShadow: '0 8px 24px rgba(0,0,0,0.4)', background: '#1e1e1e' }}>
            <Editor
              height="100%"
              defaultLanguage="javascript"
              theme="vs-dark"
              value={generateCode()}
              options={{ readOnly: true, minimap: { enabled: false }, fontSize: 13, scrollBeyondLastLine: false, padding: { top: 16 } }}
            />
          </div>
        ) : !hasResults ? (
          <div className="code-viewer-empty">
            Click <strong>Run</strong> to see execution flow log
          </div>
        ) : (
          <div className="execution-log">
            {Object.entries(executionResults).map(([nodeId, result]) => (
              <div key={nodeId} className="log-entry">
                <div className="log-node-id">{nodeId}</div>
                <div className="log-arrow">→</div>
                <div className="log-result">
                  <pre>{JSON.stringify(result, null, 2)}</pre>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default CodeViewer;
