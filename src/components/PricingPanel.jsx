import { calculateGroupPricing, calculatePricing } from '../lib/pricing.js';

const euro = new Intl.NumberFormat('de-DE', {
  style: 'currency',
  currency: 'EUR',
});

const PRACTICAL_PRICING_VALUES = {
  pricePerCm2: 0.018,
  laborMinutes: 3,
  hourlyRate: 35,
  marginPercent: 20,
  minimumPrice: 0,
};

export default function PricingPanel({ items, groups, sheet, values, onChange }) {
  const result = calculatePricing({ items, sheet, ...values });
  const groupPricing = calculateGroupPricing(groups, sheet, values);

  return (
    <section className="panel">
      <h2>Price calculator</h2>
      <label className="field">
        <span>Sale price per cm2 (€)</span>
        <input
          type="number"
          min="0"
          step="0.001"
          value={values.pricePerCm2}
          onChange={(event) => onChange({ pricePerCm2: Number(event.target.value) })}
        />
      </label>
      <button className="button secondary full" type="button" onClick={() => onChange(PRACTICAL_PRICING_VALUES)}>
        Use typical values
      </button>
      <label className="field compact-field">
        <span>Labor minutes</span>
        <input
          type="number"
          min="0"
          step="1"
          value={values.laborMinutes}
          onChange={(event) => onChange({ laborMinutes: Number(event.target.value) })}
        />
      </label>
      <label className="field compact-field">
        <span>Hourly rate</span>
        <input
          type="number"
          min="0"
          step="0.01"
          value={values.hourlyRate}
          onChange={(event) => onChange({ hourlyRate: Number(event.target.value) })}
        />
      </label>
      <label className="field compact-field">
        <span>Margin / markup %</span>
        <input
          type="number"
          min="0"
          step="1"
          value={values.marginPercent}
          onChange={(event) => onChange({ marginPercent: Number(event.target.value) })}
        />
      </label>
      <label className="field compact-field">
        <span>Minimum price</span>
        <input
          type="number"
          min="0"
          step="0.01"
          value={values.minimumPrice}
          onChange={(event) => onChange({ minimumPrice: Number(event.target.value) })}
        />
      </label>
      <dl className="result-list">
        <div>
          <dt>Outline area (bounding box)</dt>
          <dd>{result.occupiedAreaCm2.toFixed(2)} cm2</dd>
        </div>
        {result.alphaPrintedAreaCm2 !== undefined && result.alphaPrintedAreaCm2 !== result.occupiedAreaCm2 ? (
          <div>
            <dt>Actual print area (alpha)</dt>
            <dd>
              {result.alphaPrintedAreaCm2.toFixed(2)} cm2
              {' '}
              <span className="meta small">
                ({((result.alphaPrintedAreaCm2 / result.occupiedAreaCm2) * 100).toFixed(0)}% of outline area)
              </span>
            </dd>
          </div>
        ) : null}
        <div>
          <dt>Sheet area</dt>
          <dd>{result.sheetAreaCm2.toFixed(2)} cm2</dd>
        </div>
        <div>
          <dt>Utilization</dt>
          <dd>{result.utilizationPercent.toFixed(1)}%</dd>
        </div>
        <div>
          <dt>Motif price (outline)</dt>
          <dd>{euro.format(result.occupiedPrice)}</dd>
        </div>
        {result.alphaMaterialPrice !== undefined && result.alphaMaterialPrice !== result.occupiedPrice ? (
          <div>
            <dt>Motif price (alpha-based)</dt>
            <dd>{euro.format(result.alphaMaterialPrice)}</dd>
          </div>
        ) : null}
        <div>
          <dt>Full sheet</dt>
          <dd>{euro.format(result.fullSheetPrice)}</dd>
        </div>
        <div>
          <dt>Labor costs</dt>
          <dd>{euro.format(result.laborPrice)}</dd>
        </div>
        <div>
          <dt>Minimum price</dt>
          <dd>{euro.format(values.minimumPrice)}</dd>
        </div>
        <div>
          <dt>Rec. sale price</dt>
          <dd>{euro.format(result.recommendedPrice)}</dd>
        </div>
      </dl>
      <p className="meta small">
        Practical starting point: a low cm2 price plus a short setup time. Adjust the hourly rate,
        margin and minimum price to your business.
      </p>
      {groupPricing.length ? (
        <div className="mini-table">
          {groupPricing.map((group) => (
            <div key={group.key}>
              <span>{group.name}</span>
              <strong>{euro.format(group.groupPrice)} / {euro.format(group.unitPrice)} pc.</strong>
            </div>
          ))}
        </div>
      ) : null}
    </section>
  );
}
