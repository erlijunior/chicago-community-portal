import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from '@/components/ui/table'
import { Skeleton } from '@/components/ui/skeleton'
import type { EnergyRecord } from '@/lib/types/energy'
import { ArrowUpDown, ArrowUp, ArrowDown } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useEnergyStore } from '@/store/use-energy-store'

interface EnergyTableProps {
	records: EnergyRecord[]
	isLoading: boolean
}

type SortableColumn = {
	key: string
	apiField: string
	label: string
	format?: (v: number) => string
	getValue: (r: EnergyRecord) => number | string
	align?: 'right'
}

const formatNum = (n: number) => n.toLocaleString()

const columns: SortableColumn[] = [
	{
		key: 'communityArea',
		apiField: 'community_area_name',
		label: 'Área Comunitária',
		getValue: (r) => r.communityArea,
	},
	{
		key: 'buildingType',
		apiField: 'building_type',
		label: 'Tipo de Edifício',
		getValue: (r) => r.buildingType,
	},
	{
		key: 'buildingSubtype',
		apiField: 'building_subtype',
		label: 'Subtipo de Edifício',
		getValue: (r) => r.buildingSubtype,
	},
	{
		key: 'totalKwh',
		apiField: 'total_kwh',
		label: 'Total kWh',
		getValue: (r) => r.totalKwh,
		format: formatNum,
		align: 'right',
	},
	{
		key: 'totalTherms',
		apiField: 'total_therms',
		label: 'Total Therms',
		getValue: (r) => r.totalTherms,
		format: formatNum,
		align: 'right',
	},
	{
		key: 'electricityAccounts',
		apiField: 'electricity_accounts',
		label: 'Contas Elét.',
		getValue: (r) => r.electricityAccounts,
		format: formatNum,
		align: 'right',
	},
	{
		key: 'gasAccounts',
		apiField: 'gas_accounts',
		label: 'Contas Gás',
		getValue: (r) => r.gasAccounts,
		format: formatNum,
		align: 'right',
	},
]

export function EnergyTable({ records, isLoading }: EnergyTableProps) {
	const { filters, patchFilters, setSelectedRecord } = useEnergyStore()

	const handleSort = (col: SortableColumn) => {
		if (filters.sortField === col.apiField) {
			patchFilters({
				sortDir: filters.sortDir === 'asc' ? 'desc' : 'asc',
				offset: filters.offset,
			})
		} else {
			patchFilters({ sortField: col.apiField, sortDir: 'desc', offset: filters.offset })
		}
	}

	const SortIcon = ({ col }: { col: SortableColumn }) => {
		if (filters.sortField !== col.apiField)
			return <ArrowUpDown className='h-3.5 w-3.5 text-muted-foreground/50' />
		return filters.sortDir === 'asc' ? (
			<ArrowUp className='h-3.5 w-3.5 text-primary' />
		) : (
			<ArrowDown className='h-3.5 w-3.5 text-primary' />
		)
	}

	if (isLoading) {
		return (
			<div className='space-y-2'>
				{Array.from({ length: 10 }).map((_, i) => (
					<Skeleton key={i} className='h-12 w-full rounded-md' />
				))}
			</div>
		)
	}

	if (records.length === 0) {
		return (
			<div className='flex flex-col items-center justify-center py-16 text-center'>
				<p className='text-sm text-muted-foreground'>Nenhum registro encontrado.</p>
				<p className='text-xs text-muted-foreground mt-1'>Tente ajustar os filtros.</p>
			</div>
		)
	}

	return (
		<div className='rounded-lg border border-border/50 overflow-hidden'>
			<Table>
				<TableHeader>
					<TableRow className='hover:bg-transparent'>
						{columns.map((col) => (
							<TableHead
								key={col.key}
								className={cn(
									'cursor-pointer select-none whitespace-nowrap',
									col.align === 'right' && 'text-right',
								)}
								onClick={() => handleSort(col)}
							>
								<span className='inline-flex items-center gap-1.5'>
									{col.label}
									<SortIcon col={col} />
								</span>
							</TableHead>
						))}
					</TableRow>
				</TableHeader>
				<TableBody>
					{records.map((record) => (
						<TableRow
							key={record.id}
							className='cursor-pointer transition-colors hover:bg-primary/5'
							onClick={() => setSelectedRecord(record)}
						>
							{columns.map((col) => {
								const raw = col.getValue(record)
								const display = typeof raw === 'number' && col.format ? col.format(raw) : raw
								return (
									<TableCell
										key={col.key}
										className={cn('text-sm', col.align === 'right' && 'text-right font-mono')}
									>
										{display}
									</TableCell>
								)
							})}
						</TableRow>
					))}
				</TableBody>
			</Table>
		</div>
	)
}
