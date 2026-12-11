import { motion } from 'framer-motion'
import { MessageSquare, Linkedin, Github, Instagram, Palette, Globe, Share2 } from 'lucide-react'
import { founders } from '@/data/siteConfig'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'

const socialIcons = {
  linkedin: Linkedin,
  github: Github,
  instagram: Instagram,
  behance: Palette,
  dribbble: Globe,
  twitter: Share2,
}

export const Team = () => {
  return (
    <section
      id="team"
      className="relative section-padding bg-primary overflow-hidden"
      aria-labelledby="team-heading"
    >
      {/* Background decorative elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-gradient-to-bl from-accent-blue/5 to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-gradient-to-tr from-accent-violet/5 to-transparent rounded-full blur-3xl" />
      </div>

      <div className="container-custom relative">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16 lg:mb-20"
        >
          <span className="font-sora text-xs tracking-widest text-accent-neon uppercase mb-6 inline-block">
            MEET THE TEAM
          </span>
          <h2 id="team-heading" className="section-heading text-text-white mb-6">
            Meet The Minds Behind The Vision.
          </h2>
          <p className="section-subtitle text-left mx-0 max-w-none">
            Three passionate minds building meaningful digital experiences.
          </p>
        </motion.div>

        {/* Founder Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {founders.map((founder, index) => (
            <motion.article
              key={founder.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.5, delay: 0.1 * index }}
            >
              <Card variant="glass" hover className="p-0 overflow-hidden relative group">
                {/* Gradient border animation */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-accent-neon/0 to-accent-violet/0 group-hover:from-accent-neon/20 group-hover:to-accent-violet/20 transition-all duration-500"
                />

                {/* Profile Image Area */}
                <div className="relative h-64 bg-gradient-to-br from-accent-blue/20 to-accent-violet/20">
                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
                    <div className="relative w-32 h-32">
                      {/* Gradient ring */}
                      <motion.div
                        className="absolute inset-0 rounded-full bg-gradient-to-r from-accent-neon to-accent-violet"
                        animate={{ rotate: [0, 360] }}
                        transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
                      />
                      <motion.div
                        className="absolute inset-[2px] rounded-full bg-primary"
                      />
                      {/* Profile Image */}
                      <div className="absolute inset-[2px] rounded-full overflow-hidden flex items-center justify-center">
                        <img
                          src={founder.image}
                          alt={`${founder.name} - ${founder.position}`}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            e.currentTarget.style.display = 'none'
                            e.currentTarget.nextElementSibling?.classList.remove('hidden')
                          }}
                        />
                        {/* Fallback Initials */}
                        <div className="hidden w-full h-full bg-gradient-to-br from-accent-blue to-accent-violet flex items-center justify-center">
                          <span className="font-sora font-bold text-text-white text-3xl lg:text-4xl">
                            {founder.initials}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Floating decorative elements */}
                  <motion.div
                    className="absolute top-4 right-4 w-12 h-12 rounded-xl bg-accent-neon/10 border border-accent-neon/20"
                    animate={{ rotate: [0, 180, 360], scale: [1, 1.1, 1] }}
                    transition={{ duration: 6, repeat: Infinity }}
                  />
                  <motion.div
                    className="absolute bottom-4 left-4 w-8 h-8 rounded-lg bg-accent-blue/10 border border-accent-blue/20"
                    animate={{ x: [0, 10, 0], y: [0, -10, 0] }}
                    transition={{ duration: 4, repeat: Infinity, delay: 1 }}
                  />
                </div>

                {/* Content */}
                <div className="p-6 pb-8 relative z-10">
                  {/* Name & Position */}
                  <div className="text-center mb-6">
                    <h3 className="font-space-grotesk text-2xl font-bold text-text-white mb-1">
                      {founder.name}
                    </h3>
                    <p className="font-sora text-sm text-accent-neon font-medium">
                      {founder.position}
                    </p>
                  </div>

                  {/* Social Links */}
                  <div className="flex items-center justify-center gap-3 mb-6">
                    {Object.entries(founder.social).map(([platform, url]) => {
                      const Icon = socialIcons[platform as keyof typeof socialIcons]
                      if (!Icon) return null

                      return (
                        <motion.a
                          key={platform}
                          href={url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-10 h-10 rounded-xl bg-primary/50 backdrop-blur-sm border border-white/10 flex items-center justify-center text-text-muted hover:text-accent-neon hover:border-accent-neon/30 transition-all group"
                          whileHover={{ scale: 1.15, y: -2 }}
                          whileTap={{ scale: 0.9 }}
                          aria-label={`${founder.name} on ${platform}`}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.05 * index + 0.3 }}
                        >
                          <Icon className="w-5 h-5" aria-hidden="true" />
                        </motion.a>
                      )
                    })}
                  </div>

                  {/* WhatsApp Button */}
                  <Button
                    variant="whatsapp"
                    className="w-full justify-center"
                    onClick={() => window.open(founder.whatsapp, '_blank')}
                  >
                    <MessageSquare className="w-5 h-5" aria-hidden="true" />
                    WhatsApp Contact
                  </Button>
                </div>
              </Card>
            </motion.article>
          ))}
        </div>

        {/* Note about photos */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-12 text-center text-text-muted/50 text-sm"
        >
          Founder photographs are placeholders. Replace images in /public/images/founders/ with actual photos.
        </motion.p>
      </div>
    </section>
  )
}