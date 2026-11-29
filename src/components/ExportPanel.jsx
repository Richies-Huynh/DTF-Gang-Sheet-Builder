const SIZE_PRESETS = [
  { label: 'Chest small', widthCm: 8 },
  { label: 'Chest regular', widthCm: 10 },
  { label: 'Sleeve', widthCm: 7 },
  { label: 'Kids shirt', widthCm: 18 },
  { label: 'Back large', widthCm: 28 },
  { label: 'A4 width', widthCm: 21 },
];

export default function ExportPanel({
  selectedItem,
  selectedSizeCm,
  aspectUnlocked,
  onAspectUnlockedChange,
  onDelete,
  onDuplicate,
  onUpdateSelected,
  onUpdateSelectedSizeCm,
  onExportPng,
  onExportAllPng,
  sheetsCount,
  onExportZip,
  onSaveProject,
  guideSettings,
  onGuideSettingsChange,
}) {
  return (
    <>
      <section className="panel">
        <h2>Object</h2>
        {selectedItem ? (
          <>
            <p className="selected-name">{selectedItem.name}</p>
            <label className="field">
              <span>Rotation</span>
              <input
                type="number"
                step="1"
                value={Math.round(selectedItem.rotation)}
                onChange={(event) => onUpdateSelected({ rotation: Number(event.target.value) })}
              />
            </label>
            <label className="field">
              <span>Width cm</span>
              <input
                type="number"
                min="0.1"
                step="0.1"
                value={selectedSizeCm.widthCm.toFixed(1)}
                onChange={(event) => onUpdateSelectedSizeCm({ widthCm: Number(event.target.value) })}
              />
            </label>
            <label className="field">
              <span>Height cm</span>
              <input
                type="number"
                min="0.1"
                step="0.1"
                value={selectedSizeCm.heightCm.toFixed(1)}
                onChange={(event) => onUpdateSelectedSizeCm({ heightCm: Number(event.target.value) })}
              />
            </label>
            <label className="toggle-line">
              <input
                type="checkbox"
                checked={aspectUnlocked}
                onChange={(event) => onAspectUnlockedChange(event.target.checked)}
              />
              <span>Unlock aspect ratio</span>
            </label>
            <div className="preset-grid" aria-label="Motif size presets">
              {SIZE_PRESETS.map((preset) => (
                <button
                  className="button secondary small-button"
                  type="button"
                  key={preset.label}
                  onClick={() => onUpdateSelectedSizeCm({ widthCm: preset.widthCm })}
                >
                  {preset.label} · {preset.widthCm} cm
                </button>
              ))}
            </div>
            <div className="button-row">
              <button className="button secondary" type="button" onClick={onDuplicate}>
                Duplicate
              </button>
              <button className="button danger" type="button" onClick={onDelete}>
                Delete
              </button>
            </div>
          </>
        ) : (
          <p className="meta">No object selected.</p>
        )}
      </section>

      <section className="panel">
        <h2>Preview</h2>
        <label className="toggle-line">
          <input
            type="checkbox"
            checked={guideSettings.whiteUnderbase}
            onChange={(event) => onGuideSettingsChange({ whiteUnderbase: event.target.checked })}
          />
          <span>White underbase preview</span>
        </label>
        <p className="meta small">
          White underbase is a preview only. The actual white underbase is normally produced by the RIP.
        </p>
      </section>

      <section className="panel">
        <h2>Export</h2>
        <label className="toggle-line">
          <input
            type="checkbox"
            checked={guideSettings.exportGuides}
            onChange={(event) => onGuideSettingsChange({ exportGuides: event.target.checked })}
          />
          <span>Export guide lines</span>
        </label>
        <button className="button primary" type="button" onClick={onExportPng}>
          Download PNG (current sheet)
        </button>
        {sheetsCount > 1 && (
          <button className="button secondary full" type="button" onClick={onExportAllPng}>
            Export all {sheetsCount} sheets as PNG
          </button>
        )}
        <button className="button secondary full" type="button" onClick={onExportZip}>
          Export ZIP
        </button>
        <button className="button secondary full" type="button" onClick={onSaveProject}>
          Save project
        </button>
      </section>
    </>
  );
}
