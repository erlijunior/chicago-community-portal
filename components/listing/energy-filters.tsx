import { useCallback, useMemo } from 'react'
import { Input } from '@/components/ui/input'
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from '@/components/ui/select'
import { Button } from '@/components/ui/button'
import { Search, X } from 'lucide-react'
import { useEnergyStore } from '@/store/use-energy-store'
import { useDistinctValues } from '@/hooks/use-energy-data'
import { translateBuildingType, translateBuildingSubtype } from '@/lib/translations'

export function EnergyFiltersBar() {
	const { filters, patchFilters, resetFilters } = useEnergyStore()

	const { data: buildingTypes = [] } = useDistinctValues('building_type')
	const { data: buildingSubtypes = [] } = useDistinctValues('building_subtype')
	const { data: communityAreas = [] } = useDistinctValues('community_area_name')

	const hasActiveFilters = useMemo(
		() =>
			filters.search || filters.buildingType || filters.buildingSubtype || filters.communityArea,
		[filters],
	)

	const handleSearchChange = useCallback(
		(e: React.ChangeEvent<HTMLInputElement>) => {
			patchFilters({ search: e.target.value })
		},
		[patchFilters],
	)

	return (
		<div className='flex flex-col gap-3 sm:flex-row sm:items-end sm:flex-wrap'>
			<div className='relative flex-1 min-w-[200px]'>
				<Search className='absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground' />
				<Input
					placeholder='Buscar por área comunitária...'
					value={filters.search}
					onChange={handleSearchChange}
					className='pl-9'
				/>
			</div>

			<Select
				value={filters.buildingType || 'all'}
				onValueChange={(v) => patchFilters({ buildingType: v === 'all' ? '' : v })}
			>
				<SelectTrigger className='w-[180px]'>
					<SelectValue placeholder='Tipo de Edifício' />
				</SelectTrigger>
				<SelectContent>
					<SelectItem value='all'>Todos os tipos</SelectItem>
					{buildingTypes.map((t) => (
						<SelectItem key={t} value={t}>
							{translateBuildingType(t)}
						</SelectItem>
					))}
				</SelectContent>
			</Select>

			<Select
				value={filters.buildingSubtype || 'all'}
				onValueChange={(v) => patchFilters({ buildingSubtype: v === 'all' ? '' : v })}
			>
				<SelectTrigger className='w-[180px]'>
					<SelectValue placeholder='Subtipo' />
				</SelectTrigger>
				<SelectContent>
					<SelectItem value='all'>Todos os subtipos</SelectItem>
					{buildingSubtypes.map((t) => (
						<SelectItem key={t} value={t}>
							{translateBuildingSubtype(t)}
						</SelectItem>
					))}
				</SelectContent>
			</Select>

			<Select
				value={filters.communityArea || 'all'}
				onValueChange={(v) => patchFilters({ communityArea: v === 'all' ? '' : v })}
			>
				<SelectTrigger className='w-[200px]'>
					<SelectValue placeholder='Área Comunitária' />
				</SelectTrigger>
				<SelectContent>
					<SelectItem value='all'>Todas as áreas</SelectItem>
					{communityAreas.map((a) => (
						<SelectItem key={a} value={a}>
							{a}
						</SelectItem>
					))}
				</SelectContent>
			</Select>

			{hasActiveFilters && (
				<Button variant='ghost' size='sm' onClick={resetFilters} className='gap-1.5'>
					<X className='h-3.5 w-3.5' />
					Limpar
				</Button>
			)}
		</div>
	)
}
