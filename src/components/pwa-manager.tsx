'use client'

import { useEffect, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'
import { FLOATING_STACK_GAP_PX, useFloatingSlot, useFloatingUi } from './floating-ui-provider'
import { Button } from './ui'
import { Icon } from './ui/icon'

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>
}

const INSTALL_DISMISSED_KEY = 'nori_pwa_install_dismissed'

function detectStandaloneMode(): boolean {
  if (typeof window === 'undefined') return false
  return (
    window.matchMedia('(display-mode: standalone)').matches ||
    window.matchMedia('(display-mode: window-controls-overlay)').matches ||
    window.matchMedia('(display-mode: minimal-ui)').matches ||
    window.matchMedia('(display-mode: fullscreen)').matches ||
    (window.navigator as Navigator & { standalone?: boolean }).standalone === true ||
    document.referrer.startsWith('android-app://')
  )
}

export function PwaManager() {
  const pathname = usePathname() ?? '/'
  const [offline, setOffline] = useState(false)
  const [updateReady, setUpdateReady] = useState<ServiceWorkerRegistration | null>(null)
  const [installPrompt, setInstallPrompt] = useState<BeforeInstallPromptEvent | null>(null)
  const [iosGuideOpen, setIosGuideOpen] = useState(false)
  const [dismissed, setDismissed] = useState(true)
  const [isInstalled, setIsInstalled] = useState(false)
  const [isIosSafari, setIsIosSafari] = useState(false)

  const installCardRef = useRef<HTMLDivElement>(null)
  const { bottomBarTop, aiLauncherTop, pwaInstallTop, isAiChatOpen } = useFloatingUi()

  useEffect(() => {
    setOffline(typeof navigator !== 'undefined' ? !navigator.onLine : false)
    setIsInstalled(detectStandaloneMode())
    setIsIosSafari(
      /iPad|iPhone|iPod/.test(window.navigator.userAgent) &&
        !/CriOS|FxiOS|EdgiOS/.test(window.navigator.userAgent),
    )

    // Detect already-installed WebAPK / PWA when browser supports getInstalledRelatedApps
    const navWithApps = window.navigator as Navigator & {
      getInstalledRelatedApps?: () => Promise<unknown[]>
    }
    if (typeof navWithApps.getInstalledRelatedApps === 'function') {
      navWithApps
        .getInstalledRelatedApps()
        .then((apps) => {
          if (Array.isArray(apps) && apps.length > 0) {
            setIsInstalled(true)
          }
        })
        .catch(() => undefined)
    }

    const standaloneMq = window.matchMedia('(display-mode: standalone)')
    const onDisplayModeChange = (e: MediaQueryListEvent) => {
      if (e.matches) {
        setIsInstalled(true)
        setInstallPrompt(null)
      }
    }
    standaloneMq.addEventListener('change', onDisplayModeChange)

    const onAppInstalled = () => {
      setIsInstalled(true)
      setInstallPrompt(null)
      setIosGuideOpen(false)
    }
    window.addEventListener('appinstalled', onAppInstalled)

    const onOnline = () => setOffline(false)
    const onOffline = () => setOffline(true)
    window.addEventListener('online', onOnline)
    window.addEventListener('offline', onOffline)

    const wasDismissed =
      typeof window !== 'undefined' && window.localStorage.getItem(INSTALL_DISMISSED_KEY) === '1'
    setDismissed(wasDismissed)

    const onStorage = (e: StorageEvent) => {
      if (e.key === INSTALL_DISMISSED_KEY) {
        setDismissed(e.newValue === '1')
      }
    }
    window.addEventListener('storage', onStorage)

    const onBeforeInstall = (event: Event) => {
      event.preventDefault()
      if (detectStandaloneMode()) {
        setIsInstalled(true)
        return
      }
      setInstallPrompt(event as BeforeInstallPromptEvent)
    }
    window.addEventListener('beforeinstallprompt', onBeforeInstall)

    // Register Service Worker strictly in production; in development unregister any stale SW and clear caches
    // so HMR chunks and dev assets are never intercepted by an outdated app shell.
    if (typeof navigator !== 'undefined' && 'serviceWorker' in navigator) {
      if (process.env.NODE_ENV === 'production') {
        navigator.serviceWorker
          .register('/sw.js', { scope: '/' })
          .then((registration) => {
            if (registration.waiting) {
              setUpdateReady(registration)
            }
            registration.addEventListener('updatefound', () => {
              const installing = registration.installing
              if (!installing) return
              installing.addEventListener('statechange', () => {
                if (installing.state === 'installed' && navigator.serviceWorker.controller) {
                  setUpdateReady(registration)
                }
              })
            })
          })
          .catch(() => undefined)
      } else {
        navigator.serviceWorker
          .getRegistrations()
          .then((regs) => Promise.all(regs.map((reg) => reg.unregister())))
          .catch(() => undefined)
        if (typeof caches !== 'undefined') {
          caches
            .keys()
            .then((keys) =>
              Promise.all(
                keys.filter((k) => k.startsWith('nori-pwa-')).map((k) => caches.delete(k)),
              ),
            )
            .catch(() => undefined)
        }
      }
    }

    return () => {
      standaloneMq.removeEventListener('change', onDisplayModeChange)
      window.removeEventListener('appinstalled', onAppInstalled)
      window.removeEventListener('online', onOnline)
      window.removeEventListener('offline', onOffline)
      window.removeEventListener('storage', onStorage)
      window.removeEventListener('beforeinstallprompt', onBeforeInstall)
    }
  }, [])

  function dismissInstall() {
    setDismissed(true)
    setInstallPrompt(null)
    setIosGuideOpen(false)
    try {
      window.localStorage.setItem(INSTALL_DISMISSED_KEY, '1')
    } catch {
      // ignore storage errors
    }
  }

  async function triggerInstall() {
    if (!installPrompt) return
    await installPrompt.prompt()
    const choice = await installPrompt.userChoice
    if (choice.outcome === 'accepted') {
      setIsInstalled(true)
      setInstallPrompt(null)
    } else {
      dismissInstall()
    }
  }

  function applyUpdate() {
    if (!updateReady?.waiting) return
    let reloaded = false
    const reloadOnce = () => {
      if (reloaded) return
      reloaded = true
      window.location.reload()
    }
    if (typeof navigator !== 'undefined' && 'serviceWorker' in navigator) {
      navigator.serviceWorker.addEventListener('controllerchange', reloadOnce, { once: true })
    }
    updateReady.waiting.postMessage({ type: 'SKIP_WAITING' })
    window.setTimeout(reloadOnce, 1500)
  }

  const isDashboardOrAdmin = pathname.startsWith('/dashboard') || pathname.startsWith('/admin')
  const isInstallBlockedRoute =
    isDashboardOrAdmin || pathname.startsWith('/offline') || pathname.startsWith('/checkout')

  const showInstallPrompt = Boolean(
    !isInstallBlockedRoute && !isInstalled && !dismissed && !isAiChatOpen && installPrompt,
  )
  const showIosGuide = Boolean(
    !isInstallBlockedRoute &&
    !isInstalled &&
    !dismissed &&
    !isAiChatOpen &&
    !installPrompt &&
    isIosSafari,
  )

  const installAnchorTop = Math.max(bottomBarTop, aiLauncherTop)
  const installBottomStyle =
    installAnchorTop > 0 ? { bottom: `${installAnchorTop + FLOATING_STACK_GAP_PX}px` } : undefined

  useFloatingSlot('pwa-install', installCardRef, showInstallPrompt || showIosGuide, [
    installAnchorTop,
    iosGuideOpen,
    pathname,
  ])

  if (isDashboardOrAdmin) return null

  const updateAnchorTop = Math.max(bottomBarTop, aiLauncherTop, pwaInstallTop)
  const updateBottomStyle =
    updateAnchorTop > 0 ? { bottom: `${updateAnchorTop + FLOATING_STACK_GAP_PX}px` } : undefined

  return (
    <>
      {offline && (
        <div
          role="status"
          aria-live="polite"
          className="sticky top-0 z-50 flex items-center justify-center gap-2 bg-warning-soft px-4 py-2 text-center text-caption font-medium text-warning"
        >
          <Icon name="alert" className="size-4 shrink-0" />
          <span>
            Bạn đang mất kết nối Internet. Giá xe, lịch trống và chức năng đặt xe tạm thời không khả
            dụng.
          </span>
        </div>
      )}

      {updateReady && (
        <div
          role="status"
          aria-live="polite"
          style={updateBottomStyle}
          className="fixed bottom-[calc(1rem+env(safe-area-inset-bottom,0px))] left-4 right-4 z-50 mx-auto flex max-w-sm items-center gap-2.5 rounded-card border border-brand/30 bg-night px-4 py-3 text-small text-inverse shadow-float lg:bottom-6 lg:left-auto lg:right-6 lg:mx-0"
        >
          <span className="min-w-0 flex-1">NORI có phiên bản cập nhật mới.</span>
          <Button size="sm" onClick={applyUpdate} className="shrink-0">
            Cập nhật
          </Button>
          <Button
            size="sm"
            variant="ghost"
            aria-label="Đóng thông báo cập nhật"
            onClick={() => setUpdateReady(null)}
            className="shrink-0 text-inverse/80 hover:bg-night-soft hover:text-inverse"
          >
            <Icon name="close" className="size-4" />
          </Button>
        </div>
      )}

      {showInstallPrompt && (
        <div
          ref={installCardRef}
          role="region"
          aria-label="Cài đặt ứng dụng NORI"
          data-testid="nori-pwa-install-prompt"
          style={installBottomStyle}
          className="fixed bottom-[calc(1rem+env(safe-area-inset-bottom,0px))] left-4 right-4 z-40 mx-auto flex max-w-md items-center justify-between gap-3 rounded-card border border-line bg-canvas p-3.5 shadow-float lg:bottom-6 lg:left-auto lg:right-6 lg:mx-0 lg:w-[min(26rem,calc(100vw-3rem))]"
        >
          <div className="min-w-0">
            <p className="text-small font-semibold text-ink">Cài đặt ứng dụng NORI</p>
            <p className="text-caption text-muted">Truy cập nhanh từ màn hình chính.</p>
          </div>
          <div className="flex shrink-0 items-center gap-1.5">
            <Button size="sm" onClick={triggerInstall}>
              Cài đặt
            </Button>
            <Button
              size="sm"
              variant="ghost"
              aria-label="Đóng gợi ý cài đặt"
              title="Đóng"
              onClick={dismissInstall}
            >
              <Icon name="close" className="size-4" />
            </Button>
          </div>
        </div>
      )}

      {showIosGuide && (
        <div
          ref={installCardRef}
          role="region"
          aria-label="Hướng dẫn cài đặt trên iPhone"
          data-testid="nori-pwa-ios-guide"
          style={installBottomStyle}
          className="fixed bottom-[calc(1rem+env(safe-area-inset-bottom,0px))] left-4 right-4 z-40 mx-auto max-w-md rounded-card border border-line bg-canvas p-3.5 shadow-float lg:hidden"
        >
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="text-small font-semibold text-ink">Thêm NORI vào màn hình chính</p>
              {iosGuideOpen ? (
                <p className="mt-1 text-caption leading-relaxed text-muted">
                  Nhấn biểu tượng <strong>Chia sẻ (Share)</strong> ở thanh trình duyệt Safari, sau
                  đó chọn <strong>Thêm vào MH chính (Add to Home Screen)</strong>.
                </p>
              ) : (
                <p className="mt-0.5 text-caption text-muted">Mở nhanh như ứng dụng trên iOS.</p>
              )}
            </div>
            <Button size="sm" variant="ghost" aria-label="Đóng hướng dẫn" onClick={dismissInstall}>
              <Icon name="close" className="size-4" />
            </Button>
          </div>
          {!iosGuideOpen && (
            <Button
              size="sm"
              variant="secondary"
              className="mt-2.5 w-full"
              onClick={() => setIosGuideOpen(true)}
            >
              Xem hướng dẫn cài đặt iOS
            </Button>
          )}
        </div>
      )}
    </>
  )
}
