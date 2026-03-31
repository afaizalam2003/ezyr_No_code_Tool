import { useState } from 'react';
import { X, Search, Star, Download, Package, Tag, User, Zap, Globe, Brain, GitBranch, BarChart2, Mail, Lock, Database, ShoppingCart } from 'lucide-react';
import useStore from '../store/useStore';
import './Marketplace.css';

const CATEGORIES = ['All', 'AI', 'Data', 'API', 'Automation', 'Utility', 'Analytics'];

const CATEGORY_ICONS = {
  AI: Brain,
  Data: Database,
  API: Globe,
  Automation: Zap,
  Utility: Package,
  Analytics: BarChart2,
  Mail,
  Security: Lock,
};

const SUBSYSTEMS = [
  {
    id: 'ss-1',
    name: 'AI Text Summarizer',
    author: 'faiz.alam',
    description: 'Accepts raw text input, runs it through an LLM prompt, and outputs a clean summary. Plug-and-play into any pipeline.',
    category: 'AI',
    downloads: 1420,
    rating: 4.8,
    reviews: 34,
    price: 0,
    tags: ['ai', 'llm', 'nlp'],
    nodes: [
      { id: 'ss1-input', type: 'inputNode', position: { x: 80, y: 160 }, data: { label: 'Text Input', value: 'Paste your text here...' } },
      { id: 'ss1-ai', type: 'aiNode', position: { x: 340, y: 160 }, data: { label: 'Summarize', prompt: 'Summarize this in 3 sentences: {input}' } },
      { id: 'ss1-output', type: 'outputNode', position: { x: 600, y: 160 }, data: { label: 'Summary Output', value: '' } },
    ],
    edges: [
      { id: 'ss1-e1', source: 'ss1-input', target: 'ss1-ai', animated: false },
      { id: 'ss1-e2', source: 'ss1-ai', target: 'ss1-output', animated: false },
    ],
  },
  {
    id: 'ss-2',
    name: 'REST → Transform → Output',
    author: 'manav.bathija',
    description: 'Fetch data from any REST endpoint, transform it (uppercase, JSON parse, etc.) and pipe it to output. Great for API dashboards.',
    category: 'API',
    downloads: 892,
    rating: 4.5,
    reviews: 19,
    price: 0,
    tags: ['api', 'rest', 'transform'],
    nodes: [
      { id: 'ss2-api', type: 'apiNode', position: { x: 80, y: 160 }, data: { label: 'REST Fetch', url: 'https://jsonplaceholder.typicode.com/todos/1' } },
      { id: 'ss2-transform', type: 'transformNode', position: { x: 340, y: 160 }, data: { label: 'Parse & Format', operation: 'uppercase' } },
      { id: 'ss2-output', type: 'outputNode', position: { x: 600, y: 160 }, data: { label: 'Result', value: '' } },
    ],
    edges: [
      { id: 'ss2-e1', source: 'ss2-api', target: 'ss2-transform', animated: false },
      { id: 'ss2-e2', source: 'ss2-transform', target: 'ss2-output', animated: false },
    ],
  },
  {
    id: 'ss-3',
    name: 'Conditional Router',
    author: 'jaanam.c',
    description: 'Takes a numeric input, routes it through an if/else condition, and branches to two different outputs. Useful for any decision-based logic.',
    category: 'Utility',
    downloads: 2100,
    rating: 4.9,
    reviews: 52,
    price: 0,
    tags: ['condition', 'routing', 'logic'],
    nodes: [
      { id: 'ss3-input', type: 'inputNode', position: { x: 80, y: 200 }, data: { label: 'Number In', value: '42' } },
      { id: 'ss3-cond', type: 'conditionNode', position: { x: 320, y: 200 }, data: { label: 'Route', condition: 'value > 10' } },
      { id: 'ss3-out1', type: 'outputNode', position: { x: 580, y: 100 }, data: { label: 'True Path', value: '' } },
      { id: 'ss3-out2', type: 'outputNode', position: { x: 580, y: 300 }, data: { label: 'False Path', value: '' } },
    ],
    edges: [
      { id: 'ss3-e1', source: 'ss3-input', target: 'ss3-cond', animated: false },
      { id: 'ss3-e2', source: 'ss3-cond', target: 'ss3-out1', animated: false },
      { id: 'ss3-e3', source: 'ss3-cond', target: 'ss3-out2', animated: false },
    ],
  },
  {
    id: 'ss-4',
    name: 'Sentiment Classifier',
    author: 'faiz.alam',
    description: 'Classifies any input text as Positive, Negative, or Neutral using a custom AI prompt. Ideal for feedback pipelines.',
    category: 'AI',
    downloads: 670,
    rating: 4.6,
    reviews: 15,
    price: 199,
    tags: ['ai', 'sentiment', 'classification'],
    nodes: [
      { id: 'ss4-input', type: 'inputNode', position: { x: 80, y: 160 }, data: { label: 'Review Text', value: 'The product is amazing!' } },
      { id: 'ss4-ai', type: 'aiNode', position: { x: 340, y: 160 }, data: { label: 'Classify Sentiment', prompt: 'Classify as Positive, Negative, or Neutral: {input}' } },
      { id: 'ss4-output', type: 'outputNode', position: { x: 600, y: 160 }, data: { label: 'Sentiment', value: '' } },
    ],
    edges: [
      { id: 'ss4-e1', source: 'ss4-input', target: 'ss4-ai', animated: false },
      { id: 'ss4-e2', source: 'ss4-ai', target: 'ss4-output', animated: false },
    ],
  },
  {
    id: 'ss-5',
    name: 'Data Normalizer',
    author: 'devs.ezyr',
    description: 'Takes raw CSV-like input, transforms it to lowercase trimmed values, and outputs a clean data structure. Great for data cleaning flows.',
    category: 'Data',
    downloads: 445,
    rating: 4.3,
    reviews: 11,
    price: 0,
    tags: ['data', 'clean', 'normalize'],
    nodes: [
      { id: 'ss5-input', type: 'inputNode', position: { x: 80, y: 160 }, data: { label: 'Raw Data', value: '  Hello World  ' } },
      { id: 'ss5-t1', type: 'transformNode', position: { x: 300, y: 100 }, data: { label: 'Trim', operation: 'trim' } },
      { id: 'ss5-t2', type: 'transformNode', position: { x: 300, y: 240 }, data: { label: 'Lowercase', operation: 'lowercase' } },
      { id: 'ss5-output', type: 'outputNode', position: { x: 560, y: 160 }, data: { label: 'Clean Data', value: '' } },
    ],
    edges: [
      { id: 'ss5-e1', source: 'ss5-input', target: 'ss5-t1', animated: false },
      { id: 'ss5-e2', source: 'ss5-input', target: 'ss5-t2', animated: false },
      { id: 'ss5-e3', source: 'ss5-t1', target: 'ss5-output', animated: false },
      { id: 'ss5-e4', source: 'ss5-t2', target: 'ss5-output', animated: false },
    ],
  },
  {
    id: 'ss-6',
    name: 'Custom Script Boilerplate',
    author: 'community',
    description: 'A ready-to-edit custom script node wired to an input and output. Start writing logic immediately — no setup needed.',
    category: 'Utility',
    downloads: 3200,
    rating: 4.7,
    reviews: 88,
    price: 0,
    tags: ['script', 'boilerplate', 'js'],
    nodes: [
      { id: 'ss6-input', type: 'inputNode', position: { x: 80, y: 160 }, data: { label: 'Input', value: 'data' } },
      { id: 'ss6-code', type: 'customCodeNode', position: { x: 340, y: 160 }, data: { label: 'Your Logic Here', code: 'return input.toUpperCase();' } },
      { id: 'ss6-output', type: 'outputNode', position: { x: 600, y: 160 }, data: { label: 'Output', value: '' } },
    ],
    edges: [
      { id: 'ss6-e1', source: 'ss6-input', target: 'ss6-code', animated: false },
      { id: 'ss6-e2', source: 'ss6-code', target: 'ss6-output', animated: false },
    ],
  },
];

