import { motion } from 'framer-motion'
import { Palette, Smartphone, Tag, Users, GraduationCap, Sparkles } from 'lucide-react'
import { features } from '@/data/siteConfig'
import { Card } from '@/components/ui/Card'

const featureIcons = {
  Palette,
  Smartphone,
  Tag,
  Users,
  GraduationCap,
  Sparkles,
}

export const Features = () => {
  return (
    <section
      id="features"
      className="relative section-padding bg-primary overflow-hidden"
      aria-labelledby="features-heading"
    >
      {/* Background decorative elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-gradient-to-br from-accent-blue/5 to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-gradient-to-tl from-accent-violet/5 to-transparent rounded-full blur-3xl" />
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
            WHY CHOOSE US
          </span>
          <h2 id="features-heading" className="section-heading text-text-white mb-6">
            Why Businesses Choose Us.
          </h2>
          <p className="section-subtitle text-left mx-0 max-w-none">
            Six reasons that make us the preferred digital partner for forward-thinking businesses.
          </p>
        </motion.div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feature, index) => {
            const Icon = featureIcons[feature.icon as keyof typeof featureIcons] || Sparkles

            return (
              <motion.article
                key={feature.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.5, delay: 0.1 * index }}
              >
                <Card variant="glass" hover className="p-8 h-full group relative overflow-hidden">
                  {/* Number */}
                  <div className="absolute top-6 right-6 font-space-grotesk text-4xl font-bold text-accent-neon/10">
                    0{feature.id}
                  </div>

                  {/* Icon */}
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className="w-14 h-14 rounded-2xl bg-gradient-to-br from-accent-blue/20 to-accent-violet/20 flex items-center justify-center mb-6 group-hover:border-accent-neon/30 transition-all"
                  >
                    <Icon className="w-7 h-7 text-accent-neon" aria-hidden="true" />
                  </motion.div>

                  {/* Content */}
                  <h3 className="font-space-grotesk text-xl font-bold text-text-white mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-text-muted leading-relaxed">
                    {feature.description}
                  </p>

                  {/* Hover glow */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-accent-neon/0 via-accent-blue/0 to-accent-violet/0 rounded-2xl group-hover:from-accent-neon/5 group-hover:via-accent-blue/5 group-hover:to-accent-violet/5 transition-all duration-500 pointer-events-none"
                  />
                </Card>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}