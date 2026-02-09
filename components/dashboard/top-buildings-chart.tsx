import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import type { BuildingTypeGroup } from '@/lib/types/energy'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'

interface TopBuildingsChartProps {
	groups: BuildingTypeGroup[]
	isLoading: boolean
}

const formatKwh = (value: number): string => {
	if (value >= 1_000_000_000) return `${(value / 1_000_000_000).toFixed(1)}B`
	if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(1)}M`
	if (value >= 1_000) return `${(value / 1_000).toFixed(0)}K`
	return value.toString()
}

export function TopBuildingsChart({ groups, isLoading }: TopBuildingsChartProps) {
	const top10 = groups.slice(0, 10).map((g) => ({
		name: g.buildingType.length > 20 ? g.buildingType.slice(0, 18) + '…' : g.buildingType,
		fullName: g.buildingType,
		totalKwh: g.totalKwh,
		count: g.count,
	}))

	return (
		<Card className='border-border/50'>
			<CardHeader className='pb-2'>
				<CardTitle className='text-base font-semibold'>
					Top 10 — Consumo por Tipo de Edifício
				</CardTitle>
			</CardHeader>
			<CardContent>
				{isLoading ? (
					<Skeleton className='h-[300px] w-full' />
				) : (
					<ResponsiveContainer width='100%' height={300}>
						<BarChart data={top10} layout='vertical' margin={{ left: 0, right: 20 }}>
							<CartesianGrid strokeDasharray='3 3' horizontal={false} stroke='hsl(var(--border))' />
							<XAxis
								type='number'
								tickFormatter={formatKwh}
								fontSize={11}
								stroke='hsl(var(--muted-foreground))'
							/>
							<YAxis
								type='category'
								dataKey='name'
								width={130}
								fontSize={11}
								stroke='hsl(var(--muted-foreground))'
								tickLine={false}
							/>
							<Tooltip
								formatter={(value: number | undefined) => [
									`${(value ?? 0).toLocaleString()} kWh`,
									'Consumo Total',
								]}
								labelFormatter={(label) => {
									if (typeof label !== 'string') return label
									const item = top10.find((i) => i.name === label)
									return item?.fullName ?? label
								}}
								contentStyle={{
									backgroundColor: 'hsl(var(--card))',
									border: '1px solid hsl(var(--border))',
									borderRadius: 'var(--radius)',
									fontSize: 12,
								}}
							/>
							<Bar dataKey='totalKwh' fill='hsl(var(--primary))' radius={[0, 4, 4, 0]} />
						</BarChart>
					</ResponsiveContainer>
				)}
			</CardContent>
		</Card>
	)
}
