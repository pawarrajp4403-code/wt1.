import { motion } from 'framer-motion'
import { Target, Zap, Cpu, Check } from 'lucide-react'
import { highlights } from '@/data/siteConfig'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'

const highlightIcons = {
  Target,
  Zap,
  Cpu,
}

export const About = () => {
  return (
    <section
      id="about"
      className="relative section-padding bg-primary overflow-hidden"
      aria-labelledby="about-heading"
    >
      {/* Background decorative elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-gradient-to-br from-accent-blue/5 to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-gradient-to-tl from-accent-violet/5 to-transparent rounded-full blur-3xl" />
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
          <Badge variant="outline" size="lg" className="mb-6 inline-block">
            ABOUT US
          </Badge>
          <h2 id="about-heading" className="section-heading text-text-white mb-6">
            Three Minds. One Digital Vision.
          </h2>
          <p className="section-subtitle text-left mx-0 max-w-none">
            Web Tech Solutions is a young and ambitious creative digital agency founded by three engineering students.
          </p>
        </motion.div>

        {/* Description */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="max-w-4xl mx-auto mb-16 lg:mb-20"
        >
          <div className="prose prose-invert max-w-none text-text-muted leading-relaxed space-y-6 text-lg">
            <p>
              Based in Kagal, Kolhapur, Maharashtra, we combine technology, creativity and innovation to help businesses establish a powerful digital presence.
            </p>
            <p>
              Our mission is simple: transform ideas into meaningful digital experiences through modern websites, creative digital invitations and customized digital solutions.
            </p>
            <p className="font-sora font-medium text-text-white">
              We believe every business deserves a professional digital identity.
            </p>
          </div>
        </motion.div>

        {/* Highlights Cards */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8"
        >
          {highlights.map((highlight, index) => {
            const Icon = highlightIcons[highlight.title as keyof typeof highlightIcons] || Target

            return (
              <motion.article
                key={highlight.id}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 * index + 0.3 }}
                className="group"
              >
                <Card variant="glass" hover className="p-8 h-full relative overflow-hidden">
                  {/* Number Badge */}
                  <div className="absolute top-6 right-6">
                    <span className="font-space-grotesk text-4xl font-bold text-accent-neon/10">
                      {highlight.number}
                    </span>
                  </div>

                  {/* Icon */}
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className="w-16 h-16 rounded-2xl bg-gradient-to-br from-accent-blue/20 to-accent-violet/20 flex items-center justify-center mb-6 group-hover:border-accent-neon/30 transition-all"
                  >
                    <Icon className="w-8 h-8 text-accent-neon" aria-hidden="true" />
                  </motion.div>

                  {/* Content */}
                  <h3 className="font-space-grotesk text-2xl font-bold text-text-white mb-3">
                    {highlight.title}
                  </h3>
                  <p className="text-text-muted leading-relaxed">
                    {highlight.description}
                  </p>

                  {/* Glow effect on hover */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-accent-neon/0 via-accent-blue/0 to-accent-violet/0 rounded-2xl group-hover:from-accent-neon/5 group-hover:via-accent-blue/5 group-hover:to-accent-violet/5 transition-all duration-500"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                  />
                </Card>
              </motion.article>
            )
          })}
        </motion.div>

        {/* Stats Section - Placeholder for real stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 lg:mt-24 grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {[
            { label: 'Projects Delivered', value: '50+', icon: Check },
            { label: 'Happy Clients', value: '30+', icon: Target },
            { label: 'Digital Solutions', value: '100+', icon: Zap },
            { label: 'Team Members', value: '3', icon: Cpu },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 * index + 0.5 }}
              className="text-center p-6 rounded-2xl bg-primary/30 backdrop-blur-sm border border-white/5 hover:border-accent-neon/20 transition-all"
            >
              <stat.icon className="w-6 h-6 text-accent-neon mx-auto mb-3" aria-hidden="true" />
              <div className="font-space-grotesk text-3xl sm:text-4xl font-bold text-text-white mb-1">
                {stat.value}
              </div>
              <div className="font-sora text-sm text-text-muted">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}