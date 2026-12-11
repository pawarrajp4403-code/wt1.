import { useState, FormEvent } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MapPin, Phone, Mail, MessageSquare, Send, CheckCircle, AlertCircle, Loader2, Map } from 'lucide-react'
import { validateEmail, validatePhone, validateRequired, generateWhatsAppLink } from '@/utils/helpers'
import { siteConfig, founders } from '@/data/siteConfig'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Input, Textarea, Select } from '@/components/ui/Input'
import { Badge } from '@/components/ui/Badge'

interface FormData {
  name: string
  email: string
  phone: string
  service: string
  message: string
}

interface FormErrors {
  name?: string
  email?: string
  phone?: string
  service?: string
  message?: string
}

const serviceOptions = [
  { value: 'web-development', label: 'Website Design & Development' },
  { value: 'wedding-invitations', label: 'Digital Wedding Invitations' },
  { value: 'creative-solutions', label: 'Creative Digital Solutions' },
  { value: 'other', label: 'Other / Custom Project' },
]

export const Contact = () => {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  })
  const [errors, setErrors] = useState<FormErrors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')
  const [submitMessage, setSubmitMessage] = useState('')

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {}

    if (!validateRequired(formData.name)) {
      newErrors.name = 'Full name is required'
    }

    if (!validateRequired(formData.email)) {
      newErrors.email = 'Email address is required'
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email address'
    }

    if (!validateRequired(formData.phone)) {
      newErrors.phone = 'Phone number is required'
    } else if (!validatePhone(formData.phone)) {
      newErrors.phone = 'Please enter a valid phone number'
    }

    if (!validateRequired(formData.service)) {
      newErrors.service = 'Please select a service'
    }

    if (!validateRequired(formData.message)) {
      newErrors.message = 'Project description is required'
    } else if (formData.message.trim().length < 20) {
      newErrors.message = 'Please provide more details (minimum 20 characters)'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (!validateForm()) return

    setIsSubmitting(true)
    setSubmitStatus('idle')

    try {
      // Here you would integrate with EmailJS or your backend
      // For now, we'll simulate a successful submission
      await new Promise((resolve) => setTimeout(resolve, 1500))

      // Create WhatsApp message with form data
      const whatsappMessage = `New Enquiry from Web Tech Solutions Website:%0A%0AName: ${formData.name}%0AEmail: ${formData.email}%0APhone: ${formData.phone}%0AService: ${serviceOptions.find(s => s.value === formData.service)?.label || formData.service}%0AMessage: ${formData.message}`

      // Open WhatsApp with the message
      const whatsappUrl = generateWhatsAppLink(founders[0].phone, whatsappMessage)
      window.open(whatsappUrl, '_blank')

      setSubmitStatus('success')
      setSubmitMessage('Thank you! Your enquiry has been sent. We\'ll redirect you to WhatsApp to complete the conversation.')
      setFormData({ name: '', email: '', phone: '', service: '', message: '' })
    } catch {
      setSubmitStatus('error')
      setSubmitMessage('Something went wrong. Please try again or contact us directly via WhatsApp.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }))
    }
  }

  return (
    <section
      id="contact"
      className="relative section-padding bg-primary overflow-hidden"
      aria-labelledby="contact-heading"
    >
      {/* Background decorative elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-gradient-to-bl from-accent-blue/5 to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-gradient-to-tr from-accent-violet/5 to-transparent rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-gradient-to-r from-accent-neon/3 to-transparent rounded-full blur-3xl" />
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
            GET IN TOUCH
          </Badge>
          <h2 id="contact-heading" className="section-heading text-text-white mb-6">
            Have an Idea? Let&apos;s Build It Together.
          </h2>
          <p className="section-subtitle text-left mx-0 max-w-none">
            Let&apos;s discuss your next digital project and create something extraordinary.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Contact Info & Form */}
          <div className="space-y-8">
            {/* Contact Methods */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.5 }}
              className="grid grid-cols-1 md:grid-cols-3 gap-6"
            >
              {[
                { icon: MapPin, label: 'Location', value: siteConfig.location.full, href: null },
                { icon: Phone, label: 'Call Us', value: siteConfig.contact.phone, href: `tel:${siteConfig.contact.phone}` },
                { icon: Mail, label: 'Email Us', value: siteConfig.contact.email, href: siteConfig.social.email },
              ].map((contact, index) => (
                <Card key={contact.label} variant="glass" hover className="p-6 text-center">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-accent-blue/20 to-accent-violet/20 flex items-center justify-center mx-auto mb-4">
                    <contact.icon className="w-7 h-7 text-accent-neon" aria-hidden="true" />
                  </div>
                  <h3 className="font-sora font-medium text-text-white mb-2">{contact.label}</h3>
                  {contact.href ? (
                    <a href={contact.href} className="text-text-muted hover:text-accent-neon transition-colors text-sm">
                      {contact.value}
                    </a>
                  ) : (
                    <p className="text-text-muted text-sm">{contact.value}</p>
                  )}
                </Card>
              ))}
            </motion.div>

            {/* WhatsApp Quick Contact */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="space-y-4"
            >
              <h3 className="font-space-grotesk text-xl font-bold text-text-white">
                Quick WhatsApp Enquiry
              </h3>
              <p className="text-text-muted">
                Connect directly with our founders for instant responses.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {founders.map((founder) => (
                  <a
                    key={founder.id}
                    href={founder.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group p-4 rounded-xl bg-primary/30 backdrop-blur-sm border border-white/10 hover:border-green-500/30 hover:shadow-[0_0_30px_rgba(34,197,94,0.2)] transition-all"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center flex-shrink-0">
                        <MessageSquare className="w-5 h-5 text-green-400" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <p className="font-sora font-medium text-text-white truncate">{founder.name}</p>
                        <p className="text-text-muted text-xs truncate">{founder.position}</p>
                      </div>
                    </div>
                    <span className="absolute bottom-4 right-4 text-green-400 font-sora text-xs opacity-0 group-hover:opacity-100 transition-opacity">
                      Chat Now →
                    </span>
                  </a>
                ))}
              </div>
            </motion.div>

            {/* Founder Contact Cards */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <h3 className="font-space-grotesk text-xl font-bold text-text-white mb-6">
                Direct Founder Contact
              </h3>
              <div className="space-y-4">
                {founders.map((founder) => (
                  <Card key={founder.id} variant="glass" className="p-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-accent-blue to-accent-violet flex items-center justify-center flex-shrink-0">
                        <span className="font-sora font-bold text-text-white text-sm">{founder.initials}</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-sora font-medium text-text-white truncate">{founder.name}</p>
                        <p className="text-text-muted text-sm truncate">{founder.position}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <a href={`tel:+91${founder.phone}`} className="w-10 h-10 rounded-lg bg-primary/50 border border-white/10 flex items-center justify-center text-text-muted hover:text-accent-neon hover:border-accent-neon/30 transition-all" aria-label={`Call ${founder.name}`}>
                          <Phone className="w-5 h-5" aria-hidden="true" />
                        </a>
                        <a href={founder.whatsapp} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center text-green-400 hover:bg-green-500/30 transition-all" aria-label={`WhatsApp ${founder.name}`}>
                          <MessageSquare className="w-5 h-5" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Card variant="glass" className="p-8">
              <h3 className="font-space-grotesk text-2xl font-bold text-text-white mb-6">
                Send Us a Message
              </h3>

              {/* Status Messages */}
              <AnimatePresence mode="wait">
                {submitStatus === 'success' && (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="mb-6 p-4 rounded-xl bg-green-500/20 border border-green-500/30 flex items-start gap-3"
                    role="alert"
                  >
                    <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="font-sora font-medium text-green-300">Message Sent Successfully!</p>
                      <p className="text-text-muted text-sm mt-1">{submitMessage}</p>
                    </div>
                  </motion.div>
                )}
                {submitStatus === 'error' && (
                  <motion.div
                    key="error"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="mb-6 p-4 rounded-xl bg-red-500/20 border border-red-500/30 flex items-start gap-3"
                    role="alert"
                  >
                    <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="font-sora font-medium text-red-300">Submission Failed</p>
                      <p className="text-text-muted text-sm mt-1">{submitMessage}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Input
                    label="Full Name"
                    name="name"
                    type="text"
                    placeholder="Your full name"
                    value={formData.name}
                    onChange={handleChange}
                    error={errors.name}
                    required
                    autoComplete="name"
                  />
                  <Input
                    label="Email Address"
                    name="email"
                    type="email"
                    placeholder="your@email.com"
                    value={formData.email}
                    onChange={handleChange}
                    error={errors.email}
                    required
                    autoComplete="email"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Input
                    label="Phone Number"
                    name="phone"
                    type="tel"
                    placeholder="+91 XXXXX XXXXX"
                    value={formData.phone}
                    onChange={handleChange}
                    error={errors.phone}
                    required
                    autoComplete="tel"
                  />
                  <Select
                    label="Service Required"
                    name="service"
                    options={serviceOptions}
                    placeholder="Select a service"
                    value={formData.service}
                    onChange={handleChange}
                    error={errors.service}
                    required
                  />
                </div>

                <Textarea
                  label="Project Description"
                  name="message"
                  placeholder="Tell us about your project, goals, timeline, and any specific requirements..."
                  value={formData.message}
                  onChange={handleChange}
                  error={errors.message}
                  required
                  rows={5}
                />

                <Button
                  type="submit"
                  size="lg"
                  className="w-full"
                  isLoading={isSubmitting}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin mr-2" aria-hidden="true" />
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Enquiry
                      <Send className="w-5 h-5 ml-2" aria-hidden="true" />
                    </>
                  )}
                </Button>

                <p className="text-center text-text-muted/50 text-sm">
                  By submitting this form, you agree to be contacted via WhatsApp or phone regarding your enquiry.
                </p>
              </form>
            </Card>
          </motion.div>
        </div>

        {/* Google Maps Placeholder */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16"
        >
          <h3 className="font-space-grotesk text-xl font-bold text-text-white text-center mb-6">
            Our Location
          </h3>
          <Card variant="glass" className="overflow-hidden">
            <div className="aspect-video relative">
              {/* Google Maps Embed Placeholder */}
              <div className="absolute inset-0 bg-primary/50 flex items-center justify-center">
                <div className="text-center p-8">
                  <Map className="w-16 h-16 text-accent-neon/50 mx-auto mb-4" aria-hidden="true" />
                  <p className="font-sora text-text-white mb-2">Google Maps Embed</p>
                  <p className="text-text-muted text-sm">
                    Replace with actual Google Maps iframe for: {siteConfig.location.full}
                  </p>
                  <div className="mt-4 text-xs text-text-muted/50">
                    <code>iframe src="https://www.google.com/maps/embed?pb=...Kagal,Kolhapur,Maharashtra..."</code>
                  </div>
                </div>
              </div>
              {/* Overlay with address */}
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-primary/95 to-transparent">
                <div className="flex items-center gap-3 text-text-white">
                  <MapPin className="w-5 h-5 text-accent-neon" aria-hidden="true" />
                  <span className="font-sora">{siteConfig.location.full}</span>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  )
}