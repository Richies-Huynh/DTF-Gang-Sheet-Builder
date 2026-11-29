export default function ExportSafetyPanel({ stats }) {
  return (
    <section className="panel">
      <h2>Export safety</h2>
      <dl className="result-list">
        <div>
          <dt>Pixel size</dt>
          <dd>{stats.widthPx} x {stats.heightPx} px</dd>
        </div>
        <div>
          <dt>Megapixel</dt>
          <dd>{stats.megapixels.toFixed(1)} MP</dd>
        </div>
        <div>
          <dt>Estimated RAM</dt>
          <dd>{stats.ramMb.toFixed(1)} MB</dd>
        </div>
      </dl>
      {stats.isLarge ? (
        <p className="warning">Very large export: over 150 megapixels. The browser may run into memory limits.</p>
      ) : null}
    </section>
  );
}
