'use client'
import { BarChart3, Table2, Zap } from 'lucide-react'
import { cn } from '@/lib/utils'
import { usePathname } from 'next/navigation'
import Link from 'next/link'

const navItems = [
	{ to: '/', label: 'Dashboard', icon: BarChart3 },
	{ to: '/listing', label: 'Listagem', icon: Table2 },
]

export function AppHeader() {
	const location = usePathname()

	return (
		<header className='sticky top-0 z-40 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60'>
			<div className='container flex h-16 items-center justify-between'>
				<Link href='/' className='flex items-center gap-2.5'>
					<div className='flex h-9 w-9 items-center justify-center rounded-lg bg-primary'>
						<Zap className='h-5 w-5 text-primary-foreground' />
					</div>
					<div className='hidden md:flex flex-col'>
						<span className='text-sm font-semibold leading-tight tracking-tight'>
							Informações sobre energia de Chicago
						</span>
						<span className='text-[11px] text-muted-foreground leading-tight'>
							Portal de Dados 2010
						</span>
					</div>
				</Link>

				<nav className='flex items-center gap-1'>
					{navItems.map((item) => {
						const isActive = location === item.to
						return (
							<Link
								key={item.to}
								href={item.to}
								className={cn(
									'flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition-colors',
									isActive
										? 'bg-primary/50 text-primary'
										: 'text-muted-foreground hover:bg-muted hover:text-foreground',
								)}
							>
								<item.icon className='h-4 w-4' />
								{item.label}
							</Link>
						)
					})}
				</nav>
			</div>
		</header>
	)
}
