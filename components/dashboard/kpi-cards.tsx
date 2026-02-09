import { Skeleton } from '@/components/ui/skeleton'
import { Card, CardContent } from '@/components/ui/card'
import type { EnergySummary } from '@/lib/types/energy'
import { Zap, Flame, Building2, TrendingUp } from 'lucide-react'
import { translateTerm } from '@/lib/translations'

interface KpiCardsProps {
	summary: EnergySummary | null
	isLoading: boolean
}

const formatNumber = (n: number): string => {
	if (n >= 1_000_000_000) return `${(n / 1_000_000_000).toFixed(1)}B`
	if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`
	if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`
	return n.toFixed(0)
}

const kpis = [
	{
		key: 'totalRecords' as const,
		label: 'Total de Registros',
		icon: Building2,
		format: (v: number) => formatNumber(v),
		suffix: 'blocos censitários',
	},
	{
		key: 'totalKwh' as const,
		label: 'Eletricidade Total',
		icon: Zap,
		format: (v: number) => formatNumber(v),
		suffix: 'kWh',
	},
	{
		key: 'totalTherms' as const,
		label: 'Gás Total',
		icon: Flame,
		format: (v: number) => formatNumber(v),
		suffix: 'therms',
	},
	{
		key: 'avgKwhPerBuilding' as const,
		label: 'Média por Edifício',
		icon: TrendingUp,
		format: (v: number) => formatNumber(v),
		suffix: 'kWh/registro',
	},
]

export function KpiCards({ summary, isLoading }: KpiCardsProps) {
	return (
		<div className='grid gap-4 sm:grid-cols-2 lg:grid-cols-4'>
			{kpis.map((kpi) => (
				<Card key={kpi.key} className='border-border/50'>
					<CardContent className='flex items-start gap-4 p-5'>
						<div className='flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10'>
							<kpi.icon className='h-5 w-5 text-primary' />
						</div>
						<div className='flex flex-col gap-0.5'>
							<span className='text-xs font-medium text-muted-foreground'>{kpi.label}</span>
							{isLoading || !summary ? (
								<Skeleton className='h-7 w-24' />
							) : (
								<>
									<span className='text-2xl font-bold tracking-tight'>
										{kpi.format(summary[kpi.key])}
									</span>
									<span className='text-[11px] text-muted-foreground'>{kpi.suffix}</span>
								</>
							)}
						</div>
					</CardContent>
				</Card>
			))}
		</div>
	)
}
