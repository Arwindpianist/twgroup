import Link from "next/link"
import Image from "next/image"
import { Mail, Phone, MapPin, Facebook, Instagram, Twitter, Linkedin } from "lucide-react"

export function SiteFooter() {
  return (
    <footer className="border-t border-brand-teal/20 bg-brand-teal text-white">
      <div className="container mx-auto px-4 py-8 sm:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="relative h-12 w-auto mb-2">
              <Image
                src="/images/logo.png"
                alt="Transworld Group of Companies"
                width={120}
                height={48}
                className="h-12 w-auto object-contain"
              />
            </div>
            <h3 className="text-lg font-semibold text-white">TW Group</h3>
            <p className="text-sm text-white/90">
              Transworld Group of Companies
            </p>
            <p className="text-sm text-white/90">
              One stop solution for all your logistics and shipping needs.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">Quick Links</h3>
            <ul className="space-y-2 text-sm">
                      <li>
                        <Link href="/" className="text-white/90 hover:text-white transition-colors">
                          Home
                        </Link>
                      </li>
                      <li>
                        <Link href="/about-tw-group" className="text-white/90 hover:text-white transition-colors">
                          About Us
                        </Link>
                      </li>
                      <li>
                        <Link href="/logistics" className="text-white/90 hover:text-white transition-colors">
                          Logistics Services
                        </Link>
                      </li>
                      <li>
                        <Link href="/shipping" className="text-white/90 hover:text-white transition-colors">
                          Shipping Agency
                        </Link>
                      </li>
                      <li>
                        <Link href="/contact" className="text-white/90 hover:text-white transition-colors">
                          Contact Us
                        </Link>
                      </li>
            </ul>
          </div>

          {/* Contact Information */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">Contact</h3>
            <div className="space-y-3 text-sm">
                      <div className="flex items-start space-x-3">
                        <MapPin className="h-4 w-4 mt-0.5 text-white/90" />
                        <p className="text-white/90">
                          No 20A, Jalan Bayu Tinggi 8/KS6,<br />
                          Taman Bayu Tinggi,<br />
                          41200 Klang, Selangor, Malaysia
                        </p>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Phone className="h-4 w-4 text-white/90" />
                        <a href="tel:0333119393" className="text-white/90 hover:text-white transition-colors">
                          03 – 3311 9393
                        </a>
                      </div>
                      <div className="flex items-start space-x-3">
                        <Mail className="h-4 w-4 mt-0.5 text-white/90" />
                        <div className="space-y-1">
                          <div>
                            <span className="text-white/90 text-xs">Logistics/Forwarding:</span>
                            <br />
                            <a href="mailto:sales@twlogistics.com.my" className="text-white/90 hover:text-white transition-colors">
                              sales@twlogistics.com.my
                            </a>
                          </div>
                          <div>
                            <span className="text-white/90 text-xs">Shipping Agency:</span>
                            <br />
                            <a href="mailto:shipping@twlogistics.com.my" className="text-white/90 hover:text-white transition-colors">
                              shipping@twlogistics.com.my
                            </a>
                          </div>
                        </div>
                      </div>
            </div>
          </div>

          {/* Social Media */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">Follow Us</h3>
            <div className="flex space-x-4">
                      <a
                        href="#"
                        className="text-white/90 hover:text-white transition-colors"
                        aria-label="Facebook"
                      >
                        <Facebook className="h-5 w-5" />
                      </a>
                      <a
                        href="#"
                        className="text-white/90 hover:text-white transition-colors"
                        aria-label="Instagram"
                      >
                        <Instagram className="h-5 w-5" />
                      </a>
                      <a
                        href="#"
                        className="text-white/90 hover:text-white transition-colors"
                        aria-label="Twitter"
                      >
                        <Twitter className="h-5 w-5" />
                      </a>
                      <a
                        href="#"
                        className="text-white/90 hover:text-white transition-colors"
                        aria-label="LinkedIn"
                      >
                        <Linkedin className="h-5 w-5" />
                      </a>
            </div>
          </div>
        </div>

                <div className="mt-6 sm:mt-8 pt-6 sm:pt-8 border-t border-white/20 text-center text-xs sm:text-sm text-white/90 px-2">
                  <p>Copyright © {new Date().getFullYear()} All Rights Reserved. Transworld Group of Companies</p>
                </div>
      </div>
    </footer>
  )
}

