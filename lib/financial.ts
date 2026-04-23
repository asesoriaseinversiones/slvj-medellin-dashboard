export type MonthInput = {
  month: string;
  revenue: number;
  cocina: number;
  bar: number;
  nomina: number;
  otros: number;
};

export type MonthComputed = MonthInput & {
  totalCost: number;
  ebitda: number;
  margenEbitdaPct: number;
  pctTotalCost: number;
  pctCocina: number;
  pctBar: number;
  pctNomina: number;
};

function pct(numerator: number, denominator: number): number {
  if (denominator <= 0) return 0;
  return (numerator / denominator) * 100;
}

export function computeMonth(row: MonthInput): MonthComputed {
  const totalCost = row.cocina + row.bar + row.nomina + row.otros;
  const ebitda = row.revenue - totalCost;
  return {
    ...row,
    totalCost,
    ebitda,
    margenEbitdaPct: pct(ebitda, row.revenue),
    pctTotalCost: pct(totalCost, row.revenue),
    pctCocina: pct(row.cocina, row.revenue),
    pctBar: pct(row.bar, row.revenue),
    pctNomina: pct(row.nomina, row.revenue),
  };
}

export function computeAll(rows: MonthInput[]): MonthComputed[] {
  return rows.map(computeMonth);
}

export type AlertSeverity = "warning" | "danger";

export type FinancialAlert = {
  month: string;
  message: string;
  severity: AlertSeverity;
};

const THRESH = {
  foodCostPct: 35,
  nominaPct: 25,
  barPct: 20,
  ebitdaMarginPct: 15,
} as const;

/**
 * Genera alertas por mes. Con revenue 0 no se evalúan ratios (evita falsos positivos).
 */
export function buildAlerts(computed: MonthComputed[]): FinancialAlert[] {
  const out: FinancialAlert[] = [];
  for (const m of computed) {
    if (m.revenue <= 0) continue;
    if (m.pctCocina > THRESH.foodCostPct) {
      out.push({
        month: m.month,
        message: "⚠️ Food Cost alto",
        severity: "warning",
      });
    }
    if (m.pctNomina > THRESH.nominaPct) {
      out.push({
        month: m.month,
        message: "⚠️ Nómina elevada",
        severity: "warning",
      });
    }
    if (m.pctBar > THRESH.barPct) {
      out.push({
        month: m.month,
        message: "⚠️ Coste bar alto",
        severity: "warning",
      });
    }
    if (m.margenEbitdaPct < THRESH.ebitdaMarginPct) {
      out.push({
        month: m.month,
        message: "🔴 Rentabilidad baja",
        severity: "danger",
      });
    }
  }
  return out;
}
