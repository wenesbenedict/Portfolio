import {
  useRef,
  type AnchorHTMLAttributes,
  type ButtonHTMLAttributes,
  type PointerEvent,
  type ReactNode,
} from 'react'
import { ArrowUpRight } from 'lucide-react'
import { useReducedMotion } from '../../hooks/useReducedMotion'

type Variant = 'primary' | 'secondary'

interface BaseProps {
  variant?: Variant
  children: ReactNode
  showArrow?: boolean
  className?: string
}

type ButtonAsButton = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined
  }

type ButtonAsLink = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string
  }

export function Button({
  variant = 'primary',
  children,
  showArrow = true,
  className = '',
  ...props
}: ButtonAsButton | ButtonAsLink) {
  const reducedMotion = useReducedMotion()
  const elRef = useRef<HTMLElement>(null)

  const handlePointerMove = (e: PointerEvent<HTMLElement>) => {
    if (reducedMotion || e.pointerType !== 'mouse' || !elRef.current) return
    const rect = elRef.current.getBoundingClientRect()
    const dx = ((e.clientX - rect.left) / rect.width - 0.5) * 7
    const dy = ((e.clientY - rect.top) / rect.height - 0.5) * 5
    elRef.current.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`
  }

  const handlePointerLeave = () => {
    if (!elRef.current) return
    elRef.current.style.transform = 'translate3d(0, 0, 0)'
  }

  const baseStyles =
    'group inline-flex items-center justify-center gap-3 min-h-[46px] rounded-[2px] px-5 py-2.5 text-sm font-semibold border transition-[background-color,border-color,color,transform] duration-200 ease-out cursor-pointer'

  const variantStyles =
    variant === 'primary'
      ? 'bg-[var(--accent-primary)] border-[var(--accent-primary)] text-[var(--bg-canvas)] hover:bg-[#d1e87b] hover:border-[#d1e87b]'
      : 'bg-transparent border-[var(--border-hairline)] text-[var(--text-primary)] hover:border-[var(--border-active)] hover:bg-[var(--bg-surface)]'

  const combined = `${baseStyles} ${variantStyles} ${className}`

  const content = (
    <>
      <span>{children}</span>
      {showArrow && (
        <ArrowUpRight
          size={16}
          aria-hidden="true"
          className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      )}
    </>
  )

  if ('href' in props && props.href !== undefined) {
    return (
      <a
        ref={elRef as React.RefObject<HTMLAnchorElement>}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className={combined}
        {...props}
      >
        {content}
      </a>
    )
  }

  return (
    <button
      ref={elRef as React.RefObject<HTMLButtonElement>}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={combined}
      {...(props as ButtonHTMLAttributes<HTMLButtonElement>)}
    >
      {content}
    </button>
  )
}
