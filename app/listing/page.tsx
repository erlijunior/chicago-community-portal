'use client'
import { useEffect } from 'react'
import { AlertCircle } from 'lucide-react'
import { Pagination } from '@/components/listing/pagination'
import { useParams } from 'next/navigation'
import { useEnergyStore } from '@/store/use-energy-store'
import { EnergyFiltersBar } from '@/components/listing/energy-filters'
import { EnergyTable } from '@/components/listing/energy-table'
import { RecordDetailSheet } from '@/components/detail/record-detail-sheet'
import { useEnergyCount, useEnergyRecords } from '@/hooks/use-energy-data'

const Listing = () => {
	const searchParams = useParams()
	const { filters, patchFilters, selectedRecord, setSelectedRecord } = useEnergyStore()

	// Aplica parâmetros da URL ao montar (ex: links rápidos do Dashboard)
	useEffect(() => {
		const bt = searchParams.buildingType
		if (bt) {
			const buildingType = Array.isArray(bt) ? bt[0] : bt
			patchFilters({ buildingType, offset: 0 })
		}
		// Executa apenas ao montar
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [])

	const { data: records = [], isLoading, isError, error } = useEnergyRecords(filters)
	const { data: totalCount = 0 } = useEnergyCount(filters)

	return (
		<>
			<div className='mb-6'>
				<h1 className='text-2xl font-bold tracking-tight md:text-3xl'>Listagem de Registros</h1>
				<p className='mt-1 text-sm text-muted-foreground'>
					Explore os dados de consumo energético por census block
				</p>
			</div>

			<div className='space-y-4'>
				<EnergyFiltersBar />

				{isError && (
					<div className='flex items-center gap-3 rounded-lg border border-destructive/30 bg-destructive/5 p-4'>
						<AlertCircle className='h-5 w-5 text-destructive shrink-0' />
						<div>
							<p className='text-sm font-medium text-destructive'>Erro ao carregar dados</p>
							<p className='text-xs text-muted-foreground'>
								{error instanceof Error ? error.message : 'Tente novamente mais tarde.'}
							</p>
						</div>
					</div>
				)}

				<EnergyTable records={records} isLoading={isLoading} />

				<Pagination
					limit={filters.limit}
					offset={filters.offset}
					total={totalCount}
					onPageChange={(newOffset) => patchFilters({ offset: newOffset })}
				/>
			</div>

			<RecordDetailSheet
				record={selectedRecord}
				open={!!selectedRecord}
				onClose={() => setSelectedRecord(null)}
			/>
		</>
	)
}

export default Listing
