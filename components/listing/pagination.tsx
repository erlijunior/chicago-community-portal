import { Button } from '@/components/ui/button'
import { ChevronLeft, ChevronRight } from 'lucide-react'

interface PaginationProps {
	limit: number
	offset: number
	total: number
	onPageChange: (newOffset: number) => void
}

export function Pagination({ limit, offset, total, onPageChange }: PaginationProps) {
	const currentPage = Math.floor(offset / limit) + 1
	const totalPages = Math.ceil(total / limit)

	if (totalPages <= 1) return null

	const canPrev = currentPage > 1
	const canNext = currentPage < totalPages

	return (
		<div className='flex items-center justify-between pt-4'>
			<p className='text-sm text-muted-foreground'>
				Mostrando{' '}
				<span className='font-medium'>
					{offset + 1}–{Math.min(offset + limit, total)}
				</span>{' '}
				de <span className='font-medium'>{total.toLocaleString()}</span> registros
			</p>
			<div className='flex items-center gap-2'>
				<Button
					variant='outline'
					size='sm'
					disabled={!canPrev}
					onClick={() => onPageChange(Math.max(0, offset - limit))}
				>
					<ChevronLeft className='h-4 w-4' />
					Anterior
				</Button>
				<span className='text-sm text-muted-foreground px-2'>
					{currentPage} / {totalPages}
				</span>
				<Button
					variant='outline'
					size='sm'
					disabled={!canNext}
					onClick={() => onPageChange(offset + limit)}
				>
					Próximo
					<ChevronRight className='h-4 w-4' />
				</Button>
			</div>
		</div>
	)
}
