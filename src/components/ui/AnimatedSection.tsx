import { useEffect, useRef, type ReactNode } from 'react'
import { cn } from '@/lib/cn'

type AnimatedSectionProps = {
  children: ReactNode
  className?: string
  id?: string
}

function AnimatedSection({ children, className, id }: AnimatedSectionProps) {
  const section = useRef<HTMLElement>(null)

  useEffect(() => {
    const node = section.current
    if (!node || !window.IntersectionObserver || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    // Keep sections visible by default, including when opening a direct link.
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      if (window.location.hash !== '#' + id) {
        node.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 450, easing: 'ease-out' })
      }
    })
    observer.observe(node)
    return () => observer.disconnect()
  }, [id])

  return (
    <section ref={section} className={cn('section-shell', className)} id={id}>
      {children}
    </section>
  )
}

export default AnimatedSection
