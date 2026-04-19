"use client"

import Link from "next/link"
import { Menu, X, ChevronRight, Star, Phone, Mail, MapPin, Facebook, Instagram, Linkedin, Twitter } from "lucide-react"
import { useState } from "react"

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header / Navigation */}
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur border-b border-border">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <div className="w-12 h-12 bg-muted rounded-lg flex items-center justify-center text-muted-foreground text-xs">
              Logo
            </div>
            <span className="font-bold text-lg text-primary">INSTECH</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-sm font-medium hover:text-primary transition-colors">
              Home
            </Link>
            <Link href="/about" className="text-sm font-medium hover:text-primary transition-colors">
              About Us
            </Link>
            <Link href="/services" className="text-sm font-medium hover:text-primary transition-colors">
              Services
            </Link>
            <Link href="/products" className="text-sm font-medium hover:text-primary transition-colors">
              Products
            </Link>
            <Link href="/contact" className="text-sm font-medium hover:text-primary transition-colors">
              Contact
            </Link>
          </nav>

          {/* CTA Button */}
          <div className="hidden md:block">
            <Link
              href="/contact"
              className="bg-primary text-primary-foreground px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-primary/90 transition-colors"
            >
              Get Started
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-background border-t border-border">
            <nav className="flex flex-col p-4 gap-4">
              <Link href="/" className="text-sm font-medium hover:text-primary transition-colors">
                Home
              </Link>
              <Link href="/about" className="text-sm font-medium hover:text-primary transition-colors">
                About Us
              </Link>
              <Link href="/services" className="text-sm font-medium hover:text-primary transition-colors">
                Services
              </Link>
              <Link href="/products" className="text-sm font-medium hover:text-primary transition-colors">
                Products
              </Link>
              <Link href="/contact" className="text-sm font-medium hover:text-primary transition-colors">
                Contact
              </Link>
              <Link
                href="/contact"
                className="bg-primary text-primary-foreground px-6 py-2.5 rounded-full text-sm font-semibold text-center hover:bg-primary/90 transition-colors"
              >
                Get Started
              </Link>
            </nav>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center">
        {/* Background Image Placeholder */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-accent/10">
          <div className="absolute inset-0 bg-muted/50 flex items-center justify-center">
            <span className="text-muted-foreground text-lg">[ Hero Background Image ]</span>
          </div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-balance">
              Innovative Technology Solutions for Your Business Growth
            </h1>
            <p className="mt-6 text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl">
              Advancing your business through cutting-edge technology solutions integrated with IoT, 
              focusing on digital transformation, software development, and IT consulting services.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/about"
                className="bg-primary text-primary-foreground px-8 py-3 rounded-full font-semibold hover:bg-primary/90 transition-colors inline-flex items-center gap-2"
              >
                About Us
                <ChevronRight className="w-4 h-4" />
              </Link>
              <Link
                href="/services"
                className="bg-secondary text-secondary-foreground px-8 py-3 rounded-full font-semibold hover:bg-secondary/80 transition-colors inline-flex items-center gap-2"
              >
                Our Services
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <h3 className="text-4xl md:text-5xl font-bold">150+</h3>
              <p className="mt-2 text-primary-foreground/80">Projects Completed</p>
            </div>
            <div className="text-center">
              <h3 className="text-4xl md:text-5xl font-bold">50+</h3>
              <p className="mt-2 text-primary-foreground/80">Happy Clients</p>
            </div>
            <div className="text-center">
              <h3 className="text-4xl md:text-5xl font-bold">25+</h3>
              <p className="mt-2 text-primary-foreground/80">Expert Team Members</p>
            </div>
            <div className="text-center">
              <h3 className="text-4xl md:text-5xl font-bold">10+</h3>
              <p className="mt-2 text-primary-foreground/80">Years Experience</p>
            </div>
          </div>
        </div>
      </section>

      {/* Partners Section */}
      <section className="py-12 bg-muted/30">
        <div className="container mx-auto px-4">
          <p className="text-center text-sm font-medium text-muted-foreground mb-8">
            Trusted by Our Partners
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
            {[1, 2, 3, 4, 5].map((i) => (
              <div
                key={i}
                className="w-24 h-12 bg-muted rounded flex items-center justify-center text-muted-foreground text-xs"
              >
                Partner {i}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Image Placeholder */}
            <div className="aspect-video bg-muted rounded-2xl flex items-center justify-center">
              <span className="text-muted-foreground">[ About Image ]</span>
            </div>

            {/* Content */}
            <div>
              <h2 className="text-3xl md:text-4xl font-bold">Why Choose Us?</h2>
              <p className="mt-2 text-primary font-medium">
                We&apos;re committed to delivering excellence in technology
              </p>
              <p className="mt-6 text-muted-foreground leading-relaxed">
                To tackle pressing business challenges and foster digital transformation, 
                we provide comprehensive technology solutions and services.
              </p>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                Our work covers the entire process — from consultation and planning to 
                development and implementation — while prioritizing innovation, quality, 
                and customer satisfaction.
              </p>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                We welcome opportunities to collaborate with partners who share our vision 
                for technological advancement.
              </p>
              <Link
                href="/about"
                className="mt-8 inline-flex items-center gap-2 text-primary font-semibold hover:underline"
              >
                Learn More About Us
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Products & Services Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold">Featured Products & Services</h2>
            <p className="mt-4 text-muted-foreground">
              Explore range of our innovative products and reliable services
            </p>
          </div>

          <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Service Card 1 */}
            <div className="bg-card rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow">
              <div className="aspect-video bg-muted flex items-center justify-center">
                <span className="text-muted-foreground">[ Service Image 1 ]</span>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold">Web Development</h3>
                <p className="mt-2 text-muted-foreground text-sm">
                  Custom web applications built with modern technologies
                </p>
                <Link
                  href="/services/web-development"
                  className="mt-4 inline-flex items-center gap-2 text-primary text-sm font-semibold hover:underline"
                >
                  See Details
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Service Card 2 */}
            <div className="bg-card rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow">
              <div className="aspect-video bg-muted flex items-center justify-center">
                <span className="text-muted-foreground">[ Service Image 2 ]</span>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold">Mobile App Development</h3>
                <p className="mt-2 text-muted-foreground text-sm">
                  Native and cross-platform mobile applications
                </p>
                <Link
                  href="/services/mobile-development"
                  className="mt-4 inline-flex items-center gap-2 text-primary text-sm font-semibold hover:underline"
                >
                  See Details
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Service Card 3 */}
            <div className="bg-card rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow">
              <div className="aspect-video bg-muted flex items-center justify-center">
                <span className="text-muted-foreground">[ Service Image 3 ]</span>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold">IoT Solutions</h3>
                <p className="mt-2 text-muted-foreground text-sm">
                  Smart connected devices and automation systems
                </p>
                <Link
                  href="/services/iot-solutions"
                  className="mt-4 inline-flex items-center gap-2 text-primary text-sm font-semibold hover:underline"
                >
                  See Details
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold">Digital vs Traditional</h2>
            <p className="mt-4 text-muted-foreground">
              See the difference our technology makes
            </p>
          </div>

          <div className="mt-12 flex flex-col md:flex-row items-center justify-center gap-8">
            {/* Digital Solution */}
            <div className="bg-primary/10 rounded-2xl p-8 text-center max-w-sm">
              <div className="w-24 h-24 bg-muted rounded-full mx-auto flex items-center justify-center">
                <span className="text-muted-foreground text-xs">[ Icon ]</span>
              </div>
              <h3 className="mt-6 text-2xl font-bold text-primary">Digital Solution</h3>
              <p className="mt-2 text-muted-foreground">
                Automated processes completed in hours
              </p>
            </div>

            {/* Equals */}
            <div className="text-4xl font-bold text-primary">=</div>

            {/* Traditional Method */}
            <div className="bg-muted rounded-2xl p-8 text-center max-w-sm">
              <div className="w-24 h-24 bg-muted-foreground/20 rounded-full mx-auto flex items-center justify-center">
                <span className="text-muted-foreground text-xs">[ Icon ]</span>
              </div>
              <h3 className="mt-6 text-2xl font-bold">Traditional Method</h3>
              <p className="mt-2 text-muted-foreground">
                Manual processes taking weeks
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold">Hear from Our Clients</h2>
            <p className="mt-4 text-muted-foreground">
              Some reviews from our satisfied customers
            </p>
          </div>

          <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Testimonial 1 */}
            <div className="bg-card rounded-2xl p-6 shadow-sm">
              <div className="flex gap-1 text-yellow-500">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <p className="mt-4 text-muted-foreground text-sm leading-relaxed">
                Dari awal hingga proses berjalan, tim Instech selalu responsif, komunikatif, dan profesional 
                dalam membantu setiap kebutuhan project kami. Overall, bekerja sama dengan Instech sangat memuaskan.
              </p>
              <div className="mt-6 flex items-center gap-4">
                <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center">
                  <span className="text-muted-foreground text-xs">Foto</span>
                </div>
                <div>
                  <h4 className="font-semibold">Ahmad Fauzi</h4>
                  <p className="text-sm text-muted-foreground">PT Teknologi Maju Indonesia</p>
                </div>
              </div>
            </div>

            {/* Testimonial 2 */}
            <div className="bg-card rounded-2xl p-6 shadow-sm">
              <div className="flex gap-1 text-yellow-500">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <p className="mt-4 text-muted-foreground text-sm leading-relaxed">
                Tim Instech sangat kooperatif sejak proses konsultasi hingga after sales service. 
                Setiap kendala yang muncul selalu ditangani dengan cepat dan profesional.
              </p>
              <div className="mt-6 flex items-center gap-4">
                <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center">
                  <span className="text-muted-foreground text-xs">Foto</span>
                </div>
                <div>
                  <h4 className="font-semibold">Siti Nurhaliza</h4>
                  <p className="text-sm text-muted-foreground">PT Digital Nusantara</p>
                </div>
              </div>
            </div>

            {/* Testimonial 3 */}
            <div className="bg-card rounded-2xl p-6 shadow-sm">
              <div className="flex gap-1 text-yellow-500">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <p className="mt-4 text-muted-foreground text-sm leading-relaxed">
                Pemanfaatan solusi teknologi dari Instech memberikan dampak positif yang signifikan 
                bagi efisiensi operasional perusahaan kami. Highly recommended!
              </p>
              <div className="mt-6 flex items-center gap-4">
                <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center">
                  <span className="text-muted-foreground text-xs">Foto</span>
                </div>
                <div>
                  <h4 className="font-semibold">Budi Santoso</h4>
                  <p className="text-sm text-muted-foreground">PT Solusi Bisnis Prima</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold">Ready to Transform Your Business?</h2>
          <p className="mt-4 text-primary-foreground/80 max-w-2xl mx-auto">
            Let&apos;s discuss how our technology solutions can help you achieve your business goals.
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-flex items-center gap-2 bg-background text-foreground px-8 py-3 rounded-full font-semibold hover:bg-background/90 transition-colors"
          >
            Contact Us Today
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-background py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
            {/* Company Info */}
            <div>
              <Link href="/" className="flex items-center gap-3">
                <div className="w-12 h-12 bg-muted rounded-lg flex items-center justify-center text-muted-foreground text-xs">
                  Logo
                </div>
                <span className="font-bold text-lg">INSTECH</span>
              </Link>
              <p className="mt-4 text-background/70 text-sm leading-relaxed">
                PT. Instech Solusi Nusantara - Your trusted partner for innovative technology solutions.
              </p>
              <div className="mt-6 flex gap-4">
                <a href="#" className="text-background/70 hover:text-background transition-colors">
                  <Facebook className="w-5 h-5" />
                </a>
                <a href="#" className="text-background/70 hover:text-background transition-colors">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="#" className="text-background/70 hover:text-background transition-colors">
                  <Linkedin className="w-5 h-5" />
                </a>
                <a href="#" className="text-background/70 hover:text-background transition-colors">
                  <Twitter className="w-5 h-5" />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-semibold text-lg">Quick Links</h4>
              <nav className="mt-4 flex flex-col gap-3">
                <Link href="/" className="text-background/70 hover:text-background text-sm transition-colors">
                  Home
                </Link>
                <Link href="/about" className="text-background/70 hover:text-background text-sm transition-colors">
                  About Us
                </Link>
                <Link href="/services" className="text-background/70 hover:text-background text-sm transition-colors">
                  Services
                </Link>
                <Link href="/products" className="text-background/70 hover:text-background text-sm transition-colors">
                  Products
                </Link>
                <Link href="/contact" className="text-background/70 hover:text-background text-sm transition-colors">
                  Contact
                </Link>
              </nav>
            </div>

            {/* Services */}
            <div>
              <h4 className="font-semibold text-lg">Our Services</h4>
              <nav className="mt-4 flex flex-col gap-3">
                <Link href="/services/web-development" className="text-background/70 hover:text-background text-sm transition-colors">
                  Web Development
                </Link>
                <Link href="/services/mobile-development" className="text-background/70 hover:text-background text-sm transition-colors">
                  Mobile App Development
                </Link>
                <Link href="/services/iot-solutions" className="text-background/70 hover:text-background text-sm transition-colors">
                  IoT Solutions
                </Link>
                <Link href="/services/it-consulting" className="text-background/70 hover:text-background text-sm transition-colors">
                  IT Consulting
                </Link>
              </nav>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="font-semibold text-lg">Contact Us</h4>
              <div className="mt-4 flex flex-col gap-4">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-background/70 mt-0.5" />
                  <p className="text-background/70 text-sm">
                    Jl. Teknologi No. 123<br />
                    Jakarta, Indonesia 12345
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-background/70" />
                  <p className="text-background/70 text-sm">+62 21 1234 5678</p>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-background/70" />
                  <p className="text-background/70 text-sm">info@instechnusantara.com</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-background/20 text-center">
            <p className="text-background/70 text-sm">
              © 2024 PT. Instech Solusi Nusantara. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
