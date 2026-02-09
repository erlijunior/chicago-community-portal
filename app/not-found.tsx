import Link from 'next/link'
import { AlertCircle, Home } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function NotFound() {
	return (
		<div className='flex min-h-screen items-center justify-center bg-background'>
			<div className='mx-auto max-w-md px-4 text-center'>
				<div className='mb-6 flex justify-center'>
					<div className='flex h-16 w-16 items-center justify-center rounded-full bg-destructive/10'>
						<AlertCircle className='h-8 w-8 text-destructive' />
					</div>
				</div>

				<h1 className='mb-2 text-6xl font-bold text-foreground'>404</h1>
				
				<h2 className='mb-3 text-xl font-semibold text-foreground'>
					Página não encontrada
				</h2>
				
				<p className='mb-8 text-sm text-muted-foreground'>
					A página que você está procurando não existe ou foi movida.
				</p>

				<Link href='/'>
					<Button className='gap-2'>
						<Home className='h-4 w-4' />
						Voltar para o início
					</Button>
				</Link>
			</div>
		</div>
	)
}
