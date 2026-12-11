import { motion } from 'framer-motion'
import { CheckCircle, ArrowRight } from 'lucide-react'
import { cn } from '@/utils/helpers'
import { processSteps } from '@/data/siteConfig'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'

export const Process = () => {
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768

  return (
    <section
      id="process"
      className="relative section-padding bg-primary overflow-hidden"
      aria-labelledby="process-heading"
    >
      {/* Background decorative elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-gradient-to-br from-accent-blue/5 to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-gradient-to-tr from-accent-violet/5 to-transparent rounded-full blur-3xl" />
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
            OUR PROCESS
          </Badge>
          <h2 id="process-heading" className="section-heading text-text-white mb-6">
            From Idea To Reality.
          </h2>
          <p className="section-subtitle text-left mx-0 max-w-none">
            A streamlined process that ensures your vision becomes a stunning digital reality.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative max-w-4xl mx-auto">
          {/* Connecting Line */}
          <motion.div
            className={cn(
              'absolute left-1/2 top-0 bottom-0 w-0.5',
              isMobile ? 'left-8 -translate-x-0' : '-translate-x-1/2'
            )}
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          >
            <div className="absolute inset-0 bg-gradient-to-b from-accent-blue via-accent-violet to-accent-neon" />
            <motion.div
              className="absolute inset-0 bg-gradient-to-b from-accent-neon to-accent-blue"
              animate={{ scaleY: [0, 1, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              style={{ transformOrigin: 'top' }}
            />
          </motion.div>

          {/* Steps */}
          <div className={cn('relative', isMobile ? 'pl-20' : '')}>
            {processSteps.map((step, index) => (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, x: isMobile ? 30 : (index % 2 === 0 ? -60 : 60) }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.5, delay: 0.1 * index + 0.3 }}
                className={cn(
                  'relative mb-12 lg:mb-16',
                  !isMobile && index % 2 === 0 ? 'pr-28 text-right' : '',
                  !isMobile && index % 2 === 1 ? 'pl-28' : '',
                  isMobile ? '' : 'w-1/2'
                )}
              >
                {/* Step Number & Circle */}
                <div
                  className={cn(
                    'absolute flex items-center justify-center z-10',
                    isMobile ? 'left-8 -translate-x-1/2' : index % 2 === 0 ? 'right-[-14%] -translate-x-1/2' : 'left-[-14%] -translate-x-1/2'
                  )}
                >
                  <motion.div
                    className="relative w-16 h-16 rounded-full flex items-center justify-center"
                    whileInView={{ scale: [0, 1.1, 1] }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 * index + 0.4, type: 'spring', stiffness: 300 }}
                  >
                    {/* Pulse ring */}
                    <motion.div
                      className="absolute inset-0 rounded-full border-2 border-accent-neon"
                      animate={{ scale: [1, 1.5], opacity: [1, 0] }}
                      transition={{ duration: 2, repeat: Infinity, delay: index * 0.3 }}
                    />
                    {/* Main circle */}
                    <div className="relative w-14 h-14 rounded-full bg-gradient-to-br from-accent-blue to-accent-violet flex items-center justify-center shadow-glow-mixed">
                      <span className="font-space-grotesk text-xl font-bold text-text-white">
                        {step.number}
                      </div>
                    </div>
                  </motion.div>
                </div>

                {/* Step Card */}
                <Card variant="glass" hover className="p-8 relative">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent-blue/20 to-accent-violet/20 flex items-center justify-center flex-shrink-0">
                      <CheckCircle className="w-6 h-6 text-accent-neon" aria-hidden="true" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-space-grotesk text-xl font-bold text-text-white mb-2">
                        {step.title}
                      </h3>
                      <p className="text-text-muted leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                    {!isMobile && (
                      <motion.div
                        className="w-8 h-8 rounded-full bg-gradient-to-r from-accent-neon to-accent-violet flex items-center justify-center flex-shrink-0"
                        whileHover={{ scale: 1.1, rotate: 180 }}
                      >
                        <ArrowRight className="w-5 h-5 text-text-white" aria-hidden="true" />
                      </motion.div>
                    )}
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Mobile step indicators */}
        {isMobile && (
          <div className="mt-8 flex items-center justify-center gap-2" role="tablist" aria-label="Process steps">
            {processSteps.map((step, index) => (
              <button
                key={step.id}
                role="tab"
                aria-selected={false}
                className="w-2 h-2 rounded-full bg-white/10 hover:bg-accent-neon/50 transition-colors"
                aria-label={`Step ${step.number}: ${step.title}`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}