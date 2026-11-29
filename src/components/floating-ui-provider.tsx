'use client'

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
  type RefObject,
} from 'react'

/**
 * Standardized z-index layering across NORI frontend:
 * - 30: Fixed bottom bars (MobileBottomNav, VehicleDetail StickyBookingBar)
 * - 40: Sticky header & non-blocking floating actions/prompts (AIAssistantLauncher, PwaManager install prompt)
 * - 45: Modal/sheet backdrops (Catalogue mobile filter backdrop)
 * - 50: Overlays, drawers, chat dialog, SW update / offline / toast notifications
 * - Native <dialog> (Dialog, BookingNotificationCenter): Browser top layer
 */
export const FLOATING_Z_INDEX = {
  bottomBar: 30,
  floatingControl: 40,
  backdrop: 45,
  overlay: 50,
} as const

export const FLOATING_STACK_GAP_PX = 16
export const FLOATING_BAR_GAP_PX = 12

export type FloatingSlotId = 'bottom-bar' | 'ai-launcher' | 'pwa-install'

type FloatingSlotsState = Partial<Record<FloatingSlotId, number>>

type FloatingUiContextValue = {
  /** Distance from viewport bottom to top edge of visible bottom bar (MobileBottomNav / StickyBookingBar) */
  bottomBarTop: number
  /** Distance from viewport bottom to top edge of visible AI Assistant launcher */
  aiLauncherTop: number
  /** Distance from viewport bottom to top edge of visible PWA Install / iOS guide card */
  pwaInstallTop: number
  /** Whether the AI Chat Panel is currently open */
  isAiChatOpen: boolean
  setAiChatOpen: (open: boolean) => void
  reportSlotTop: (id: FloatingSlotId, topFromBottomPx: number) => void
}

const FloatingUiContext = createContext<FloatingUiContextValue>({
  bottomBarTop: 0,
  aiLauncherTop: 0,
  pwaInstallTop: 0,
  isAiChatOpen: false,
  setAiChatOpen: () => {},
  reportSlotTop: () => {},
})

export function FloatingUiProvider({ children }: { children: ReactNode }) {
  const [slots, setSlots] = useState<FloatingSlotsState>({})
  const [isAiChatOpen, setIsAiChatOpen] = useState(false)

  const reportSlotTop = useCallback((id: FloatingSlotId, topFromBottomPx: number) => {
    const normalized = Math.max(0, Math.ceil(topFromBottomPx))
    setSlots((prev) => {
      if ((prev[id] ?? 0) === normalized) return prev
      return { ...prev, [id]: normalized }
    })
  }, [])

  const value = useMemo<FloatingUiContextValue>(
    () => ({
      bottomBarTop: slots['bottom-bar'] ?? 0,
      aiLauncherTop: slots['ai-launcher'] ?? 0,
      pwaInstallTop: slots['pwa-install'] ?? 0,
      isAiChatOpen,
      setAiChatOpen: setIsAiChatOpen,
      reportSlotTop,
    }),
    [slots, isAiChatOpen, reportSlotTop],
  )

  return <FloatingUiContext.Provider value={value}>{children}</FloatingUiContext.Provider>
}

export function useFloatingUi() {
  return useContext(FloatingUiContext)
}

/**
 * Measures a fixed/floating element's real occupied height from the bottom edge of the
 * viewport (`window.innerHeight - rect.top`) via ResizeObserver + viewport resize, returning 0
 * whenever the element is unmounted, hidden (`display: none`), or inactive.
 */
export function useFloatingSlot(
  id: FloatingSlotId,
  ref: RefObject<HTMLElement | null>,
  active = true,
  repositionDeps: readonly unknown[] = [],
) {
  const { reportSlotTop } = useFloatingUi()
  const depsSignature = repositionDeps.map(String).join('|')

  useEffect(() => {
    if (!active) {
      reportSlotTop(id, 0)
      return
    }
    const el = ref.current
    if (!el) {
      reportSlotTop(id, 0)
      return
    }

    const measure = () => {
      const node = ref.current
      if (!node) {
        reportSlotTop(id, 0)
        return
      }
      const cs = window.getComputedStyle(node)
      const rect = node.getBoundingClientRect()
      if (
        cs.display === 'none' ||
        cs.visibility === 'hidden' ||
        rect.width <= 0 ||
        rect.height <= 0
      ) {
        reportSlotTop(id, 0)
        return
      }
      reportSlotTop(id, Math.max(0, Math.ceil(window.innerHeight - rect.top)))
    }

    measure()
    const raf = window.requestAnimationFrame(measure)

    let ro: ResizeObserver | null = null
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(measure)
      ro.observe(el)
    }
    window.addEventListener('resize', measure, { passive: true })
    window.visualViewport?.addEventListener('resize', measure)

    return () => {
      window.cancelAnimationFrame(raf)
      ro?.disconnect()
      window.removeEventListener('resize', measure)
      window.visualViewport?.removeEventListener('resize', measure)
      reportSlotTop(id, 0)
    }
  }, [id, ref, active, depsSignature, reportSlotTop])
}