function StarRating({ rating }) {
  return (
    <div className="star-rating">
      {[1, 2, 3, 4, 5].map((s) => (
        <Star
          key={s}
          size={12}
          className={s <= Math.round(rating) ? 'star filled' : 'star'}
        />
      ))}
      <span className="rating-val">{rating}</span>
    </div>
  );
}

function SubsystemCard({ subsystem, onInstall, installed }) {
  const CatIcon = CATEGORY_ICONS[subsystem.category] || Package;

  return (
    <div className="ss-card">
      <div className="ss-card-header">
        <div className="ss-cat-badge">
          <CatIcon size={13} />
          {subsystem.category}
        </div>
        {subsystem.price > 0 ? (
          <div className="ss-price paid">₹{subsystem.price}</div>
        ) : (
          <div className="ss-price free">Free</div>
        )}
      </div>

      <h3 className="ss-name">{subsystem.name}</h3>
      <p className="ss-desc">{subsystem.description}</p>

      <div className="ss-tags">
        {subsystem.tags.map((t) => (
          <span key={t} className="ss-tag">#{t}</span>
        ))}
      </div>

      <div className="ss-meta">
        <div className="ss-author">
          <User size={12} />
          {subsystem.author}
        </div>
        <StarRating rating={subsystem.rating} />
      </div>

      <div className="ss-footer">
        <div className="ss-downloads">
          <Download size={13} />
          {subsystem.downloads.toLocaleString()}
        </div>
        <button
          className={`ss-install-btn ${installed ? 'installed' : ''}`}
          onClick={() => onInstall(subsystem)}
          disabled={installed}
        >
          {installed ? '✓ Installed' : 'Install'}
        </button>
      </div>
    </div>
  );
}

