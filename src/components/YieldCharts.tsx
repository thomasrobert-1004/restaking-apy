import { motion } from "framer-motion";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

interface YieldChartsProps {
  depositedEth: number;
  apy: number;
  selectedAvs: string[];
}

const PIE_COLORS = [
  "hsl(270, 80%, 60%)",
  "hsl(330, 80%, 55%)",
  "hsl(220, 90%, 60%)",
  "hsl(170, 70%, 50%)",
];

interface TooltipPayloadItem {
  value: number;
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: TooltipPayloadItem[];
}

const CustomTooltip = ({ active, payload }: CustomTooltipProps) => {
  if (!active || !payload || !payload.length) return null;
  return (
    <div className="rounded-lg border border-glass-border bg-card px-3 py-2 text-xs shadow-lg">
      <span className="font-mono font-semibold text-foreground">{payload[0].value.toFixed(4)} ETH</span>
    </div>
  );
};

const baseDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const baseAvs = [
  { id: "eigenda", label: "EigenDA", boost: 2.1 },
  { id: "eigencompute", label: "EigenCompute", boost: 1.8 },
  { id: "ai-validation", label: "AI Validation", boost: 3.2 },
  { id: "storage", label: "Storage", boost: 1.4 },
];

const YieldCharts = ({ depositedEth, apy, selectedAvs }: YieldChartsProps) => {
  const hasDeposit = depositedEth > 0;
  const pnlData = hasDeposit
    ? baseDays.map((day, index) => {
        const t = index + 1;
        const yearlyRate = apy / 100;
        const value = depositedEth * yearlyRate * (t / 365);
        return { day, value };
      })
    : [
        { day: "Mon", value: 0.02 },
        { day: "Tue", value: 0.025 },
        { day: "Wed", value: 0.031 },
        { day: "Thu", value: 0.028 },
        { day: "Fri", value: 0.038 },
        { day: "Sat", value: 0.042 },
        { day: "Sun", value: 0.051 },
      ];

  const activeAvs = baseAvs.filter(a => selectedAvs.includes(a.id));
  const avsForPie = activeAvs.length ? activeAvs : baseAvs;
  const totalBoost = avsForPie.reduce((sum, avs) => sum + avs.boost, 0) || 1;
  const pieData = avsForPie.map(avs => ({
    name: avs.label,
    value: (avs.boost / totalBoost) * 100,
  }));

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6 }}
      className="glass-card p-5"
    >
      <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
        Performance & Yield Distribution
      </h3>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div>
          <p className="mb-2 text-xs text-muted-foreground">7-Day PnL (ETH)</p>
          <ResponsiveContainer width="100%" height={180}>
            <AreaChart data={pnlData}>
              <defs>
                <linearGradient id="pnlGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="hsl(270, 80%, 60%)" stopOpacity={0.4} />
                  <stop offset="100%" stopColor="hsl(270, 80%, 60%)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="day" tick={{ fontSize: 10, fill: "hsl(260, 10%, 55%)" }} axisLine={false} tickLine={false} />
              <YAxis hide />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="value" stroke="hsl(270, 80%, 60%)" strokeWidth={2} fill="url(#pnlGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="flex flex-col items-center">
          <p className="mb-2 self-start text-xs text-muted-foreground">AVS Yield Split</p>
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie data={pieData} cx="50%" cy="50%" innerRadius={50} outerRadius={75} paddingAngle={3} dataKey="value">
                {pieData.map((_, i) => (
                  <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                formatter={(v: number) => `${v.toFixed(1)}%`}
                contentStyle={{
                  background: "hsl(0,0%,100%)",
                  border: "1px solid hsl(240,10%,88%)",
                  borderRadius: 8,
                  fontSize: 12,
                  color: "hsl(240,20%,10%)",
                }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-1 flex flex-wrap justify-center gap-3">
            {pieData.map((d, i) => (
              <span key={d.name} className="flex items-center gap-1 text-[10px] text-muted-foreground">
                <span className="inline-block h-2 w-2 rounded-full" style={{ background: PIE_COLORS[i % PIE_COLORS.length] }} />
                {d.name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default YieldCharts;
