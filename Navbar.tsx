import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { cn, scrollToSection } from '@/utils/helpers'
import { siteConfig } from '@/data/siteConfig'
import { Button } from '@/components/ui/Button'

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const handleScroll = (): void => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const observers = siteConfig.navigation.map((nav) => {
      const id = nav.href.replace('#', '')
      const element = document.getElementById(id)
      if (!element) return null

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(id)
            }
          })
        },
        {
          rootMargin: '-100px 0px -60% 0px',
          threshold: 0.1,
        }
      )

      observer.observe(element)
      return observer
    })

    return () => {
      observers.forEach((observer) => observer?.disconnect())
    }
  }, [])

  const handleNavClick = (href: string) => {
    const id = href.replace('#', '')
    scrollToSection(id)
    setIsMenuOpen(false)
  }

  const handleLogoClick = () => {
    scrollToSection('home')
  }

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
        isScrolled
          ? 'bg-primary/80 backdrop-blur-md border-b border-white/10 shadow-glow-mixed'
          : 'bg-transparent'
      )}
      role="banner"
    >
      <nav
        className="container-custom"
        aria-label="Main navigation"
      >
        <div className="flex items-center justify-between h-20 lg:h-24">
          {/* Logo */}
          <motion.div
            onClick={handleLogoClick}
            className="flex items-center gap-3 cursor-pointer z-10"
            whileTap={{ scale: 0.95 }}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && handleLogoClick()}
            aria-label="Web Tech Solutions - Home"
          >
            <div className="relative">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent-blue to-accent-violet flex items-center justify-center">
                <svg
                  className="w-6 h-6 text-text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M10 20l4-16m4 16l4-16M6 16l-4-16m16 16l-4-16M3 12h18M3 18h18m0-12v12a2 2 0 01-2 2H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v12z"
                  />
                </svg>
              </div>
              <motion.div
                className="absolute -bottom-1 -right-1 w-3 h-3 bg-accent-neon rounded-full"
                animate={{ scale: [1, 1.2, 1], opacity: [1, 0.7, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </div>
            <div className="hidden sm:block">
              <span className="font-space-grotesk text-xl font-bold text-text-white tracking-tight">
                WEB TECH
              </span>
              <span className="block font-sora text-xs text-accent-neon tracking-widest mt-[-4px]">
                SOLUTIONS
              </span>
            </div>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {siteConfig.navigation.map((nav) => (
              <motion.button
                key={nav.label}
                onClick={() => handleNavClick(nav.href)}
                className={cn(
                  'relative font-sora text-sm font-medium transition-all duration-300',
                  'hover:text-accent-neon',
                  activeSection === nav.href.replace('#', '')
                    ? 'text-accent-neon'
                    : 'text-text-muted'
                )}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.95 }}
                aria-current={activeSection === nav.href.replace('#', '') ? 'page' : undefined}
              >
                {nav.label}
                <motion.span
                  className="absolute bottom-[-6px] left-0 h-0.5 rounded-full bg-gradient-to-r from-accent-neon to-accent-violet"
                  initial={{ scaleX: 0 }}
                  animate={{
                    scaleX: activeSection === nav.href.replace('#', '') ? 1 : 0,
                  }}
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                />
              </motion.button>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="hidden lg:flex items-center gap-3">
            <Button variant="ghost" size="sm" onClick={() => handleNavClick('#services')}>
              Explore Services
            </Button>
            <Button size="sm" onClick={() => handleNavClick('#contact')}>
              Let's Talk
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 text-text-white z-10"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              id="mobile-menu"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden overflow-hidden border-t border-white/10 bg-primary/95 backdrop-blur-md"
            >
              <div className="py-6 space-y-4">
                {siteConfig.navigation.map((nav) => (
                  <motion.button
                    key={nav.label}
                    onClick={() => handleNavClick(nav.href)}
                    className={cn(
                      'w-full text-left px-4 py-3 font-sora text-base transition-colors',
                      'rounded-lg',
                      activeSection === nav.href.replace('#', '')
                        ? 'bg-accent-neon/10 text-accent-neon'
                        : 'text-text-muted hover:text-text-white hover:bg-white/5'
                    )}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * siteConfig.navigation.indexOf(nav) }}
                  >
                    {nav.label}
                  </motion.button>
                ))}
                <div className="pt-4 border-t border-white/10 flex flex-col gap-3">
                  <Button
                    variant="secondary"
                    className="w-full"
                    onClick={() => handleNavClick('#services')}
                  >
                    Explore Services
                  </Button>
                  <Button className="w-full" onClick={() => handleNavClick('#contact')}>
                    Let's Talk
                  </Button>
                  <Button
                    variant="whatsapp"
                    className="w-full justify-center"
                    onClick={() => window.open(siteConfig.contact.whatsapp, '_blank')}
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.472.099-.174.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.263.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378 9.86 9.86 0 01-2.167-4.766 9.87 9.87 0 014.348-4.415 9.87 9.87 0 015.052 1.224 9.87 9.87 0 012.42 4.998 9.86 9.86 0 01-4.613 4.337z" />
                    </svg>
                    WhatsApp Enquiry
                  </Button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  )
}