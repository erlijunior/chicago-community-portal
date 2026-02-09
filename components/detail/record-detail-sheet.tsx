import {
	Sheet,
	SheetContent,
	SheetHeader,
	SheetTitle,
	SheetDescription,
} from '@/components/ui/sheet'
import { Separator } from '@/components/ui/separator'
import { Card, CardContent } from '@/components/ui/card'
import type { EnergyRecord } from '@/lib/types/energy'
import { MONTHS } from '@/lib/types/energy'
import { Zap, Flame, Building2, Users, Home, Calendar } from 'lucide-react'
import { MonthlyChart } from './monthly-chart'

interface RecordDetailSheetProps {
	record: EnergyRecord | null
	open: boolean
	onClose: () => void
}

const formatNum = (n: number) => n.toLocaleString()

export function RecordDetailSheet({ record, open, onClose }: RecordDetailSheetProps) {
	if (!record) return null

	const kpiItems = [
		{ label: 'Total kWh', value: formatNum(record.totalKwh), icon: Zap },
		{ label: 'Total Therms', value: formatNum(record.totalTherms), icon: Flame },
		{ label: 'Contas Elét.', value: formatNum(record.electricityAccounts), icon: Building2 },
		{ label: 'Contas Gás', value: formatNum(record.gasAccounts), icon: Flame },
	]

	const demographicItems = [
		{ label: 'População Total', value: formatNum(record.totalPopulation), icon: Users },
		{ label: 'Unidades Habitacionais', value: formatNum(record.totalUnits), icon: Home },
		{
			label: 'Idade Média do Edifício',
			value: `${record.averageBuildingAge.toFixed(0)} anos`,
			icon: Calendar,
		},
		{
			label: 'Unidades Ocupadas',
			value: `${record.occupiedUnitsPercentage.toFixed(1)}%`,
			icon: Home,
		},
		{ label: 'Andares Médios', value: record.averageStories.toFixed(1), icon: Building2 },
		{ label: 'Aluguel Ocupado', value: formatNum(record.renterOccupiedUnits), icon: Users },
	]

	// Calcula estatísticas básicas
	const allKwh = record.monthlyKwh.filter((v) => v > 0)
	const allTherms = record.monthlyTherms.filter((v) => v > 0)

	const calcStats = (values: number[]) => {
		if (values.length === 0) return { avg: 0, min: 0, max: 0, std: 0 }
		const avg = values.reduce((a, b) => a + b, 0) / values.length
		const variance = values.reduce((sum, v) => sum + Math.pow(v - avg, 2), 0) / values.length
		return {
			avg: Math.round(avg),
			min: Math.min(...values),
			max: Math.max(...values),
			std: Math.round(Math.sqrt(variance)),
		}
	}

	const kwhStats = calcStats(allKwh)
	const thermsStats = calcStats(allTherms)

	return (
		<Sheet open={open} onOpenChange={(isOpen) => !isOpen && onClose()}>
			<SheetContent className='w-full sm:max-w-lg overflow-y-auto px-4 py-4'>
				<SheetHeader className='pb-4'>
					<SheetTitle className='text-lg'>{record.communityArea}</SheetTitle>
					<SheetDescription>
						{record.buildingType} · {record.buildingSubtype}
					</SheetDescription>
				</SheetHeader>

				{/* KPIs */}
				<div className='grid grid-cols-2 gap-3 mb-6'>
					{kpiItems.map((item) => (
						<Card key={item.label} className='border-border/50'>
							<CardContent className='flex items-center gap-3 p-3'>
								<item.icon className='h-4 w-4 text-primary shrink-0' />
								<div>
									<p className='text-xs text-muted-foreground'>{item.label}</p>
									<p className='text-sm font-semibold font-mono'>{item.value}</p>
								</div>
							</CardContent>
						</Card>
					))}
				</div>

				<Separator className='mb-6' />

				{/* Monthly Consumption Charts */}
				<div className='space-y-4 mb-6'>
					<h3 className='text-sm font-semibold'>Consumo Mensal</h3>

					<MonthlyChart
						title='Eletricidade (kWh)'
						data={MONTHS.map((month, i) => ({ month, value: record.monthlyKwh[i] }))}
						color='hsl(var(--chart-1))'
					/>

					<MonthlyChart
						title='Gás Natural (Therms)'
						data={MONTHS.map((month, i) => ({ month, value: record.monthlyTherms[i] }))}
						color='hsl(var(--chart-2))'
					/>
				</div>

				<Separator className='mb-6' />

				{/* Demographics */}
				<div className='mb-6'>
					<h3 className='text-sm font-semibold mb-3'>Dados Demográficos</h3>
					<div className='grid grid-cols-2 gap-2'>
						{demographicItems.map((item) => (
							<div
								key={item.label}
								className='flex items-center gap-2 rounded-md bg-muted/50 p-2.5'
							>
								<item.icon className='h-3.5 w-3.5 text-muted-foreground shrink-0' />
								<div>
									<p className='text-[11px] text-muted-foreground'>{item.label}</p>
									<p className='text-xs font-medium'>{item.value}</p>
								</div>
							</div>
						))}
					</div>
				</div>

				<Separator className='mb-6' />

				{/* Statistics */}
				<div>
					<h3 className='text-sm font-semibold mb-3'>Estatísticas Descritivas</h3>
					<div className='space-y-3'>
						<div className='rounded-md bg-muted/50 p-3'>
							<p className='text-xs font-medium mb-2 flex items-center gap-1.5'>
								<Zap className='h-3.5 w-3.5 text-primary' /> Eletricidade (kWh)
							</p>
							<div className='grid grid-cols-4 gap-2 text-center'>
								{[
									{ label: 'Média', value: formatNum(kwhStats.avg) },
									{ label: 'Mín', value: formatNum(kwhStats.min) },
									{ label: 'Máx', value: formatNum(kwhStats.max) },
									{ label: 'Desvio', value: formatNum(kwhStats.std) },
								].map((s) => (
									<div key={s.label}>
										<p className='text-[10px] text-muted-foreground'>{s.label}</p>
										<p className='text-xs font-mono font-medium'>{s.value}</p>
									</div>
								))}
							</div>
						</div>
						<div className='rounded-md bg-muted/50 p-3'>
							<p className='text-xs font-medium mb-2 flex items-center gap-1.5'>
								<Flame className='h-3.5 w-3.5 text-accent' /> Gás Natural (Therms)
							</p>
							<div className='grid grid-cols-4 gap-2 text-center'>
								{[
									{ label: 'Média', value: formatNum(thermsStats.avg) },
									{ label: 'Mín', value: formatNum(thermsStats.min) },
									{ label: 'Máx', value: formatNum(thermsStats.max) },
									{ label: 'Desvio', value: formatNum(thermsStats.std) },
								].map((s) => (
									<div key={s.label}>
										<p className='text-[10px] text-muted-foreground'>{s.label}</p>
										<p className='text-xs font-mono font-medium'>{s.value}</p>
									</div>
								))}
							</div>
						</div>
					</div>
				</div>
			</SheetContent>
		</Sheet>
	)
}
