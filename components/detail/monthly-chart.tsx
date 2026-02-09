import {
	AreaChart,
	Area,
	XAxis,
	YAxis,
	Tooltip,
	ResponsiveContainer,
	CartesianGrid,
} from 'recharts'

interface MonthlyChartProps {
	title: string
	data: { month: string; value: number }[]
	color: string
}

export function MonthlyChart({ title, data, color }: MonthlyChartProps) {
	const hasData = data.some((d) => d.value > 0)

	if (!hasData) {
		return (
			<div className='rounded-md bg-muted/30 p-4 text-center'>
				<p className='text-xs text-muted-foreground'>{title} — Dados indisponíveis</p>
			</div>
		)
	}

	return (
		<div>
			<p className='text-xs font-medium text-muted-foreground mb-2'>{title}</p>
			<ResponsiveContainer width='100%' height={150}>
				<AreaChart data={data} margin={{ top: 5, right: 5, bottom: 0, left: 0 }}>
					<CartesianGrid strokeDasharray='3 3' stroke='hsl(var(--border))' />
					<XAxis
						dataKey='month'
						fontSize={10}
						stroke='hsl(var(--muted-foreground))'
						tickLine={false}
						axisLine={false}
					/>
					<YAxis
						fontSize={10}
						stroke='hsl(var(--muted-foreground))'
						tickLine={false}
						axisLine={false}
						tickFormatter={(v) => (v >= 1000 ? `${(v / 1000).toFixed(0)}K` : v)}
					/>
					<Tooltip
						formatter={(value: number | undefined) => [(value ?? 0).toLocaleString(), title]}
						contentStyle={{
							backgroundColor: 'hsl(var(--card))',
							border: '1px solid hsl(var(--border))',
							borderRadius: 'var(--radius)',
							fontSize: 11,
						}}
					/>
					<Area
						type='monotone'
						dataKey='value'
						stroke={color}
						fill={color}
						fillOpacity={0.15}
						strokeWidth={2}
					/>
				</AreaChart>
			</ResponsiveContainer>
		</div>
	)
}
