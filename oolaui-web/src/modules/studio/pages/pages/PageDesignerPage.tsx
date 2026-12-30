import { useRef, useState } from 'react';

type Block = { id: number; type: string; text: string; body?: string };

const tools = [
  ['heading', 'Heading'],
  ['text', 'Text block'],
  ['button', 'Button'],
  ['card', 'Card'],
  ['image', 'Image placeholder'],
  ['divider', 'Divider'],
];

export default function PageDesignerPage() {
  const [blocks, setBlocks] = useState<Block[]>([]);
  const [selected, setSelected] = useState<number | null>(null);
  const [pageName, setPageName] = useState('Untitled page');
  const nextBlockId = useRef(0);

  const add = (type: string) => {
    const labels: Record<string, string> = {
      heading: 'Your heading',
      text: 'Add your content here.',
      button: 'Learn more',
      card: 'Card title',
      image: 'Image placeholder',
      divider: '',
    };
    const block: Block = {
      id: ++nextBlockId.current,
      type,
      text: labels[type] ?? '',
      body: 'Add a short description.',
    };
    setBlocks((current) => [...current, block]);
    setSelected(block.id);
  };

  const update = (patch: Partial<Block>) => {
    if (selected === null) return;
    setBlocks((current) =>
      current.map((block) => block.id === selected ? { ...block, ...patch } : block),
    );
  };

  const selectedIndex = blocks.findIndex((block) => block.id === selected);
  const selectedBlock = selectedIndex >= 0 ? blocks[selectedIndex] : undefined;

  const moveSelected = (direction: -1 | 1) => {
    if (selectedIndex < 0) return;
    const targetIndex = selectedIndex + direction;
    if (targetIndex < 0 || targetIndex >= blocks.length) return;
    setBlocks((current) => {
      const next = [...current];
      [next[selectedIndex], next[targetIndex]] = [next[targetIndex], next[selectedIndex]];
      return next;
    });
  };

  const removeSelected = () => {
    if (selected === null) return;
    setBlocks((current) => current.filter((block) => block.id !== selected));
    setSelected(null);
  };

  return (
    <>
      <div className="page-head">
        <div>
          <div className="eyebrow">Visual workspace</div>
          <h1>Page Designer</h1>
          <p className="lead">Add components, arrange them on the canvas and edit their properties.</p>
        </div>
        <button
          className="btn btn-primary"
          onClick={() => window.alert('Page draft is ready. Saving requires the Laravel Pages API endpoint.')}
        >
          Save page
        </button>
      </div>

      <div className="designer-toolbar">
        <input className="page-name" value={pageName} onChange={(event) => setPageName(event.target.value)} />
        <span className="muted small">Draft · Responsive canvas</span>
      </div>

      <div className="designer">
        <aside className="panel designer-panel">
          <h2>Component toolbox</h2>
          <p className="muted small">Select a component to add it to the content area.</p>
          <div className="tool-list">
            {tools.map(([type, label]) => (
              <button className="btn tool" key={type} onClick={() => add(type)}>
                ＋ {label}
              </button>
            ))}
          </div>
          <div className="divider" />
          <span className="muted small">Select a component on the canvas to edit its properties.</span>
        </aside>

        <section className="canvas">
          <div className="canvas-page">
            <div className="canvas-region">Header region</div>
            <div className="canvas-region content-region">
              {blocks.length === 0 ? (
                <div className="empty-canvas">Your content canvas is empty. Add a component from the toolbox.</div>
              ) : blocks.map((block) => (
                <button
                  key={block.id}
                  className={`component ${selected === block.id ? 'selected' : ''}`}
                  onClick={() => setSelected(block.id)}
                >
                  {block.type === 'heading' ? <h2>{block.text}</h2>
                    : block.type === 'text' ? <p>{block.text}</p>
                      : block.type === 'button' ? <span className="button button-primary">{block.text}</span>
                        : block.type === 'card' ? <><b>{block.text}</b><p>{block.body}</p></>
                          : block.type === 'image' ? <div className="image-placeholder">▧ {block.text}</div>
                            : <hr />}
                </button>
              ))}
            </div>
            <div className="canvas-region">Footer region</div>
          </div>
        </section>

        <aside className="panel designer-panel props">
          <h2>Properties</h2>
          {!selectedBlock ? (
            <p className="muted small">Select a component on the canvas to edit its properties.</p>
          ) : (
            <>
              <label className="field">
                <span>Text</span>
                <textarea value={selectedBlock.text} onChange={(event) => update({ text: event.target.value })} />
              </label>
              {selectedBlock.type === 'card' && (
                <label className="field">
                  <span>Body</span>
                  <textarea value={selectedBlock.body ?? ''} onChange={(event) => update({ body: event.target.value })} />
                </label>
              )}
              <div className="component-actions">
                <button className="btn" onClick={() => moveSelected(-1)} disabled={selectedIndex <= 0}>Move up</button>
                <button className="btn" onClick={() => moveSelected(1)} disabled={selectedIndex >= blocks.length - 1}>Move down</button>
                <button className="btn btn-danger" onClick={removeSelected}>Remove</button>
              </div>
            </>
          )}
        </aside>
      </div>
    </>
  );
}
