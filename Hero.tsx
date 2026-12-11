import { useRef, useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, MousePointer2, Sparkles } from 'lucide-react'
import { scrollToSection } from '@/utils/helpers'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'

interface Particle {
  x: number
  y: number
  size: number
  opacity: number
  speedX: number
  speedY: number
  hue: number
}

export const Hero = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const heroRef = useRef<HTMLDivElement>(null)
  const [particles, setParticles] = useState<Particle[]>([])
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [reducedMotion, setReducedMotion] = useState(false)

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReducedMotion(mediaQuery.matches)
    const handleChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches)
    mediaQuery.addEventListener('change', handleChange)
    return () => mediaQuery.removeEventListener('change', handleChange)
  }, [])

  // Initialize particles
  useEffect(() => {
    if (reducedMotion) return

    const canvas = canvasRef.current
    if (!canvas) return

    const newParticles: Particle[] = []
    const count = window.innerWidth < 768 ? 30 : 60

    for (let i = 0; i < count; i++) {
      newParticles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 2 + 0.5,
        opacity: Math.random() * 0.5 + 0.1,
        speedX: (Math.random() - 0.5) * 0.5,
        speedY: (Math.random() - 0.5) * 0.5,
        hue: Math.random() > 0.5 ? 200 : 270, // Blue or Violet
      })
    }

    setParticles(newParticles)
  }, [reducedMotion])

  // Animation loop
  useEffect(() => {
    if (reducedMotion) return

    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animationId: number

    const resizeCanvas = () => {
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
    }

    resizeCanvas()
    window.addEventListener('resize', resizeCanvas)

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      setParticles((prev) =>
        prev.map((particle) => {
          // Mouse attraction
          const dx = mousePosition.x - particle.x
          const dy = mousePosition.y - particle.y
          const dist = Math.sqrt(dx * dx + dy * dy)
          const maxDist = 200

          let newSpeedX = particle.speedX
          let newSpeedY = particle.speedY

          if (dist < maxDist && dist > 0) {
            const force = (maxDist - dist) / maxDist * 0.02
            newSpeedX += (dx / dist) * force
            newSpeedY += (dy / dist) * force
          }

          // Apply velocity with damping
          newSpeedX *= 0.99
          newSpeedY *= 0.99

          let newX = particle.x + newSpeedX
          let newY = particle.y + newSpeedY

          // Wrap around edges
          if (newX < 0) newX = canvas.width
          if (newX > canvas.width) newX = 0
          if (newY < 0) newY = canvas.height
          if (newY > canvas.height) newY = 0

          // Draw particle
          ctx.beginPath()
          ctx.arc(newX, newY, particle.size, 0, Math.PI * 2)
          ctx.fillStyle = `hsla(${particle.hue}, 100%, 70%, ${particle.opacity})`
          ctx.fill()

          // Draw connections
          prev.forEach((other) => {
            const dx = other.x - newX
            const dy = other.y - newY
            const dist = Math.sqrt(dx * dx + dy * dy)
            if (dist < 120) {
              ctx.beginPath()
              ctx.moveTo(newX, newY)
              ctx.lineTo(other.x, other.y)
              ctx.strokeStyle = `hsla(${particle.hue}, 100%, 70%, ${0.05 * (1 - dist / 120)})`
              ctx.lineWidth = 0.5
              ctx.stroke()
            }
          })

          return {
            ...particle,
            x: newX,
            y: newY,
            speedX: newSpeedX,
            speedY: newSpeedY,
          }
        })
      )

      animationId = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener('resize', resizeCanvas)
    }
  }, [mousePosition, reducedMotion])

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    setMousePosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    })
  }

  const scrollToServices = () => scrollToSection('services')
  const scrollToContact = () => scrollToSection('contact')

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden hero-gradient-bg"
      onMouseMove={handleMouseMove}
      aria-labelledby="hero-heading"
    >
      {/* Canvas for particles */}
      <div className="absolute inset-0 pointer-events-none">
        <canvas
          ref={canvasRef}
          className="w-full h-full"
          aria-hidden="true"
        />
      </div>

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 grid-pattern opacity-50 pointer-events-none" aria-hidden="true" />

      {/* Floating Orb Elements */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <motion.div
          className="absolute top-1/4 left-1/10 w-72 h-72 rounded-full bg-gradient-to-r from-accent-blue/20 to-accent-violet/20 blur-3xl"
          animate={{
            scale: [1, 1.1, 1],
            x: [0, 20, 0],
            y: [0, -20, 0],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/10 w-96 h-96 rounded-full bg-gradient-to-r from-accent-violet/15 to-accent-neon/15 blur-3xl"
          animate={{
            scale: [1, 1.05, 1],
            x: [0, -15, 0],
            y: [0, 15, 0],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        />
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full border border-accent-neon/10"
          animate={{
            rotate: [0, 360],
            borderRadius: ['50%', '60% 40% 30% 70%/60% 30% 70% 40%', '50%'],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        />
      </div>

      {/* Floating UI Mockups */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <motion.div
          className="absolute top-20 right-20 w-64 h-48 bg-primary/30 backdrop-blur-md border border-white/10 rounded-xl shadow-glow-blue"
          animate={{ y: [0, -15, 0], rotate: [0, 2, 0, -2, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <div className="w-full h-full bg-gradient-to-br from-accent-blue/10 to-accent-violet/10 rounded-xl" />
        </motion.div>
        <motion.div
          className="absolute bottom-20 left-20 w-48 h-48 bg-primary/30 backdrop-blur-md border border-white/10 rounded-xl shadow-glow-violet"
          animate={{ y: [0, 15, 0], rotate: [0, -2, 0, 2, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        >
          <div className="w-full h-full bg-gradient-to-br from-accent-violet/10 to-accent-neon/10 rounded-xl" />
        </motion.div>
        <motion.div
          className="absolute top-1/2 right-1/4 w-40 h-40 bg-primary/30 backdrop-blur-md border border-white/10 rounded-xl shadow-glow-mixed"
          animate={{ x: [0, 10, 0], y: [0, -10, 0], scale: [1, 1.05, 1] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
        >
          <div className="w-full h-full bg-gradient-to-br from-accent-neon/10 to-accent-blue/10 rounded-xl" />
        </motion.div>
      </div>

      {/* Main Content */}
      <div className="container-custom relative z-10 pt-20 pb-16 px-4">
        <div className="max-w-6xl mx-auto text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-8"
          >
            <Badge variant="accent" size="lg" className="px-6 py-3 gap-2">
              <Sparkles className="w-4 h-4 animate-pulse" aria-hidden="true" />
              CREATIVE DIGITAL AGENCY | KOLHAPUR, INDIA
            </Badge>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            id="hero-heading"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="font-space-grotesk text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold tracking-tight leading-[1.1] mb-8"
          >
            <span className="block text-text-white">Transforming Ideas Into</span>
            <span className="block bg-gradient-to-r from-accent-neon via-accent-blue to-accent-violet bg-clip-text text-transparent">
              Digital Experiences.
            </span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-text-muted text-lg sm:text-xl lg:text-2xl max-w-3xl mx-auto mb-12 leading-relaxed font-light"
          >
            We design stunning websites and creative digital experiences that help businesses grow.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
          >
            <Button size="lg" onClick={scrollToServices} className="w-full sm:w-auto">
              Explore Our Services
              <ArrowRight className="w-5 h-5 ml-2" aria-hidden="true" />
            </Button>
            <Button variant="secondary" size="lg" onClick={scrollToContact} className="w-full sm:w-auto">
              Let's Work Together
            </Button>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.2 }}
            className="flex flex-col items-center gap-3 text-text-muted/50"
            role="button"
            tabIndex={0}
            onClick={scrollToServices}
            onKeyDown={(e) => e.key === 'Enter' && scrollToServices()}
            aria-label="Scroll to services section"
          >
            <span className="font-sora text-xs tracking-widest uppercase">Scroll to explore</span>
            <motion.div
              className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center pt-2"
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <MousePointer2 className="w-4 h-4 text-accent-neon" aria-hidden="true" />
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* 3D Sphere Placeholder - CSS-based */}
      <div className="absolute bottom-20 left-1/2 -translate-x-1/2 z-10 pointer-events-none" aria-hidden="true">
        <motion.div
          className="relative w-48 h-48"
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
        >
          <div className="absolute inset-0 rounded-full border border-accent-neon/20" />
          <div className="absolute inset-4 rounded-full border border-accent-blue/10" />
          <div className="absolute inset-8 rounded-full border border-accent-violet/10" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-gradient-to-br from-accent-neon to-accent-violet blur-xl opacity-50" />
        </motion.div>
      </div>
    </section>
  )
}