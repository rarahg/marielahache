'use client'
import { useEffect } from 'react'

function DevStyleXInjectImpl() {
	useEffect(() => {
		if (import.meta.env.DEV) {
			// @ts-expect-error: virtual module provided by the StyleX Vite plugin
			void import('virtual:stylex:css-only')
		}
	}, [])
	return <link href='/virtual:stylex.css' rel='stylesheet' />
}

export function DevStyleXInject({ cssHref }: { cssHref: string }) {
	return import.meta.env.DEV ? (
		<DevStyleXInjectImpl />
	) : (
		cssHref && <link href={cssHref} rel='stylesheet' />
	)
}