function Marketplace({ onClose }) {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [installedIds, setInstalledIds] = useState(new Set());
  const installSubsystem = useStore((s) => s.installSubsystem);
  const marketplaceSubsystems = useStore((s) => s.marketplaceSubsystems);

  const allSubsystems = [...SUBSYSTEMS, ...marketplaceSubsystems];

  const filtered = allSubsystems.filter((ss) => {
    const matchCat = category === 'All' || ss.category === category;
    const matchSearch =
      !search ||
      ss.name.toLowerCase().includes(search.toLowerCase()) ||
      ss.description.toLowerCase().includes(search.toLowerCase()) ||
      ss.tags.some((t) => t.includes(search.toLowerCase()));
    return matchCat && matchSearch;
  });

  const handleInstall = (subsystem) => {
    installSubsystem(subsystem);
    setInstalledIds((prev) => new Set([...prev, subsystem.id]));
  };

  return (
    <div className="marketplace-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="marketplace-modal">
        <div className="marketplace-header">
          <div className="marketplace-title-row">
            <div className="marketplace-title">
              <ShoppingCart size={22} />
              <div>
                <h2>Subsystem Marketplace</h2>
                <span>Install ready-made pipelines onto your canvas</span>
              </div>
            </div>
            <button className="marketplace-close" onClick={onClose}>
              <X size={20} />
            </button>
          </div>

          <div className="marketplace-toolbar">
            <div className="search-box">
              <Search size={16} />
              <input
                type="text"
                placeholder="Search subsystems..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                autoFocus
              />
            </div>
            <div className="category-tabs">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  className={`cat-tab ${category === cat ? 'active' : ''}`}
                  onClick={() => setCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="marketplace-body">
          {filtered.length === 0 ? (
            <div className="marketplace-empty">
              <Package size={40} />
              <p>No subsystems match your search.</p>
            </div>
          ) : (
            <div className="ss-grid">
              {filtered.map((ss) => (
                <SubsystemCard
                  key={ss.id}
                  subsystem={ss}
                  onInstall={handleInstall}
                  installed={installedIds.has(ss.id)}
                />
              ))}
            </div>
          )}
        </div>

        <div className="marketplace-footer">
          <span>{filtered.length} subsystem{filtered.length !== 1 ? 's' : ''} available</span>
          <span>Published subsystems appear here after publishing from your canvas</span>
        </div>
      </div>
    </div>
  );
}

export default Marketplace;
