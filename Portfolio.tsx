import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ExternalLink, Image, Heart, Building, Sparkles } from 'lucide-react'
import { cn } from '@/utils/helpers'
import { portfolioCategories, portfolioProjects } from '@/data/siteConfig'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'

const categoryIcons = {
  'Business Websites': Building,
  'Hotel Websites': Building,
  'Wedding Invitations': Heart,
  'Creative Digital Projects': Sparkles,
}

export const Portfolio = () => {
  const [activeCategory, setActiveCategory] = useState('All')

  const filteredProjects = activeCategory === 'All'
    ? portfolioProjects
    : portfolioProjects.filter((project) => project.category === activeCategory)

  return (
    <section
      id="portfolio"
      className="relative section-padding bg-primary overflow-hidden"
      aria-labelledby="portfolio-heading"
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
          className="text-center max-w-3xl mx-auto mb-12 lg:mb-16"
        >
          <Badge variant="outline" size="lg" className="mb-6 inline-block">
            PORTFOLIO
          </Badge>
          <h2 id="portfolio-heading" className="section-heading text-text-white mb-6">
            Selected Creative Works.
          </h2>
          <p className="section-subtitle text-left mx-0 max-w-none">
            Explore the digital experiences we create.
          </p>
        </motion.div>

        {/* Category Filters */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex flex-wrap items-center justify-center gap-3 mb-12 lg:mb-16"
          role="tablist"
          aria-label="Project categories"
        >
          {portfolioCategories.map((category, index) => (
            <motion.button
              key={category}
              role="tab"
              aria-selected={activeCategory === category}
              aria-controls="portfolio-panel"
              onClick={() => setActiveCategory(category)}
              className={cn(
                'px-5 py-2.5 rounded-full font-sora text-sm transition-all duration-300',
                activeCategory === category
                  ? 'bg-gradient-to-r from-accent-blue to-accent-violet text-text-white shadow-glow-mixed'
                  : 'bg-primary/50 backdrop-blur-sm border border-white/10 text-text-muted hover:text-text-white hover:border-accent-neon/30'
              )}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 * index }}
            >
              {category}
            </motion.button>
          ))}
        </motion.div>

        {/* Portfolio Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            id="portfolio-panel"
            role="tabpanel"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
          >
            {filteredProjects.map((project, index) => {
              const CategoryIcon = categoryIcons[project.category as keyof typeof categoryIcons] || Image

              return (
                <motion.article
                  key={project.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.05 * index }}
                  className="group"
                >
                  <Card variant="glass" hover className="p-0 overflow-hidden relative h-full group">
                    {/* Project Image */}
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <img
                        src={project.image}
                        alt={`${project.title} - ${project.category}`}
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                      />
                      {/* Demo Badge */}
                      <div className="absolute top-4 left-4">
                        <Badge variant="warning" size="sm">
                          DEMO PROJECT
                        </Badge>
                      </div>
                      {/* Category Badge */}
                      <div className="absolute top-4 right-4">
                        <Badge variant="accent" size="sm">
                          {project.category}
                        </Badge>
                      </div>
                      {/* Overlay */}
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/50 to-transparent flex items-end p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      >
                        <div className="w-full">
                          <h3 className="font-space-grotesk text-xl font-bold text-text-white mb-2">
                            {project.title}
                          </h3>
                          <p className="text-text-muted text-sm mb-4 line-clamp-2">
                            {project.description}
                          </p>
                          <Button
                            variant="secondary"
                            size="sm"
                            className="w-full sm:w-auto justify-center"
                            onClick={() => {}}
                          >
                            View Project
                            <ExternalLink className="w-4 h-4 ml-2" aria-hidden="true" />
                          </Button>
                        </div>
                      </motion.div>
                    </div>

                    {/* Content */}
                    <div className="p-6">
                      <h3 className="font-space-grotesk text-lg font-bold text-text-white mb-1">
                        {project.title}
                      </h3>
                      <p className="text-text-muted text-sm mb-4 line-clamp-2">
                        {project.description}
                      </p>
                      <div className="flex items-center justify-between">
                        <Badge variant="outline" size="sm">
                          {project.category}
                        </Badge>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => {}}
                          className="group"
                        >
                          View Project
                          <ExternalLink
                            className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1"
                            aria-hidden="true"
                          />
                        </Button>
                      </div>
                    </div>
                  </Card>
                </motion.article>
              )
            })}
          </motion.div>
        </AnimatePresence>

        {/* View All Projects CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-12 text-center"
        >
          <Button variant="primary" size="lg" onClick={() => {}}>
            View All Projects
            <ExternalLink className="w-5 h-5 ml-2" aria-hidden="true" />
          </Button>
        </motion.div>

        {/* Demo Disclaimer */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-8 text-center text-text-muted/50 text-sm"
        >
          All projects shown are demo projects for portfolio demonstration purposes.
        </motion.p>
      </div>
    </section>
  )
}