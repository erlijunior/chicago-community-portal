import { useQuery } from '@tanstack/react-query'
import {
	fetchEnergyRecords,
	fetchRecordCount,
	fetchDistinctValues,
	fetchDashboardData,
} from '@/lib/api/chicago-energy'
import type {
	EnergyFilters,
	EnergyRecord,
	EnergySummary,
	BuildingTypeGroup,
} from '@/lib/types/energy'

/** Busca registros de energia paginados */
export function useEnergyRecords(filters: Partial<EnergyFilters>) {
	return useQuery({
		queryKey: ['energy-records', filters],
		queryFn: () => fetchEnergyRecords(filters),
		staleTime: 5 * 60 * 1000,
	})
}

/** Busca contagem total para paginação */
export function useEnergyCount(filters: Partial<EnergyFilters>) {
	return useQuery({
		queryKey: ['energy-count', filters],
		queryFn: () => fetchRecordCount(filters),
		staleTime: 5 * 60 * 1000,
	})
}

/** Busca valores distintos para dropdowns de filtro */
export function useDistinctValues(column: string) {
	return useQuery({
		queryKey: ['distinct', column],
		queryFn: () => fetchDistinctValues(column),
		staleTime: 30 * 60 * 1000,
	})
}

/** Calcula KPIs de resumo a partir de uma lista de registros */
function computeSummary(records: EnergyRecord[]): EnergySummary {
	const totalRecords = records.length
	const totalKwh = records.reduce((sum, r) => sum + r.totalKwh, 0)
	const totalTherms = records.reduce((sum, r) => sum + r.totalTherms, 0)
	return {
		totalRecords,
		totalKwh,
		totalTherms,
		avgKwhPerBuilding: totalRecords > 0 ? totalKwh / totalRecords : 0,
		avgThermsPerBuilding: totalRecords > 0 ? totalTherms / totalRecords : 0,
	}
}

/** Agrupa registros por tipo de edifício */
function groupByBuildingType(records: EnergyRecord[]): BuildingTypeGroup[] {
	const map = new Map<string, { count: number; kwh: number; therms: number }>()

	for (const r of records) {
		const key = r.buildingType || 'Unknown'
		const existing = map.get(key) || { count: 0, kwh: 0, therms: 0 }
		existing.count += 1
		existing.kwh += r.totalKwh
		existing.therms += r.totalTherms
		map.set(key, existing)
	}

	return Array.from(map.entries())
		.map(([buildingType, data]) => ({
			buildingType,
			count: data.count,
			totalKwh: data.kwh,
			totalTherms: data.therms,
			avgKwh: data.count > 0 ? data.kwh / data.count : 0,
			avgTherms: data.count > 0 ? data.therms / data.count : 0,
		}))
		.sort((a, b) => b.totalKwh - a.totalKwh)
}

/** Hook de dados do dashboard — retorna resumo, grupos e registros principais */
export function useDashboardData() {
	const query = useQuery({
		queryKey: ['dashboard-data'],
		queryFn: fetchDashboardData,
		staleTime: 10 * 60 * 1000,
	})

	const records = query.data ?? []
	const summary = computeSummary(records)
	const groups = groupByBuildingType(records)

	return {
		...query,
		summary,
		groups,
		records,
	}
}
