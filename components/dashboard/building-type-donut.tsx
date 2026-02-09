'use client'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import type { BuildingTypeGroup } from '@/lib/types/energy'
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts'

interface BuildingTypeDonutProps {
	groups: BuildingTypeGroup[]
	isLoading: boolean
}

const COLORS = [
	'hsl(var(--chart-1))',
	'hsl(var(--chart-2))',
	'hsl(var(--chart-3))',
	'hsl(var(--chart-4))',
	'hsl(var(--chart-5))',
	'hsl(var(--chart-6))',
]

export function BuildingTypeDonut({ groups, isLoading }: BuildingTypeDonutProps) {
	const data = groups.slice(0, 6).map((g) => ({
		name: g.buildingType,
		value: g.count,
		kwh: g.totalKwh,
	}))

	return (
		<Card className='border-border/50'>
			<CardHeader className='pb-2'>
				<CardTitle className='text-base font-semibold'>Distribuição por Tipo de Edifício</CardTitle>
			</CardHeader>
			<CardContent>
				{isLoading ? (
					<Skeleton className='h-[300px] w-full' />
				) : (
					<div className='flex flex-col items-center gap-4 lg:flex-row'>
						<ResponsiveContainer width='100%' height={260}>
							<PieChart>
								<Pie
									data={data}
									cx='50%'
									cy='50%'
									innerRadius={60}
									outerRadius={100}
									paddingAngle={3}
									dataKey='value'
									stroke='none'
								>
									{data.map((_, index) => (
										<Cell key={index} fill={COLORS[index % COLORS.length]} />
									))}
								</Pie>
								<Tooltip
									formatter={(value: number | undefined, name: string | undefined) => [
										`${(value ?? 0).toLocaleString()} registros`,
										name ?? '',
									]}
									contentStyle={{
										backgroundColor: 'hsl(var(--card))',
										border: '1px solid hsl(var(--border))',
										borderRadius: 'var(--radius)',
										fontSize: 12,
									}}
								/>
							</PieChart>
						</ResponsiveContainer>
						<div className='flex flex-wrap gap-3 lg:flex-col'>
							{data.map((d, i) => (
								<div key={d.name} className='flex items-center gap-2 text-sm'>
									<div
										className='h-3 w-3 rounded-sm shrink-0'
										style={{ backgroundColor: COLORS[i % COLORS.length] }}
									/>
									<span className='text-muted-foreground truncate max-w-[150px]'>{d.name}</span>
									<span className='font-medium'>{d.value.toLocaleString()}</span>
								</div>
							))}
						</div>
					</div>
				)}
			</CardContent>
		</Card>
	)
}
