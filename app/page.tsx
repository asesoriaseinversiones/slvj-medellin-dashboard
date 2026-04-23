import fs from "fs";
import path from "path";

function formatCOP(value: number) {
  return new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0,
  }).format(value);
}

export default function Home() {
  const filePath = path.join(process.cwd(), "public/data/pnl.csv");
  const file = fs.readFileSync(filePath, "utf8");

  const rows = file
    .trim()
    .split("\n")
    .slice(1)
    .map((line) => {
      const [month, revenue, cogs, labor, opex, ebitda] = line.split(",");

      return {
        month,
        revenue: Number(revenue),
        cogs: Number(cogs),
        labor: Number(labor),
        opex: Number(opex),
        ebitda: Number(ebitda),
      };
    });

  return (
    <main className="min-h-screen bg-white p-10 text-neutral-900">
      <div className="mx-auto max-w-7xl space-y-10">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-neutral-500">
            SLVJ Medellín
          </p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight">
            Dashboard Financiero P&L
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-7 text-neutral-600">
            Vista mensual de revenue, costos, nómina, gastos operativos y EBITDA.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-4">
          <div className="rounded-2xl border border-neutral-200 p-6">
            <p className="text-sm text-neutral-500">Revenue Total</p>
            <p className="mt-2 text-3xl font-semibold">
              {formatCOP(rows.reduce((sum, row) => sum + row.revenue, 0))}
            </p>
          </div>

          <div className="rounded-2xl border border-neutral-200 p-6">
            <p className="text-sm text-neutral-500">EBITDA Total</p>
            <p className="mt-2 text-3xl font-semibold text-green-600">
              {formatCOP(rows.reduce((sum, row) => sum + row.ebitda, 0))}
            </p>
          </div>

          <div className="rounded-2xl border border-neutral-200 p-6">
            <p className="text-sm text-neutral-500">Meses Analizados</p>
            <p className="mt-2 text-3xl font-semibold">{rows.length}</p>
          </div>

          <div className="rounded-2xl border border-neutral-200 p-6">
            <p className="text-sm text-neutral-500">Último Mes</p>
            <p className="mt-2 text-3xl font-semibold">
              {rows[rows.length - 1]?.month}
            </p>
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-neutral-200">
          <table className="min-w-full divide-y divide-neutral-200">
            <thead className="bg-neutral-50">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold text-neutral-600">Mes</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-neutral-600">Revenue</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-neutral-600">COGS</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-neutral-600">Labor</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-neutral-600">Opex</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-neutral-600">EBITDA</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100 bg-white">
              {rows.map((row) => (
                <tr key={row.month}>
                  <td className="px-6 py-4 text-sm font-medium text-neutral-900">{row.month}</td>
                  <td className="px-6 py-4 text-sm text-neutral-600">{formatCOP(row.revenue)}</td>
                  <td className="px-6 py-4 text-sm text-neutral-600">{formatCOP(row.cogs)}</td>
                  <td className="px-6 py-4 text-sm text-neutral-600">{formatCOP(row.labor)}</td>
                  <td className="px-6 py-4 text-sm text-neutral-600">{formatCOP(row.opex)}</td>
                  <td className="px-6 py-4 text-sm font-semibold text-green-600">{formatCOP(row.ebitda)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}
