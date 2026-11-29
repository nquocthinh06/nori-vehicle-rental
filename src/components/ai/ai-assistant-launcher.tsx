'use client'

import dynamic from 'next/dynamic'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import {
  FLOATING_BAR_GAP_PX,
  useFloatingSlot,
  useFloatingUi,
} from '@/components/floating-ui-provider'
import { Icon } from '@/components/ui/icon'

const LazyAIChatPanel = dynamic(() => import('./ai-chat-panel').then((mod) => mod.AIChatPanel), {
  ssr: false,
})

/**
 * Lightweight floating trigger for NORI AI Assistant.
 * - Lazy-loads the full chat panel ONLY when opened (zero initial bundle overhead).
 * - Stays anchored at the bottom-right corner and dynamically positions above any measured
 *   bottom bar (MobileBottomNav / StickyBookingBar) via FloatingUiProvider.
 * - Reports its real bounding geometry so PwaManager stacks cleanly above it (>= 16px gap).
 */
export function AIAssistantLauncher() {
  const pathname = usePathname() ?? '/'
  const [open, setOpen] = useState(false)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const { bottomBarTop, setAiChatOpen } = useFloatingUi()

  const isHiddenRoute =
    pathname.startsWith('/dashboard') ||
    pathname.startsWith('/admin') ||
    pathname.startsWith('/offline')

  const isVehicleDetail = /^\/vehicles\/[^/]+/.test(pathname)
  const isCheckout = pathname.startsWith('/checkout')
  const isLauncherVisible = !isHiddenRoute && !open

  useFloatingSlot('ai-launcher', triggerRef, isLauncherVisible, [bottomBarTop, pathname])

  useEffect(() => {
    setAiChatOpen(!isHiddenRoute && open)
    return () => setAiChatOpen(false)
  }, [isHiddenRoute, open, setAiChatOpen])

  if (isHiddenRoute) {
    return null
  }

  // Fallback CSS classes prevent SSR/pre-hydration overlap before ResizeObserver runs;
  // once a bottom bar is measured (`bottomBarTop > 0`), exact pixel bottom overrides it.
  const positionClass = isCheckout
    ? 'hidden lg:inline-flex lg:bottom-6 lg:right-6'
    : isVehicleDetail
      ? 'inline-flex bottom-[calc(5.25rem+env(safe-area-inset-bottom))] right-4 lg:bottom-6 lg:right-6'
      : 'inline-flex bottom-[calc(4.75rem+env(safe-area-inset-bottom))] right-4 lg:bottom-6 lg:right-6'

  const dynamicStyle =
    bottomBarTop > 0 ? { bottom: `${bottomBarTop + FLOATING_BAR_GAP_PX}px` } : undefined

  return (
    <>
      {!open && (
        <button
          ref={triggerRef}
          type="button"
          data-testid="nori-ai-launcher"
          aria-label="Mở Trợ lý AI NORI"
          aria-expanded={open}
          onClick={() => setOpen(true)}
          style={dynamicStyle}
          className={`fixed z-40 min-h-touch items-center gap-2 rounded-pill bg-brand px-4 py-2.5 text-small font-semibold text-inverse shadow-float transition-colors hover:bg-brand-hover focus-visible:outline-offset-4 active:translate-y-px ${positionClass}`}
        >
          <Icon name="sparkles" className="size-4 shrink-0" />
          <span>Trợ lý AI</span>
        </button>
      )}

      {open && (
        <LazyAIChatPanel
          onClose={() => {
            setOpen(false)
            window.requestAnimationFrame(() => triggerRef.current?.focus())
          }}
        />
      )}
    </>
  )
}
