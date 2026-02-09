import { create } from 'zustand'
import type { EnergyFilters, EnergyRecord } from '@/lib/types/energy'

interface EnergyStoreState {
	filters: EnergyFilters
	selectedRecord: EnergyRecord | null

	setFilters: (filters: EnergyFilters) => void
	patchFilters: (patch: Partial<EnergyFilters>) => void
	resetFilters: () => void
	setSelectedRecord: (record: EnergyRecord | null) => void
}

const defaultFilters: EnergyFilters = {
	search: '',
	buildingType: '',
	buildingSubtype: '',
	communityArea: '',
	sortField: 'total_kwh',
	sortDir: 'desc',
	limit: 25,
	offset: 0,
}

export const useEnergyStore = create<EnergyStoreState>((set) => ({
	filters: { ...defaultFilters },
	selectedRecord: null,

	setFilters: (filters) => set({ filters }),
	patchFilters: (patch) =>
		set((state) => ({
			filters: { ...state.filters, ...patch, offset: patch.offset ?? 0 },
		})),
	resetFilters: () => set({ filters: { ...defaultFilters } }),
	setSelectedRecord: (record) => set({ selectedRecord: record }),
}))
