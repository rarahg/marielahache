'use client'
import { isoAssert } from '@prncss-xyz/react-utils'
import {
	type ComponentProps,
	createContext,
	type ReactNode,
	use,
	useOptimistic,
	useTransition,
} from 'react'
import { Link, useRouter } from 'waku'

type Navigation = {
	last: string
	next: string | undefined
	navigate: (to: string, scroll: boolean | undefined) => void
}

const NavigationContext = createContext<Navigation | null>(null)

/**
 * Shares the committed path (`last`) and the pending destination (`next`),
 * so every `NavLink` moves its highlight as soon as navigation starts.
 */
export function NavigationProvider({ children }: { children: ReactNode }) {
	const { path, push } = useRouter()
	const [next, setNext] = useOptimistic<string | undefined>(undefined)
	const [, startTransition] = useTransition()
	function navigate(to: string, scroll: boolean | undefined) {
		startTransition(async () => {
			setNext(to)
			await push(to as any, { scroll })
		})
	}
	return (
		<NavigationContext value={{ last: path, next, navigate }}>
			{children}
		</NavigationContext>
	)
}

function useNavigation() {
	const navigation = use(NavigationContext)
	isoAssert(navigation, 'NavigationProvider is missing')
	return navigation
}

/**
 * Whether a navigation started through `NavLink` is still in flight, until the
 * destination page has been rendered.
 */
export function useNavigationPending() {
	return useNavigation().next !== undefined
}

export function NavLink({
	to,
	children,
	onClick,
	scroll,
	...rest
}: Omit<ComponentProps<typeof Link>, 'to'> & { to: string }) {
	const { last, next, navigate } = useNavigation()
	return (
		<Link
			{...rest}
			aria-current={(next ?? last) === to ? 'page' : undefined}
			to={to as any}
			onClick={(event) => {
				onClick?.(event)
				if (
					event.defaultPrevented ||
					event.button !== 0 ||
					event.metaKey ||
					event.ctrlKey ||
					event.shiftKey ||
					event.altKey
				)
					return
				event.preventDefault()
				const destination = new URL(event.currentTarget.href)
				const smoothScroll =
					scroll !== false && !destination.hash && (scroll || last !== to)
				if (smoothScroll) {
					window.scrollTo({
						left: 0,
						top: 0,
						behavior: window.matchMedia('(prefers-reduced-motion: reduce)')
							.matches
							? 'instant'
							: 'smooth',
					})
				}
				navigate(to, smoothScroll ? false : scroll)
			}}
		>
			{children}
		</Link>
	)
}
