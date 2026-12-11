import { motion } from 'framer-motion'
import { Instagram, MessageSquare, Mail, MapPin, Phone, ArrowUpRight } from 'lucide-react'
import { scrollToSection } from '@/utils/helpers'
import { siteConfig, founders } from '@/data/siteConfig'
import { Button } from '@/components/ui/Button'

export const Footer = () => {
  const currentYear = new Date().getFullYear()

  const footerLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Portfolio', href: '#portfolio' },
    { label: 'Contact', href: '#contact' },
  ]

  const socialLinks = [
    {
      name: 'Instagram',
      href: siteConfig.social.instagram,
      icon: Instagram,
      ariaLabel: 'Follow us on Instagram',
    },
    {
      name: 'WhatsApp',
      href: siteConfig.social.whatsapp,
      icon: MessageSquare,
      ariaLabel: 'Contact us on WhatsApp',
    },
    {
      name: 'Email',
      href: siteConfig.social.email,
      icon: Mail,
      ariaLabel: 'Send us an email',
    },
  ]

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="relative bg-primary-light border-t border-white/10" role="contentinfo">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-accent-blue/10 to-accent-violet/10 rounded-full blur-3xl" />
        <div className="absolute top-0 right-1/4 w-[300px] h-[300px] bg-accent-neon/5 rounded-full blur-3xl" />
      </div>

      <div className="container-custom relative py-16 lg:py-24">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16">
          {/* Brand Section */}
          <motion.div
            className="lg:col-span-1"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent-blue to-accent-violet flex items-center justify-center">
                <svg className="w-7 h-7 text-text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 16l4-16M6 16l-4-16m16 16l-4-16M3 12h18M3 18h18m0-12v12a2 2 0 01-2 2H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v12z" />
                </svg>
              </div>
              <div>
                <span className="font-space-grotesk text-xl font-bold text-text-white tracking-tight">WEB TECH</span>
                <span className="block font-sora text-xs text-accent-neon tracking-widest mt-[-4px]">SOLUTIONS</span>
              </div>
            </div>

            <p className="text-text-muted text-base leading-relaxed mb-6 max-w-xs">
              {siteConfig.description}
            </p>

            <div className="flex items-center gap-4 text-text-muted text-sm">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-accent-neon" aria-hidden="true" />
                <span>{siteConfig.location.full}</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="mt-8 flex items-center gap-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-11 h-11 rounded-xl bg-primary/50 backdrop-blur-sm border border-white/10 flex items-center justify-center text-text-muted hover:text-accent-neon hover:border-accent-neon/30 hover:shadow-glow-blue transition-all duration-300"
                  whileHover={{ scale: 1.1, rotate: 3 }}
                  whileTap={{ scale: 0.9 }}
                  aria-label={social.ariaLabel}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * index + 0.3 }}
                >
                  <social.icon className="w-5 h-5" aria-hidden="true" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h3 className="font-space-grotesk text-lg font-bold text-text-white mb-6">Quick Links</h3>
            <nav aria-label="Footer navigation">
              <ul className="space-y-3" role="list">
                {footerLinks.map((link, index) => (
                  <motion.li
                    key={link.label}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * index + 0.2 }}
                  >
                    <button
                      onClick={() => scrollToSection(link.href.replace('#', ''))}
                      className="font-sora text-text-muted hover:text-accent-neon transition-colors flex items-center gap-2 group"
                    >
                      {link.label}
                      <ArrowUpRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" aria-hidden="true" />
                    </button>
                  </motion.li>
                ))}
              </ul>
            </nav>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="font-space-grotesk text-lg font-bold text-text-white mb-6">Contact Us</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-accent-blue/20 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5 text-accent-neon" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-sora text-sm text-text-muted">Call Founder</p>
                  <a href={`tel:${siteConfig.contact.phone}`} className="text-text-white hover:text-accent-neon transition-colors font-medium">
                    {siteConfig.contact.phone}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-accent-violet/20 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5 text-accent-neon" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-sora text-sm text-text-muted">Email Us</p>
                  <a href={siteConfig.social.email} className="text-text-white hover:text-accent-neon transition-colors font-medium">
                    {siteConfig.contact.email}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center flex-shrink-0">
                  <MessageSquare className="w-5 h-5 text-green-400" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-sora text-sm text-text-muted">WhatsApp</p>
                  <a href={siteConfig.contact.whatsapp} target="_blank" rel="noopener noreferrer" className="text-text-white hover:text-green-400 transition-colors font-medium">
                    Chat with us
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Founders */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h3 className="font-space-grotesk text-lg font-bold text-text-white mb-6">Our Founders</h3>
            <div className="space-y-4">
              {founders.map((founder, index) => (
                <motion.div
                  key={founder.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * index + 0.3 }}
                  className="flex items-center gap-3 p-3 rounded-xl bg-primary/30 backdrop-blur-sm border border-white/5 hover:border-accent-neon/20 transition-all"
                >
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-accent-blue to-accent-violet flex items-center justify-center flex-shrink-0">
                    <span className="font-sora font-bold text-text-white text-sm">{founder.initials}</span>
                  </div>
                  <div className="min-w-0">
                    <p className="font-sora font-medium text-text-white truncate">{founder.name}</p>
                    <p className="text-text-muted text-xs truncate">{founder.position}</p>
                  </div>
                  <a
                    href={founder.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-8 h-8 rounded-lg bg-green-500/20 flex items-center justify-center text-green-400 hover:bg-green-500/30 transition-colors flex-shrink-0"
                    aria-label={`Contact ${founder.name} on WhatsApp`}
                  >
                    <MessageSquare className="w-4 h-4" aria-hidden="true" />
                  </a>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Divider */}
        <motion.div
          className="my-12 border-t border-white/10"
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        />

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <motion.p
            className="text-text-muted text-sm"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            © {currentYear} {siteConfig.name}. All Rights Reserved.
          </motion.p>

          <motion.div
            className="flex items-center gap-6 text-text-muted text-sm"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
          >
            <span>Built with passion in Kagal, Kolhapur</span>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleScrollToTop}
              aria-label="Scroll to top"
            >
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              Top
            </Button>
          </motion.div>
        </div>
      </div>
    </footer>
  )
}