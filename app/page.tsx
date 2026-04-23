import { data } from "@/app/financial-data";
import { buildAlerts, computeAll } from "@/lib/financial";

const accent = "text-blue-700";

function formatCOP(value: number) {
  return new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0,
  }).format(value);
}

function formatPct(value: number) {
  return `${value.toFixed(1)} %`;
}

export default function Home() {
  const months = computeAll(data);
  const last = months[months.length - 1] ?? months[0];
  const alerts = buildAlerts(months);

  return (
    <main className="min-h-screen bg-white p-8 text-neutral-900 md:p-12">
      <div className="mx-auto max-w-7xl space-y-14">
        <header className="space-y-2">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-neutral-500">
            SLVJ Medellín
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-black md:text-4xl">
            Dashboard financiero
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-neutral-600">
            Rentabilidad restaurante (Febrero–Marzo 2026). Indicadores clave
            basados en el último mes con datos; el detalle completo figura en la
            tabla.
          </p>
          {last && (
            <p className={`text-sm font-medium ${accent}`}>
              KPIs referidos a: {last.month}
            </p>
          )}
        </header>

        {last && (
          <section aria-label="Indicadores principales">
            <h2 className="sr-only">KPIs principales</h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              <KpiCard
                label="Revenue (mes)"
                value={formatCOP(last.revenue)}
              />
              <KpiCard label="EBITDA" value={formatCOP(last.ebitda)} />
              <KpiCard
                label="Margen EBITDA %"
                value={formatPct(last.margenEbitdaPct)}
              />
              <KpiCard
                label="Costo total %"
                value={formatPct(last.pctTotalCost)}
              />
              <KpiCard
                label="Nómina %"
                value={formatPct(last.pctNomina)}
              />
              <KpiCard
                label="Cocina %"
                value={formatPct(last.pctCocina)}
              />
              <KpiCard label="Bar %" value={formatPct(last.pctBar)} />
            </div>
          </section>
        )}

        <section aria-label="Desglose por mes" className="space-y-4">
          <h2 className="text-lg font-semibold text-black">Desglose por mes</h2>
          <div className="overflow-x-auto border border-neutral-200">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="border-b border-neutral-200 bg-neutral-50 text-left text-neutral-700">
                  <th className="px-4 py-3 font-medium">Mes</th>
                  <th className="px-4 py-3 font-medium">Revenue</th>
                  <th className="px-4 py-3 font-medium">Cocina</th>
                  <th className="px-4 py-3 font-medium">Bar</th>
                  <th className="px-4 py-3 font-medium">Nómina</th>
                  <th className="px-4 py-3 font-medium">Otros gastos</th>
                  <th className="px-4 py-3 font-medium">EBITDA</th>
                  <th className="px-4 py-3 font-medium">Margen EBITDA</th>
                </tr>
              </thead>
              <tbody>
                {months.map((m) => (
                  <tr
                    key={m.month}
                    className="border-b border-neutral-100 last:border-0"
                  >
                    <td className="px-4 py-3 font-medium text-black">
                      {m.month}
                    </td>
                    <td className="px-4 py-3 text-neutral-800">
                      {formatCOP(m.revenue)}
                    </td>
                    <td className="px-4 py-3 text-neutral-800">
                      {formatCOP(m.cocina)}
                    </td>
                    <td className="px-4 py-3 text-neutral-800">
                      {formatCOP(m.bar)}
                    </td>
                    <td className="px-4 py-3 text-neutral-800">
                      {formatCOP(m.nomina)}
                    </td>
                    <td className="px-4 py-3 text-neutral-800">
                      {formatCOP(m.otros)}
                    </td>
                    <td className="px-4 py-3 font-medium text-black">
                      {formatCOP(m.ebitda)}
                    </td>
                    <td className="px-4 py-3 text-neutral-800">
                      {formatPct(m.margenEbitdaPct)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section aria-label="Alertas" className="space-y-4">
          <h2 className="text-lg font-semibold text-black">Alertas</h2>
          {alerts.length === 0 ? (
            <p className="text-sm text-neutral-500">
              Sin alertas (o sin revenue suficiente para evaluar umbrales).
            </p>
          ) : (
            <ul className="space-y-2">
              {alerts.map((a, i) => (
                <li
                  key={`${a.month}-${a.message}-${i}`}
                  className={`border-l-4 px-4 py-3 text-sm ${
                    a.severity === "danger"
                      ? "border-red-600 bg-red-50 text-red-900"
                      : "border-amber-500 bg-amber-50 text-amber-900"
                  }`}
                >
                  <span className="font-medium">{a.month}</span>
                  <span className="mx-2 text-neutral-400">·</span>
                  <span>{a.message}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </main>
  );
}

function KpiCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="border border-neutral-200 border-l-[3px] border-l-blue-700 bg-white px-5 py-6">
      <p className="text-xs font-medium uppercase tracking-wide text-neutral-500">
        {label}
      </p>
      <p className="mt-3 text-2xl font-semibold tabular-nums text-black">
        {value}
      </p>
    </div>
  );
}
