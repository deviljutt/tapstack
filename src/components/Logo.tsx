type LogoProps = {
  size?: 'sm' | 'md' | 'lg'
  /** `light` for use on dark backgrounds */
  variant?: 'default' | 'light'
  className?: string
}

function StackMark({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden
    >
      <path
        d="M12 3.2L19.2 7.4L12 11.6L4.8 7.4L12 3.2Z"
        fill="#3d9a5f"
      />
      <path
        d="M4.8 9.6L12 13.8L19.2 9.6V12.2L12 16.4L4.8 12.2V9.6Z"
        fill="#2d7a4f"
      />
      <path
        d="M4.8 14.2L12 18.4L19.2 14.2V16.8L12 21L4.8 16.8V14.2Z"
        fill="#236240"
      />
    </svg>
  )
}

function DiamondMark({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden>
      <defs>
        <linearGradient id="diamond-g" x1="8" y1="6" x2="40" y2="42">
          <stop stopColor="#4aad6e" />
          <stop offset="1" stopColor="#1f5c38" />
        </linearGradient>
      </defs>
      <path
        d="M24 5L39 15.5V32.5L24 43L9 32.5V15.5L24 5Z"
        fill="url(#diamond-g)"
      />
      <path
        d="M24 10L34 17V29L24 36L14 29V17L24 10Z"
        fill="none"
        stroke="#d4af6a"
        strokeWidth="1.25"
        opacity="0.55"
      />
      <path
        d="M18.5 27V17.5H22.2V20.8H25.6V17.5H29.3V27H25.6V22.6H22.2V27H18.5Z"
        fill="#d4af6a"
      />
    </svg>
  )
}

export function Logo({
  size = 'md',
  variant = 'default',
  className = '',
}: LogoProps) {
  const text =
    size === 'lg' ? 'text-[28px]' : size === 'sm' ? 'text-[18px]' : 'text-[22px]'
  const mark =
    size === 'lg' ? 'w-6 h-6' : size === 'sm' ? 'w-[18px] h-[18px]' : 'w-5 h-5'
  const tap = variant === 'light' ? '#e8d5a3' : '#c4a35a'
  const stack = variant === 'light' ? '#9ccc65' : '#2d7a4f'

  return (
    <div
      className={`inline-flex items-center font-display font-bold tracking-tight ${text} ${className}`}
    >
      <span style={{ color: tap }}>Tap</span>
      <StackMark className={`${mark} mx-0.5`} />
      <span style={{ color: stack }}>Stack</span>
    </div>
  )
}

export function LogoCentered({ className = '' }: { className?: string }) {
  return (
    <div className={`flex flex-col items-center ${className}`}>
      <DiamondMark className="w-14 h-14 mb-3" />
      <div className="inline-flex items-center text-[32px] font-display font-bold tracking-tight leading-none">
        <span style={{ color: '#c4a35a' }}>Tap</span>
        <StackMark className="w-7 h-7 mx-0.5" />
        <span style={{ color: '#2d7a4f' }}>Stack</span>
      </div>
    </div>
  )
}
