import { calculateConsumption } from '../lib/consumption.js';

const euro = new Intl.NumberFormat('de-DE', {
  style: 'currency',
  currency: 'EUR',
});

const FIELDS = [
  ['foilPricePerMeter', 'Film price per meter (€)', 0.01],
  ['rollWidthCm', 'Roll width cm', 0.1],
  ['powderGramsPerM2', 'Powder g per m2', 1],
  ['powderPricePerKg', 'Powder price per kg (€)', 0.01],
  ['inkMlPerM2', 'Ink ml per m2', 1],
  ['inkPricePerLiter', 'Ink price per liter (€)', 0.01],
];

const PRACTICAL_CONSUMPTION_VALUES = {
  foilPricePerMeter: 2.6,
  rollWidthCm: 56,
  powderGramsPerM2: 18,
  powderPricePerKg: 14,
  inkMlPerM2: 10,
  inkPricePerLiter: 55,
};

export default function ConsumptionPanel({ sheet, items, values, onChange }) {
  const result = calculateConsumption({ sheet, values, items });

  return (
    <section className="panel">
      <h2>Consumption</h2>
      {FIELDS.map(([key, label, step]) => (
        <label className="field compact-field" key={key}>
          <span>{label}</span>
          <input
            type="number"
            min="0"
            step={step}
            value={values[key]}
            onChange={(event) => onChange({ [key]: Number(event.target.value) })}
          />
        </label>
      ))}
      <button className="button secondary full" type="button" onClick={() => onChange(PRACTICAL_CONSUMPTION_VALUES)}>
        Use typical values
      </button>
      <dl className="result-list">
        <div>
          <dt>Film costs</dt>
          <dd>{euro.format(result.foilCosts)}</dd>
        </div>
        <div>
          <dt>Powder usage</dt>
          <dd>{result.powderGrams.toFixed(1)} g</dd>
        </div>
        <div>
          <dt>Powder costs</dt>
          <dd>{euro.format(result.powderCosts)}</dd>
        </div>
        <div>
          <dt>Ink usage</dt>
          <dd>{result.inkMl.toFixed(1)} ml</dd>
        </div>
        <div>
          <dt>Ink costs</dt>
          <dd>{euro.format(result.inkCosts)}</dd>
        </div>
        <div>
          <dt>Rough total</dt>
          <dd>{euro.format(result.totalCosts)}</dd>
        </div>
      </dl>
      <p className="meta small">
        Film is calculated by sheet length. Powder and ink use the occupied motif area:{' '}
        {result.printAreaM2.toFixed(3)} m2. Sheet area: {result.areaM2.toFixed(3)} m2.
      </p>
    </section>
  );
}
