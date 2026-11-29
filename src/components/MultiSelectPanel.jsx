export default function MultiSelectPanel({ selectedCount, onCommand, canUndo, canRedo, onUndo, onRedo }) {
  return (
    <section className="panel">
      <h2>Multi-select</h2>
      <p className="meta">{selectedCount} motif(s) selected.</p>
      <div className="button-row compact-buttons">
        <button className="button secondary" type="button" onClick={() => onCommand('align-left')} disabled={selectedCount < 2}>
          Left
        </button>
        <button className="button secondary" type="button" onClick={() => onCommand('align-right')} disabled={selectedCount < 2}>
          Right
        </button>
        <button className="button secondary" type="button" onClick={() => onCommand('align-top')} disabled={selectedCount < 2}>
          Top
        </button>
        <button className="button secondary" type="button" onClick={() => onCommand('align-bottom')} disabled={selectedCount < 2}>
          Bottom
        </button>
        <button className="button secondary" type="button" onClick={() => onCommand('distribute-x')} disabled={selectedCount < 3}>
          Distribute H
        </button>
        <button className="button secondary" type="button" onClick={() => onCommand('distribute-y')} disabled={selectedCount < 3}>
          Distribute V
        </button>
        <button className="button secondary" type="button" onClick={() => onCommand('same-width')} disabled={selectedCount < 2}>
          Same width
        </button>
        <button className="button secondary" type="button" onClick={() => onCommand('same-height')} disabled={selectedCount < 2}>
          Same height
        </button>
      </div>
      <div className="button-row history-buttons">
        <button className="button secondary" type="button" onClick={onUndo} disabled={!canUndo}>
          Undo
        </button>
        <button className="button secondary" type="button" onClick={onRedo} disabled={!canRedo}>
          Redo
        </button>
      </div>
    </section>
  );
}
