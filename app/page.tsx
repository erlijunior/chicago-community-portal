'use client'
import { useDashboardData } from '@/hooks/use-energy-data'
import { AlertCircle } from 'lucide-react'
import { KpiCards } from '../components/dashboard/kpi-cards'
import { TopBuildingsChart } from '../components/dashboard/top-buildings-chart'
import { BuildingTypeDonut } from '../components/dashboard/building-type-donut'
import { CommunityAreaChart } from '../components/dashboard/community-area-chart'
import { QuickLinks } from '../components/dashboard/quick-links'

export default function Home() {
	const { summary, groups, records, isLoading, isError, error } = useDashboardData()

	return (
		<>
			<div className='mb-8'>
				<h1 className='text-2xl font-bold tracking-tight md:text-3xl'>Dashboard de Energia</h1>
				<p className='mt-1 text-sm text-muted-foreground'>
					Visão geral do consumo energético de Chicago em 2010
				</p>
			</div>

			{isError && (
				<div className='mb-6 flex items-center gap-3 rounded-lg border border-destructive/30 bg-destructive/5 p-4'>
					<AlertCircle className='h-5 w-5 text-destructive shrink-0' />
					<div>
						<p className='text-sm font-medium text-destructive'>Erro ao carregar dados</p>
						<p className='text-xs text-muted-foreground'>
							{error instanceof Error ? error.message : 'Tente novamente mais tarde.'}
						</p>
					</div>
				</div>
			)}

			<div className='space-y-6'>
				<KpiCards summary={summary} isLoading={isLoading} />

				<div className='grid gap-6 lg:grid-cols-2'>
					<TopBuildingsChart groups={groups} isLoading={isLoading} />
					<BuildingTypeDonut groups={groups} isLoading={isLoading} />
				</div>

				<CommunityAreaChart records={records} isLoading={isLoading} />

				<QuickLinks groups={groups} isLoading={isLoading} />
			</div>
		</>
	)
}
