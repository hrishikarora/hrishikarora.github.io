'use client'

import { useEffect, useRef, useState } from 'react'

/**
 * A gameplay video that behaves itself.
 *
 * The box reserves the exact aspect ratio before anything loads, so dropping
 * real footage in later causes zero layout shift. Until a `src` exists it
 * renders a placeholder at the same size, with the capture spec written on it.
 *
 * Playback rules, which matter on a site selling mobile performance:
 *  - `preload="none"` so nothing downloads until the clip is actually near
 *  - plays only while on screen, pauses the moment it leaves
 *  - muted + playsInline, the only combination iOS will autoplay
 *  - prefers-reduced-motion holds on the poster frame and never autoplays
 */

type Aspect = 'portrait' | 'landscape' | 'square'

const ASPECT_CLASS: Record<Aspect, string> = {
  portrait: 'aspect-[9/16]',
  landscape: 'aspect-video',
  square: 'aspect-square',
}

const SPEC: Record<Aspect, string> = {
  portrait: '1080 × 1920 · mp4/webm · 15–30s loop',
  landscape: '1920 × 1080 · mp4/webm · 15–30s loop',
  // Actual capture format for the shipped titles: screen-recorded square, not phone-shaped.
  square: '1080 × 1080 · mp4 · loop',
}

interface GameVideoProps {
  /** Omit while you still need to capture the footage. */
  src?: string
  poster?: string
  label: string
  aspect?: Aspect
  className?: string
  /** The clip has an audio track worth hearing: adds a sound on/off button. */
  hasSound?: boolean
}

export function GameVideo({
  src,
  poster,
  label,
  aspect = 'square',
  className = '',
  hasSound = false,
}: GameVideoProps) {
  const ref = useRef<HTMLVideoElement>(null)
  const [failed, setFailed] = useState(false)
  const [muted, setMuted] = useState(true)

  function toggleSound() {
    const video = ref.current
    if (!video) return
    const next = !muted
    video.muted = next
    setMuted(next)
    // With reduced motion the clip never autoplays, so asking for sound starts it.
    if (!next && video.paused) void video.play().catch(() => {})
  }

  useEffect(() => {
    const video = ref.current
    if (!video) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          // Autoplay can still be refused (low power mode, data saver);
          // the poster stays up in that case rather than showing a dead frame.
          void video.play().catch(() => {})
        } else {
          video.pause()
        }
      },
      { threshold: 0.25 }
    )
    io.observe(video)
    return () => io.disconnect()
  }, [src])

  const box = `relative overflow-hidden bg-bg-raised ${ASPECT_CLASS[aspect]} ${className}`

  // A still is enough for games with no capture yet (Shove Off): show the
  // poster itself rather than the capture-spec placeholder.
  if (!src && poster) {
    return (
      <div className={`${box} border border-ink/10`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={poster} alt={label} loading="lazy" className="h-full w-full object-cover" />
      </div>
    )
  }

  if (!src || failed) {
    return (
      <div className={`${box} border border-dashed border-ink/15`}>
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-6 text-center">
          <span className="text-sm font-medium text-ink/45">{label}</span>
          <span className="font-mono text-[10px] text-ink/25">{SPEC[aspect]}</span>
        </div>
      </div>
    )
  }

  return (
    <div className={`${box} border border-ink/10`}>
      <video
        ref={ref}
        src={src}
        poster={poster}
        muted={muted}
        loop
        playsInline
        preload="none"
        onError={() => setFailed(true)}
        aria-label={label}
        className="h-full w-full object-cover"
      />
      {hasSound && (
        <button
          type="button"
          onClick={toggleSound}
          aria-label={`${muted ? 'Turn sound on' : 'Turn sound off'}: ${label}`}
          className="absolute right-3 bottom-3 min-h-11 cursor-pointer border border-ink/20 bg-bg/80 px-4 text-sm font-semibold text-ink transition hover:border-ink/50"
        >
          {muted ? 'Sound on' : 'Sound off'}
        </button>
      )}
    </div>
  )
}
