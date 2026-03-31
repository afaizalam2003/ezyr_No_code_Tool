import { useState } from 'react';
import { X, Package, Upload, Tag, Info } from 'lucide-react';
import useStore from '../store/useStore';
import './PublishModal.css';

const CATEGORIES = ['AI', 'Data', 'API', 'Automation', 'Utility', 'Analytics'];

function PublishModal({ onClose, onPublished }) {
  const nodes = useStore((s) => s.nodes);
  const edges = useStore((s) => s.edges);
  const publishSubsystem = useStore((s) => s.publishSubsystem);

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Utility');
  const [tags, setTags] = useState('');
  const [price, setPrice] = useState('0');
  const [author, setAuthor] = useState('');
  const [published, setPublished] = useState(false);
  const [error, setError] = useState('');

  const handlePublish = () => {
    if (!name.trim()) { setError('Give your subsystem a name.'); return; }
    if (!description.trim()) { setError('Add a short description.'); return; }
    if (!author.trim()) { setError('Enter your handle / name.'); return; }
    if (nodes.length === 0) { setError('Your canvas is empty — add some blocks first.'); return; }

    const tagList = tags
      .split(',')
      .map((t) => t.trim().toLowerCase().replace(/^#/, ''))
      .filter(Boolean);

    const subsystem = {
      id: `ss-pub-${Date.now()}`,
      name: name.trim(),
      author: author.trim(),
      description: description.trim(),
      category,
      tags: tagList.length ? tagList : [category.toLowerCase()],
      price: Math.max(0, parseInt(price, 10) || 0),
      downloads: 0,
      rating: 5.0,
      reviews: 0,
      nodes: nodes.map((n) => ({
        ...n,
        id: `${subsystem_id_prefix(n.id)}-${Date.now()}`,
        position: { x: n.position.x, y: n.position.y },
      })),
      edges: [],
    };

    // Remap edge source/target ids to match new node ids
    const idMap = {};
    nodes.forEach((n, i) => {
      idMap[n.id] = subsystem.nodes[i].id;
    });
    subsystem.edges = edges.map((e) => ({
      ...e,
      id: `e-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      source: idMap[e.source] || e.source,
      target: idMap[e.target] || e.target,
      animated: false,
    }));

    publishSubsystem(subsystem);
    setPublished(true);
    setTimeout(() => {
      onPublished?.();
      onClose();
    }, 1800);
  };

  return (
    <div className="publish-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="publish-modal">
        <div className="publish-header">
          <div className="publish-title">
            <Upload size={20} />
            <div>
              <h2>Publish Subsystem</h2>
              <span>Package your canvas and share it on the Marketplace</span>
            </div>
          </div>
          <button className="publish-close" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        {published ? (
          <div className="publish-success">
            <div className="success-icon">🚀</div>
            <h3>Published!</h3>
            <p>Your subsystem is now live on the Marketplace.</p>
          </div>
        ) : (
          <div className="publish-body">
            <div className="canvas-preview-info">
              <Info size={14} />
              <span>
                Publishing <strong>{nodes.length} block{nodes.length !== 1 ? 's' : ''}</strong> and{' '}
                <strong>{edges.length} connection{edges.length !== 1 ? 's' : ''}</strong> from your current canvas.
              </span>
            </div>

            {error && <div className="publish-error">{error}</div>}

            <div className="publish-form">
              <label>
                <span>Subsystem Name <em>*</em></span>
                <input
                  type="text"
                  placeholder="e.g. AI Email Formatter"
                  value={name}
                  onChange={(e) => { setName(e.target.value); setError(''); }}
                />
              </label>

              <label>
                <span>Your Handle / Name <em>*</em></span>
                <input
                  type="text"
                  placeholder="e.g. faiz.alam"
                  value={author}
                  onChange={(e) => { setAuthor(e.target.value); setError(''); }}
                />
              </label>

              <label>
                <span>Description <em>*</em></span>
                <textarea
                  rows={3}
                  placeholder="What does this subsystem do? Who should use it?"
                  value={description}
                  onChange={(e) => { setDescription(e.target.value); setError(''); }}
                />
              </label>

              <div className="form-row">
                <label>
                  <span>Category</span>
                  <select value={category} onChange={(e) => setCategory(e.target.value)}>
                    {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
                  </select>
                </label>

                <label>
                  <span>Price (₹) — 0 = Free</span>
                  <input
                    type="number"
                    min="0"
                    placeholder="0"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                  />
                </label>
              </div>

              <label>
                <span>
                  <Tag size={13} style={{ display: 'inline', marginRight: 4 }} />
                  Tags (comma-separated)
                </span>
                <input
                  type="text"
                  placeholder="e.g. ai, nlp, automation"
                  value={tags}
                  onChange={(e) => setTags(e.target.value)}
                />
              </label>
            </div>

            <div className="publish-actions">
              <button className="btn-cancel" onClick={onClose}>Cancel</button>
              <button className="btn-publish" onClick={handlePublish}>
                <Upload size={15} />
                Publish to Marketplace
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// helper — strips existing timestamp suffix so new ids are clean
function subsystem_id_prefix(id) {
  return id.replace(/-\d+$/, '').replace(/-[a-z0-9]{4,}$/, '');
}

export default PublishModal;
