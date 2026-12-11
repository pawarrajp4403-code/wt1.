import { useState } from 'react'
import { motion } from 'framer-motion'
import { Code, Heart, Sparkles, ArrowRight, Check } from 'lucide-react'
import { cn } from '@/utils/helpers'
import { services } from '@/data/siteConfig'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'

const serviceIcons = {
  Code,
  Heart,
  Sparkles,
}

export const Services = () => {
  const [activeService, setActiveService] = useState<string | null>(null)

  return (
    <section
      id="services"
      className="relative section-padding bg-primary overflow-hidden"
      aria-labelledby="services-heading"
    >
      {/* Background decorative elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-gradient-to-br from-accent-blue/5 to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-gradient-to-tl from-accent-violet/5 to-transparent rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-gradient-to-r from-accent-neon/3 to-transparent rounded-full blur-3xl" />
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
          <Badge variant="accent" size="lg" className="mb-6 inline-block">
            OUR SERVICES
          </Badge>
          <h2 id="services-heading" className="section-heading text-text-white mb-6">
            What We Create
          </h2>
          <p className="section-subtitle text-left mx-0 max-w-none">
            Creative digital solutions designed to move your business forward.
          </p>
        </motion.div>

        {/* Service Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => {
            const Icon = serviceIcons[service.icon as keyof typeof serviceIcons] || Code

            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.5, delay: 0.1 * index }}
              >
                <Card
                  variant="gradient-border"
                  hover
                  className={cn(
                    'p-8 h-full flex flex-col relative overflow-hidden group',
                    activeService === service.id ? 'ring-2 ring-accent-neon/50' : ''
                  )}
                  onMouseEnter={() => setActiveService(service.id)}
                  onMouseLeave={() => setActiveService(null)}
                >
                  {/* Number Badge */}
                  <div className="flex items-center gap-3 mb-6">
                    <Badge variant="accent" size="md">
                      {service.number}
                    </Badge>
                    <motion.span
                      className="font-sora text-xs tracking-widest text-accent-neon opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      PREMIUM SERVICE
                    </motion.span>
                  </div>

                  {/* Icon */}
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 3 }}
                    className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6"
                    style={{
                      background: `linear-gradient(135deg, ${service.gradient.replace('from-', '').replace('to-', '')})`,
                    }}
                  >
                    <Icon className="w-8 h-8 text-text-white" aria-hidden="true" />
                  </motion.div>

                  {/* Content */}
                  <div className="flex-1 flex flex-col">
                    <h3 className="font-space-grotesk text-2xl font-bold text-text-white mb-3">
                      {service.title}
                    </h3>
                    <p className="text-text-muted leading-relaxed mb-6 flex-1">
                      {service.description}
                    </p>

                    {/* Features List */}
                    <ul className="space-y-3 mb-8" role="list">
                      {service.features.map((feature, featureIndex) => (
                        <motion.li
                          key={feature}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.05 * featureIndex + 0.2 }}
                          className="flex items-start gap-3 text-text-muted/80 hover:text-text-white transition-colors group"
                        >
                          <Check className="w-5 h-5 text-accent-neon flex-shrink-0 mt-0.5" aria-hidden="true" />
                          <span className="font-sora text-sm">{feature}</span>
                        </motion.li>
                      ))}
                    </ul>

                    {/* CTA Button */}
                    <Button
                      variant="secondary"
                      className="w-full justify-center group"
                      onClick={() => {}}
                    >
                      Explore Service
                      <ArrowRight
                        className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Button>
                  </div>

                  {/* Hover Glow Overlay */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-accent-neon/0 via-accent-blue/0 to-accent-violet/0 rounded-2xl group-hover:from-accent-neon/5 group-hover:via-accent-blue/5 group-hover:to-accent-violet/5 transition-all duration-500 pointer-events-none"
                    animate={{
                      opacity: activeService === service.id ? 1 : 0,
                    }}
                  />
                </Card>
              </motion.article>
            )
          })}
        </div>

        {/* All Services CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-16 text-center"
        >
          <Button variant="primary" size="lg" onClick={() => {}}>
            View All Services
            <ArrowRight className="w-5 h-5 ml-2" aria-hidden="true" />
          </Button>
        </motion.div>
      </div>
    </section>
  )
}