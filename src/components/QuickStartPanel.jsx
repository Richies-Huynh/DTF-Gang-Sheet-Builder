const STEPS = [
  'Upload PNGs or drag & drop them',
  'Choose a sheet template and check the size',
  'Place motifs or use Auto Arrange',
  'Check warnings, price and consumption',
  'Export PNG, ZIP or project file',
];

const SHORTCUTS = [
  ['Ctrl + Z', 'Undo'],
  ['Ctrl + Y', 'Redo'],
  ['Delete', 'Delete selection'],
  ['Ctrl/Shift + Click', 'Multi-select'],
  ['Ctrl + V', 'Paste PNG from clipboard'],
];

export default function QuickStartPanel() {
  return (
    <section className="panel quickstart-panel">
      <h2>Quick start</h2>
      <ol className="compact-list">
        {STEPS.map((step) => <li key={step}>{step}</li>)}
      </ol>
      <details className="details-box">
        <summary>Show keyboard shortcuts</summary>
        <dl className="shortcut-list">
          {SHORTCUTS.map(([keys, label]) => (
            <div key={keys}>
              <dt>{keys}</dt>
              <dd>{label}</dd>
            </div>
          ))}
        </dl>
      </details>
    </section>
  );
}
