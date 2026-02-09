'use client'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import type { EnergyRecord } from '@/lib/types/energy'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'

interface CommunityAreaChartProps {
	records: EnergyRecord[]
	isLoading: boolean
}

interface CommunityAreaData {
	name: string
	fullName: string
	kwhPerCapita: number
	thermsPerCapita: number
	totalKwh: number
	totalPopulation: number
}

const formatValue = (value: number): string => {
	if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(1)}M`
	if (value >= 1_000) return `${(value / 1_000).toFixed(1)}K`
	return value.toFixed(0)
}

function aggregateByCommunityArea(records: EnergyRecord[]): CommunityAreaData[] {
	const map = new Map<string, { kwh: number; therms: number; population: number }>()

	for (const r of records) {
		const key = r.communityArea || 'Unknown'
		const existing = map.get(key) || { kwh: 0, therms: 0, population: 0 }
		existing.kwh += r.totalKwh
		existing.therms += r.totalTherms
		existing.population += r.totalPopulation
		map.set(key, existing)
	}

	return Array.from(map.entries())
		.filter(([, data]) => data.population > 0)
		.map(([area, data]) => ({
			name: area.length > 16 ? area.slice(0, 14) + '…' : area,
			fullName: area,
			kwhPerCapita: data.population > 0 ? data.kwh / data.population : 0,
			thermsPerCapita: data.population > 0 ? data.therms / data.population : 0,
			totalKwh: data.kwh,
			totalPopulation: data.population,
		}))
		.sort((a, b) => b.kwhPerCapita - a.kwhPerCapita)
		.slice(0, 15)
}

export function CommunityAreaChart({ records, isLoading }: CommunityAreaChartProps) {
	const data = aggregateByCommunityArea(records)

	return (
		<Card className='border-border/50'>
			<CardHeader className='pb-2'>
				<CardTitle className='text-base font-semibold'>Consumo Per Capita por Região</CardTitle>
				<CardDescription className='text-xs'>
					Top 15 áreas comunitárias — kWh por habitante (2010)
				</CardDescription>
			</CardHeader>
			<CardContent>
				{isLoading ? (
					<Skeleton className='h-[400px] w-full' />
				) : data.length === 0 ? (
					<p className='text-sm text-muted-foreground py-8 text-center'>
						Sem dados populacionais disponíveis.
					</p>
				) : (
					<ResponsiveContainer width='100%' height={400}>
						<BarChart
							data={data}
							layout='vertical'
							margin={{ left: 0, right: 20, top: 5, bottom: 5 }}
						>
							<CartesianGrid strokeDasharray='3 3' horizontal={false} stroke='hsl(var(--border))' />
							<XAxis
								type='number'
								tickFormatter={formatValue}
								fontSize={11}
								stroke='hsl(var(--muted-foreground))'
								label={{
									value: 'kWh / habitante',
									position: 'insideBottomRight',
									offset: -5,
									fontSize: 11,
									fill: 'hsl(var(--muted-foreground))',
								}}
							/>
							<YAxis
								type='category'
								dataKey='name'
								width={120}
								fontSize={11}
								stroke='hsl(var(--muted-foreground))'
								tickLine={false}
							/>
							<Tooltip
								formatter={(value: number | undefined, name?: string) => {
									if (value === undefined) return ''
									if (name === 'kwhPerCapita') {
										return [`${formatValue(value)} kWh/hab`, 'Eletricidade Per Capita']
									}
									if (name === 'thermsPerCapita') {
										return [`${formatValue(value)} therms/hab`, 'Gás Per Capita']
									}
									return [formatValue(value), name || '']
								}}
								labelFormatter={(label) => {
									const labelStr = typeof label === 'string' ? label : String(label)
									const item = data.find((i) => i.name === labelStr)
									return item?.fullName ?? labelStr
								}}
								contentStyle={{
									backgroundColor: 'hsl(var(--card))',
									border: '1px solid hsl(var(--border))',
									borderRadius: 'var(--radius)',
									fontSize: 12,
								}}
							/>
							<Bar
								dataKey='kwhPerCapita'
								fill='hsl(var(--chart-1))'
								radius={[0, 4, 4, 0]}
								name='kwhPerCapita'
							/>
							<Bar
								dataKey='thermsPerCapita'
								fill='hsl(var(--chart-3))'
								radius={[0, 4, 4, 0]}
								name='thermsPerCapita'
							/>
						</BarChart>
					</ResponsiveContainer>
				)}
			</CardContent>
		</Card>
	)
}
