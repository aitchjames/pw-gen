'use client'

/**
 * Loading state component to prevent hydration mismatch
 */
export default function LoadingState() {
  return (
    <main className="wrap">
      <div style={{ opacity: 0, height: '1px' }} aria-hidden="true">
        Loading...
      </div>
    </main>
  )
}

