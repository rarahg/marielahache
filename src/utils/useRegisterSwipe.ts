'use client'
import { type TouchEvent, useRef } from 'react'

function sgn(n: number) {
	if (n > 0) return 1
	if (n < 0) return -1
	throw new Error('unexpected value')
}

export function useRegisterSwipe({
	onSwipeX,
	onSwipeY,
	threshold = 50,
}: {
	onSwipeX?: (d: -1 | 1) => void
	onSwipeY?: (d: -1 | 1) => void
	threshold?: number
}) {
	const touchStart = useRef<{ x: number; y: number }>(undefined)

	return {
		onTouchStart: (e: TouchEvent) => {
			touchStart.current = {
				x: e.targetTouches[0]!.clientX,
				y: e.targetTouches[0]!.clientY,
			}
		},
		onTouchEnd: (e: TouchEvent) => {
			const start = touchStart.current
			if (!start) return
			touchStart.current = undefined
			const touch = e.changedTouches[0]!
			const dx = touch.clientX - start.x
			const dy = touch.clientY - start.y
			if (Math.abs(dx) > Math.abs(dy)) {
				if (Math.abs(dx) > threshold) onSwipeX?.(sgn(dx))
				return
			}
			if (Math.abs(dy) > Math.abs(dx)) {
				if (Math.abs(dy) > threshold) onSwipeY?.(sgn(dy))
				return
			}
		},
	}
}
