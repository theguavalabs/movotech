import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"
import { ArrowRight, CheckCircle, Globe, Settings, Wrench } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary to-secondary text-primary-foreground">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-balance">MovoTech Engineering and Automation</h1>
            <p className="text-xl md:text-2xl mb-8 text-primary-foreground/90 text-balance">
              Bringing Global Automation Solutions to Pakistan
            </p>
            <p className="text-lg mb-10 max-w-3xl mx-auto leading-relaxed text-primary-foreground/80">
              We are your trusted partner for advanced automation systems—importing high-quality products from Sweden
              through our partnership with Hanter IT, and delivering end-to-end services: Installation, testing,
              commissioning.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-white text-primary hover:bg-white/90">
                <Link href="/products">
                  Explore Products <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-primary bg-transparent"
              >
                <Link href="/contact">Get Quote</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-16 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="border-0 shadow-lg">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold mb-4 text-primary">Our Vision</h2>
                <p className="text-muted-foreground leading-relaxed">
                  To be Pakistan's trusted partner in world-class engineering and automation.
                </p>
              </CardContent>
            </Card>
            <Card className="border-0 shadow-lg">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold mb-4 text-primary">Our Mission</h2>
                <p className="text-muted-foreground leading-relaxed">
                  To empower Pakistani industries with robust, reliable, and efficient automation systems—streamlining
                  operations, enhancing performance, and driving long-term productivity.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Our Automation Solutions</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Advanced automation systems imported from Sweden, tailored for Pakistani industries
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Pneumatic Tube Systems */}
            <Card className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                  <Settings className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-4">Pneumatic Tube Systems</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  Efficient transport solutions for hospitals, retail stores, and industries. Fast, hygienic, and secure
                  handling of samples, medicines, cash, and documents.
                </p>
                <Button
                  asChild
                  variant="outline"
                  className="group-hover:bg-primary group-hover:text-primary-foreground bg-transparent"
                >
                  <Link href="/products#pneumatic">
                    Learn More <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>

            {/* Conveyor Systems */}
            <Card className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-secondary/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-secondary/20 transition-colors">
                  <Globe className="h-8 w-8 text-secondary" />
                </div>
                <h3 className="text-xl font-semibold mb-4">Conveyor Systems</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  World-class conveyor solutions for lightweight goods and heavy pallet handling. Designed for
                  manufacturing, warehousing, logistics, and e-commerce.
                </p>
                <Button
                  asChild
                  variant="outline"
                  className="group-hover:bg-secondary group-hover:text-secondary-foreground bg-transparent"
                >
                  <Link href="/products#conveyor">
                    Learn More <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>

            {/* Gantry Robots */}
            <Card className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-accent/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-accent/20 transition-colors">
                  <Wrench className="h-8 w-8 text-accent" />
                </div>
                <h3 className="text-xl font-semibold mb-4">Gantry Robots</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  Cost-effective and versatile automated material handling solutions. Perfect for palletizing, loading,
                  unloading, and machine servicing.
                </p>
                <Button
                  asChild
                  variant="outline"
                  className="group-hover:bg-accent group-hover:text-accent-foreground bg-transparent"
                >
                  <Link href="/products#gantry">
                    Learn More <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose MovoTech?</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Your trusted partner for world-class automation solutions
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-4">International Quality, Local Support</h3>
              <p className="text-muted-foreground leading-relaxed">
                We import top-tier automation products from Sweden through Hanter IT and provide full lifecycle support
                here in Pakistan.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Settings className="h-8 w-8 text-secondary" />
              </div>
              <h3 className="text-xl font-semibold mb-4">End-to-End Services</h3>
              <p className="text-muted-foreground leading-relaxed">
                From supplying the equipment to installation, testing, and commissioning, we ensure solutions work
                seamlessly before handover.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Globe className="h-8 w-8 text-accent" />
              </div>
              <h3 className="text-xl font-semibold mb-4">Customer-Focused</h3>
              <p className="text-muted-foreground leading-relaxed">
                Our team works closely with clients to understand operational challenges and tailor automation systems
                that deliver measurable results.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-balance">Ready to Automate Your Operations?</h2>
          <p className="text-xl mb-8 text-primary-foreground/90 leading-relaxed">
            Get in touch with our experts to discuss your automation needs and discover how MovoTech can transform your
            business.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-white text-primary hover:bg-white/90">
              <Link href="/contact">
                Get Free Consultation <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-primary bg-transparent"
            >
              <Link href="/products">View All Products</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
