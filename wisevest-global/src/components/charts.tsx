import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { money } from '../lib/format'

export function LineChart({ values, labels }: { values: number[]; labels: string[] }) {
  const data = labels.map((label, index) => ({
    label,
    value: values[index] ?? 0,
  }))

  return (
    <div className="h-[230px] w-full" role="img" aria-label={`Portfolio value from ${money(values[0] ?? 0)} to ${money(values[values.length - 1] ?? 0)}`}>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="wvAreaGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#0F3D33" stopOpacity={0.22} />
              <stop offset="95%" stopColor="#0F3D33" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#E2E7E4" vertical={false} />
          <XAxis
            dataKey="label"
            axisLine={false}
            tickLine={false}
            tick={{ fill: '#5B6770', fontSize: 12 }}
            dy={6}
          />
          <YAxis
            axisLine={false}
            tickLine={false}
            width={58}
            tick={{ fill: '#5B6770', fontSize: 11 }}
            tickFormatter={(v: number) => `$${v >= 1000 ? `${(v / 1000).toFixed(1)}k` : v}`}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: '#0B3D3B',
              borderColor: '#0F3D33',
              borderRadius: '12px',
              color: '#FFFFFF',
              fontSize: '12px',
              boxShadow: '0 10px 25px rgba(0,0,0,0.15)',
            }}
            itemStyle={{ color: '#BBEC04', fontWeight: 600 }}
            formatter={(val) => [money(Number(val ?? 0), 0), 'Portfolio value']}
          />
          <Area
            type="monotone"
            dataKey="value"
            stroke="#0F3D33"
            strokeWidth={2.5}
            fill="url(#wvAreaGrad)"
            activeDot={{ r: 5, fill: '#BBEC04', stroke: '#0B3D3B', strokeWidth: 2 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}

export function ProjectionChart({ data, isLoss }: { data: { year: string; value: number; principal: number }[]; isLoss: boolean }) {
  const stroke = isLoss ? '#B4233C' : '#0F3D33'
  return (
    <div className="h-[190px] w-full" role="img" aria-label="Illustrative annual compounding projection">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="wvProjGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={stroke} stopOpacity={0.2} />
              <stop offset="95%" stopColor={stroke} stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#E2E7E4" vertical={false} />
          <XAxis dataKey="year" axisLine={false} tickLine={false} tick={{ fill: '#5B6770', fontSize: 11 }} />
          <YAxis
            axisLine={false}
            tickLine={false}
            width={56}
            tick={{ fill: '#5B6770', fontSize: 11 }}
            tickFormatter={(v: number) => `$${v >= 1000 ? `${(v / 1000).toFixed(0)}k` : v}`}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: '#0B3D3B',
              borderColor: '#0F3D33',
              borderRadius: '12px',
              color: '#FFFFFF',
              fontSize: '12px',
            }}
            formatter={(val, name) => [money(Number(val ?? 0), 0), name === 'value' ? 'Projected value' : 'Principal']}
          />
          <Area type="monotone" dataKey="principal" stroke="#94A3B8" strokeDasharray="4 4" strokeWidth={1.5} fill="none" />
          <Area type="monotone" dataKey="value" stroke={stroke} strokeWidth={2.5} fill="url(#wvProjGrad)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}

export function Donut({ items }: { items: { label: string; value: number; color: string }[] }) {
  const total = items.reduce((a, b) => a + b.value, 0) || 1
  return (
    <div>
      <div className="h-[175px] w-full" role="img" aria-label="Allocation by category">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={items}
              dataKey="value"
              nameKey="label"
              cx="50%"
              cy="50%"
              innerRadius={48}
              outerRadius={72}
              paddingAngle={3}
              strokeWidth={0}
            >
              {items.map((item) => (
                <Cell key={item.label} fill={item.color} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: '#0B3D3B',
                borderColor: '#0F3D33',
                borderRadius: '10px',
                color: '#FFFFFF',
                fontSize: '12px',
              }}
              itemStyle={{ color: '#FFFFFF' }}
              formatter={(val) => [money(Number(val ?? 0), 0), 'Value']}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <ul className="mt-2 space-y-2.5 text-sm">
        {items.map((it) => (
          <li key={it.label} className="flex items-center gap-2.5">
            <span className="h-2.5 w-2.5 rounded-sm" style={{ background: it.color }} />
            <span className="text-muted">{it.label}</span>
            <span className="ml-auto font-mono text-xs font-semibold tabular-nums text-ink">
              {money(it.value, 0)} · {Math.round((it.value / total) * 100)}%
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function FundingBarChart({ data }: { data: { name: string; funded: number }[] }) {
  return (
    <div className="h-[220px] w-full" role="img" aria-label="Project funding progress chart">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#E2E7E4" vertical={false} />
          <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#5B6770', fontSize: 11 }} />
          <YAxis axisLine={false} tickLine={false} domain={[0, 100]} tick={{ fill: '#5B6770', fontSize: 11 }} tickFormatter={(v) => `${v}%`} />
          <Tooltip
            contentStyle={{
              backgroundColor: '#0B3D3B',
              borderColor: '#0F3D33',
              borderRadius: '10px',
              color: '#FFFFFF',
              fontSize: '12px',
            }}
            itemStyle={{ color: '#BBEC04' }}
            formatter={(val) => [`${val}%`, 'Funded']}
          />
          <Bar dataKey="funded" fill="#0F3D33" radius={[8, 8, 0, 0]} maxBarSize={42} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
