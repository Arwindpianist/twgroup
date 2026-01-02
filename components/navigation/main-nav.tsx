"use client"

import Link from "next/link"
import Image from "next/image"
import { Menu, X } from "lucide-react"
import { Drawer } from "vaul"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"
import { cn } from "@/lib/utils"

const logisticsServices = [
  { name: "Freight Forwarding", href: "/logistics/freight-forwarding" },
  { name: "Customs Clearance", href: "/logistics/customs-clearance" },
  { name: "Warehousing", href: "/logistics/warehousing" },
  { name: "Project Cargo", href: "/logistics/project-cargo" },
  { name: "Break Bulk", href: "/logistics/break-bulk" },
  { name: "Dry Bulk", href: "/logistics/dry-bulk" },
  { name: "Haulage", href: "/logistics/haulage" },
]

const shippingServices = [
  { name: "Shipping Agency", href: "/shipping/shipping-agency" },
  { name: "Vessel Management", href: "/shipping/vessel-management" },
  { name: "Marine Services", href: "/shipping/marine-services" },
]

export function MainNav() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-brand-teal/20 bg-gradient-to-br from-brand-teal via-brand-teal-dark to-brand-teal/95 backdrop-blur supports-[backdrop-filter]:bg-brand-teal/90 shadow-strong">
      <nav className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center">
          <div className="relative h-10 w-auto flex-shrink-0">
            <Image
              src="/images/logo.png"
              alt="Transworld Group of Companies"
              width={120}
              height={40}
              className="h-10 w-auto object-contain"
              priority
            />
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-6">
          <NavigationMenu>
            <NavigationMenuList>
              <NavigationMenuItem>
                <NavigationMenuLink href="/about-tw-group" className={cn(
                  "group inline-flex h-10 w-max items-center justify-center rounded-md bg-transparent px-4 py-2 text-sm font-medium transition-all duration-150 text-white hover:bg-white/10 hover:text-white hover:scale-105 active:scale-95 focus:bg-white/10 focus:text-white focus:outline-none disabled:pointer-events-none disabled:opacity-50"
                )}>
                  About
                </NavigationMenuLink>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuTrigger className="font-semibold text-white">TW Logistics</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px]">
                    <li className="md:col-span-2">
                      <NavigationMenuLink href="/logistics" className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-all duration-150 hover:bg-brand-teal/10 hover:text-brand-teal hover:scale-[1.02] active:scale-95 focus:bg-brand-teal/10 focus:text-brand-teal border-b pb-3">
                        <div className="text-sm font-semibold leading-none">TW Logistics Overview</div>
                        <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                          Comprehensive logistics solutions including freight forwarding, warehousing, and customs clearance
                        </p>
                      </NavigationMenuLink>
                    </li>
                    {logisticsServices.map((service) => (
                      <li key={service.href}>
                        <NavigationMenuLink href={service.href} className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-all duration-150 hover:bg-brand-teal/10 hover:text-brand-teal hover:scale-[1.02] active:scale-95 focus:bg-brand-teal/10 focus:text-brand-teal">
                          <div className="text-sm font-medium leading-none">{service.name}</div>
                        </NavigationMenuLink>
                      </li>
                    ))}
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuTrigger className="font-semibold text-white">TW Shipping</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px]">
                    <li className="md:col-span-2">
                      <NavigationMenuLink href="/shipping" className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-all duration-150 hover:bg-brand-yellow/20 hover:text-foreground hover:scale-[1.02] active:scale-95 focus:bg-brand-yellow/20 focus:text-foreground border-b pb-3">
                        <div className="text-sm font-semibold leading-none">TW Shipping Overview</div>
                        <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                          Maritime and vessel management services including shipping agency and port support
                        </p>
                      </NavigationMenuLink>
                    </li>
                    {shippingServices.map((service) => (
                      <li key={service.href}>
                        <NavigationMenuLink href={service.href} className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-all duration-150 hover:bg-brand-yellow/20 hover:text-foreground hover:scale-[1.02] active:scale-95 focus:bg-brand-yellow/20 focus:text-foreground">
                          <div className="text-sm font-medium leading-none">{service.name}</div>
                        </NavigationMenuLink>
                      </li>
                    ))}
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuLink href="/contact" className={cn(
                  "group inline-flex h-10 w-max items-center justify-center rounded-md bg-transparent px-4 py-2 text-sm font-medium transition-colors text-white hover:bg-white/10 hover:text-white focus:bg-white/10 focus:text-white focus:outline-none disabled:pointer-events-none disabled:opacity-50"
                )}>
                  Contact
                </NavigationMenuLink>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
        </div>

        {/* Mobile Menu Button with Vaul Drawer */}
        <div className="md:hidden">
          <Drawer.Root direction="bottom" modal={true}>
            <Drawer.Trigger asChild>
              <button
                className="text-white z-50 relative"
                aria-label="Toggle menu"
              >
                <Menu className="h-6 w-6" />
              </button>
            </Drawer.Trigger>
            <Drawer.Portal>
              <Drawer.Overlay className="fixed inset-0 bg-black/50 z-40" />
              <Drawer.Content className="bg-brand-teal flex flex-col rounded-t-[10px] max-h-[85vh] fixed bottom-0 left-0 right-0 outline-none z-50">
                {/* Visually Hidden Title for Accessibility */}
                <Drawer.Title className="sr-only">Navigation Menu</Drawer.Title>
                <div className="bg-brand-teal rounded-t-[10px] flex-1 overflow-y-auto">
                  {/* Drawer Handle */}
                  <div className="mx-auto w-12 h-1.5 flex-shrink-0 rounded-full bg-white/30 mt-4 mb-4" />
                  
                  {/* Drawer Header */}
                  <div className="flex items-center justify-between px-6 py-4 border-b border-white/20">
                    <div className="relative h-9 w-auto">
                      <Image
                        src="/images/logo.png"
                        alt="Transworld Group of Companies"
                        width={110}
                        height={36}
                        className="h-9 w-auto object-contain"
                      />
                    </div>
                    <Drawer.Close asChild>
                      <button
                        className="text-white hover:bg-white/10 rounded-md p-2 transition-colors"
                        aria-label="Close menu"
                      >
                        <X className="h-5 w-5" />
                      </button>
                    </Drawer.Close>
                  </div>

                  {/* Drawer Content - 2 Column Layout */}
                  <div className="px-6 py-6">
                    {/* Standalone Pages - 2 Columns */}
                    <div className="grid grid-cols-2 gap-3 mb-6">
                      <Drawer.Close asChild>
                        <Link
                          href="/about-tw-group"
                          className="block py-4 text-base font-medium text-white hover:bg-white/10 rounded-lg px-5 text-center transition-colors"
                        >
                          About
                        </Link>
                      </Drawer.Close>
                      <Drawer.Close asChild>
                        <Link
                          href="/contact"
                          className="block py-4 text-base font-medium text-white hover:bg-white/10 rounded-lg px-5 text-center transition-colors"
                        >
                          Contact
                        </Link>
                      </Drawer.Close>
                    </div>
                    
                    {/* Categories - 2 Column Layout */}
                    <div className="grid grid-cols-2 gap-6 border-t border-white/20 pt-6">
                      {/* TW Logistics Category */}
                      <div className="space-y-3">
                        <div className="text-sm font-bold text-white uppercase tracking-wider mb-3 px-2">TW Logistics</div>
                        <div className="space-y-2">
                          <Drawer.Close asChild>
                            <Link
                              href="/logistics"
                              className="block py-3 px-4 text-sm font-medium text-white hover:bg-brand-teal/20 hover:text-white rounded-lg transition-colors"
                            >
                              Overview
                            </Link>
                          </Drawer.Close>
                          {logisticsServices.map((service) => (
                            <Drawer.Close key={service.href} asChild>
                              <Link
                                href={service.href}
                                className="block py-3 px-4 text-sm text-white/90 hover:bg-brand-teal/20 hover:text-white rounded-lg transition-colors"
                              >
                                {service.name}
                              </Link>
                            </Drawer.Close>
                          ))}
                        </div>
                      </div>
                      
                      {/* TW Shipping Category */}
                      <div className="space-y-3">
                        <div className="text-sm font-bold text-white uppercase tracking-wider mb-3 px-2">TW Shipping</div>
                        <div className="space-y-2">
                          <Drawer.Close asChild>
                            <Link
                              href="/shipping"
                              className="block py-3 px-4 text-sm font-medium text-white hover:bg-brand-yellow/30 hover:text-foreground rounded-lg transition-colors"
                            >
                              Overview
                            </Link>
                          </Drawer.Close>
                          {shippingServices.map((service) => (
                            <Drawer.Close key={service.href} asChild>
                              <Link
                                href={service.href}
                                className="block py-3 px-4 text-sm text-white/90 hover:bg-brand-yellow/30 hover:text-foreground rounded-lg transition-colors"
                              >
                                {service.name}
                              </Link>
                            </Drawer.Close>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Drawer.Content>
            </Drawer.Portal>
          </Drawer.Root>
        </div>
      </nav>
    </header>
  )
}

