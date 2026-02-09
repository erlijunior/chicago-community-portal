import { Card, CardContent } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import type { BuildingTypeGroup } from '@/lib/types/energy'
import { ArrowRight } from 'lucide-react'
import Link from 'next/link'

interface QuickLinksProps {
	groups: BuildingTypeGroup[]
	isLoading: boolean
}

const formatKwh = (n: number): string => {
	if (n >= 1_000_000_000) return `${(n / 1_000_000_000).toFixed(1)}B kWh`
	if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M kWh`
	if (n >= 1_000) return `${(n / 1_000).toFixed(0)}K kWh`
	return `${n} kWh`
}

export function QuickLinks({ groups, isLoading }: QuickLinksProps) {
	const topGroups = groups.slice(0, 6)

	if (isLoading) {
		return (
			<div className='grid gap-3 sm:grid-cols-2 lg:grid-cols-3'>
				{Array.from({ length: 6 }).map((_, i) => (
					<Skeleton key={i} className='h-20 w-full rounded-lg' />
				))}
			</div>
		)
	}

	return (
		<div>
			<h2 className='mb-3 text-sm font-semibold text-muted-foreground uppercase tracking-wider'>
				Explorar por Tipo
			</h2>
			<div className='grid gap-3 sm:grid-cols-2 lg:grid-cols-3'>
				{topGroups.map((g) => (
					<Link
						key={g.buildingType}
						href={`/listing?buildingType=${encodeURIComponent(g.buildingType)}`}
					>
						<Card className='border-border/50 transition-colors hover:border-primary/30 hover:bg-primary/5 cursor-pointer group'>
							<CardContent className='flex items-center justify-between p-4'>
								<div className='flex flex-col gap-0.5'>
									<span className='text-sm font-medium'>{g.buildingType}</span>
									<span className='text-xs text-muted-foreground'>
										{g.count.toLocaleString()} registros · {formatKwh(g.totalKwh)}
									</span>
								</div>
								<ArrowRight className='h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary' />
							</CardContent>
						</Card>
					</Link>
				))}
			</div>
		</div>
	)
}
