"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { SectionDivider } from "@/components/ui/section-divider"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { HeroImage } from "@/components/ui/hero-image"
import { Mail, Phone, MapPin, HelpCircle } from "lucide-react"
import { toast } from "sonner"

export function ContactPage() {
  const [inquiryType, setInquiryType] = useState<string>("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formProgress, setFormProgress] = useState(0)
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    company: "",
    message: "",
  })

  const calculateProgress = () => {
    let filled = 0
    if (inquiryType) filled++
    if (formData.firstName) filled++
    if (formData.lastName) filled++
    if (formData.email) filled++
    if (formData.message) filled++
    setFormProgress((filled / 5) * 100)
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    setTimeout(calculateProgress, 100)
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500))

    toast.success("Message sent successfully!", {
      description: "We'll get back to you within 24 hours.",
    })

    // Reset form
    setFormData({
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      company: "",
      message: "",
    })
    setInquiryType("")
    setFormProgress(0)
    setIsSubmitting(false)
  }

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative">
        <HeroImage 
          src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=2400&auto=format&fit=crop"
          alt="Modern office building - Contact Transworld Group"
          priority={true}
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="container mx-auto max-w-4xl text-center px-4 z-10">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold tracking-tight mb-3 sm:mb-4 text-white drop-shadow-2xl"
            >
              Contact Us
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-base sm:text-lg md:text-xl text-white max-w-2xl mx-auto drop-shadow-lg font-semibold px-2"
            >
              Get in touch with us today, and let&apos;s discuss how we can simplify and enhance your global logistics and shipping operations.
            </motion.p>
          </div>
        </div>
      </section>

      <SectionDivider variant="diagonal" color="background" height="md" />

      {/* Contact Form and Info */}
      <section className="py-12 sm:py-16 md:py-20 lg:py-24 px-4 bg-background">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">Send us a message</h2>
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <HelpCircle className="h-5 w-5 text-muted-foreground cursor-help" />
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>Required fields are marked with *</p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              </div>
              <p className="text-muted-foreground mb-4">
                Fill out the form below and we&apos;ll get back to you as soon as possible.
              </p>
              {formProgress > 0 && (
                <div className="mb-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-muted-foreground">Form progress</span>
                    <Badge variant="outline">{Math.round(formProgress)}%</Badge>
                  </div>
                  <Progress value={formProgress} className="h-2" />
                </div>
              )}
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="inquiry-type">Inquiry Type *</Label>
                  <Select value={inquiryType} onValueChange={(value) => { setInquiryType(value); calculateProgress(); }}>
                    <SelectTrigger id="inquiry-type">
                      <SelectValue placeholder="Select inquiry type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="logistics">Logistics</SelectItem>
                      <SelectItem value="shipping">Shipping</SelectItem>
                      <SelectItem value="general">General</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="first-name">First Name *</Label>
                    <Input 
                      id="first-name" 
                      required 
                      value={formData.firstName}
                      onChange={(e) => handleInputChange("firstName", e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="last-name">Last Name *</Label>
                    <Input 
                      id="last-name" 
                      required 
                      value={formData.lastName}
                      onChange={(e) => handleInputChange("lastName", e.target.value)}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email *</Label>
                  <Input 
                    id="email" 
                    type="email" 
                    required 
                    value={formData.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Label htmlFor="phone">Phone</Label>
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <HelpCircle className="h-4 w-4 text-muted-foreground cursor-help" />
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>Optional - include country code if international</p>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  </div>
                  <Input 
                    id="phone" 
                    type="tel" 
                    value={formData.phone}
                    onChange={(e) => handleInputChange("phone", e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="company">Company</Label>
                  <Input 
                    id="company" 
                    value={formData.company}
                    onChange={(e) => handleInputChange("company", e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Message *</Label>
                  <Textarea 
                    id="message" 
                    rows={6} 
                    required 
                    value={formData.message}
                    onChange={(e) => handleInputChange("message", e.target.value)}
                  />
                </div>

                <Button 
                  type="submit" 
                  size="lg" 
                  variant="teal" 
                  className="w-full"
                  loading={isSubmitting}
                  disabled={isSubmitting}
                >
                  Send Message
                </Button>
              </form>
            </motion.div>

            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-8"
            >
              <div>
                <h2 className="text-3xl font-bold mb-2 tracking-tight">Get in touch</h2>
                <p className="text-muted-foreground mb-8">
                  We&apos;re here to help! Reach out to us through any of the following channels.
                </p>
              </div>

              <div className="space-y-6">
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                  className="flex items-start space-x-4 p-4 rounded-lg hover:bg-brand-teal/5 transition-colors"
                >
                  <div className="flex-shrink-0 p-2 rounded-lg bg-brand-teal/10 text-brand-teal">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2 text-lg">Address</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      No 20A, Jalan Bayu Tinggi 8/KS6,<br />
                      Taman Bayu Tinggi,<br />
                      41200 Klang, Selangor, Malaysia
                    </p>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  className="flex items-start space-x-4 p-4 rounded-lg hover:bg-brand-teal/5 transition-colors"
                >
                  <div className="flex-shrink-0 p-2 rounded-lg bg-brand-teal/10 text-brand-teal">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2 text-lg">Phone</h3>
                    <a href="tel:0333119393" className="text-muted-foreground hover:text-foreground text-lg">
                      03 – 3311 9393
                    </a>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="flex items-start space-x-4 p-4 rounded-lg hover:bg-brand-teal/5 transition-colors"
                >
                  <div className="flex-shrink-0 p-2 rounded-lg bg-brand-teal/10 text-brand-teal">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2 text-lg">Email</h3>
                    <div className="space-y-3 text-muted-foreground">
                      <div>
                        <span className="text-xs font-medium text-foreground/60">Logistics/Forwarding:</span>
                        <br />
                        <a href="mailto:sales@twlogistics.com.my" className="hover:text-foreground text-base">
                          sales@twlogistics.com.my
                        </a>
                      </div>
                      <div>
                        <span className="text-xs font-medium text-foreground/60">Shipping Agency:</span>
                        <br />
                        <a href="mailto:shipping@twlogistics.com.my" className="hover:text-foreground text-base">
                          shipping@twlogistics.com.my
                        </a>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <SectionDivider variant="wave" color="background" height="lg" />

      {/* FAQ Section */}
      <section className="py-24 px-4 bg-background">
        <div className="container mx-auto max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold mb-4 tracking-tight">Frequently Asked Questions</h2>
            <p className="text-lg text-muted-foreground">
              Find answers to common questions about our services
            </p>
          </motion.div>

          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1">
              <AccordionTrigger className="text-left">
                What services does TW Group offer?
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed">
                TW Group offers comprehensive logistics and shipping services through two main divisions: TW Logistics (freight forwarding, customs clearance, warehousing, project cargo, break bulk, dry bulk, and haulage) and TW Shipping (shipping agency, vessel management, and marine services).
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger className="text-left">
                How quickly can you process my shipment?
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed">
                Processing times vary depending on the service type and destination. For standard freight forwarding, we typically process shipments within 24-48 hours. Customs clearance can be completed within 1-3 business days, depending on documentation completeness. Contact us for specific timelines based on your requirements.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3">
              <AccordionTrigger className="text-left">
                Do you handle international shipments?
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed">
                Yes, we handle international shipments to over 50 countries worldwide. Our global network of partners ensures reliable and timely delivery across all major trade routes. We provide both sea and air freight options for international cargo.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-4">
              <AccordionTrigger className="text-left">
                What documentation is required for customs clearance?
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed">
                Required documentation typically includes commercial invoice, packing list, bill of lading or airway bill, import/export permits (if applicable), and any certificates or licenses specific to your cargo type. Our team will guide you through the complete documentation process.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-5">
              <AccordionTrigger className="text-left">
                How do I track my shipment?
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed">
                Once your shipment is processed, you&apos;ll receive a tracking number via email. You can use this number to track your shipment status through our system or contact our customer service team at sales@twlogistics.com.my for logistics inquiries or shipping@twlogistics.com.my for shipping agency inquiries.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-6">
              <AccordionTrigger className="text-left">
                What are your operating hours?
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed">
                Our main office operates Monday through Friday, 9:00 AM to 6:00 PM (Malaysia time). However, our operations team provides 24/7 support for urgent shipments and vessel operations. You can reach us via phone at 03-3311-9393 or email at any time.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>
    </div>
  )
}

