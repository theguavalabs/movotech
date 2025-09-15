import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import {
  Package,
  Wrench,
  TestTube,
  HeadphonesIcon,
  ArrowRight,
  CheckCircle,
  Users,
  FileText,
  Truck,
  Settings,
  GraduationCap,
} from "lucide-react"

export default function ServicesPage() {
  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary to-secondary text-primary-foreground py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-balance">Our Services</h1>
          <p className="text-xl text-primary-foreground/90 max-w-3xl mx-auto leading-relaxed">
            Complete end-to-end automation solutions from consultation to ongoing support
          </p>
        </div>
      </section>

      {/* Main Services */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">What We Offer</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              From product supply to ongoing maintenance, we provide comprehensive automation services
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Product Supply & Import */}
            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 group">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                  <Package className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-2xl font-semibold mb-4">Product Supply & Import</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  We source and import high-performance automation equipment and systems from Hanter IT, ensuring
                  genuine parts, quality assurance, and compatibility with industry standards.
                </p>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2 flex-shrink-0" />
                    Genuine Hanter IT products
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2 flex-shrink-0" />
                    Quality assurance and certification
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2 flex-shrink-0" />
                    Industry standard compatibility
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Installation */}
            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 group">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-secondary/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-secondary/20 transition-colors">
                  <Wrench className="h-8 w-8 text-secondary" />
                </div>
                <h3 className="text-2xl font-semibold mb-4">Installation</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Our certified engineers, specially trained by Hanter, handle the safe and precise installation of each
                  component on-site, adhering to both international and local best practices.
                </p>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-secondary mr-2 flex-shrink-0" />
                    Hanter-trained certified engineers
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-secondary mr-2 flex-shrink-0" />
                    International best practices
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-secondary mr-2 flex-shrink-0" />
                    Safe and precise installation
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Testing & Commissioning */}
            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 group">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-accent/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-accent/20 transition-colors">
                  <TestTube className="h-8 w-8 text-accent" />
                </div>
                <h3 className="text-2xl font-semibold mb-4">Testing & Commissioning</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Before full deployment, our team conducts comprehensive testing and validation to ensure reliable and
                  efficient operation, minimizing downtime and optimizing system performance.
                </p>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-accent mr-2 flex-shrink-0" />
                    Comprehensive system testing
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-accent mr-2 flex-shrink-0" />
                    Performance optimization
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-accent mr-2 flex-shrink-0" />
                    Minimal downtime guarantee
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Maintenance & Support */}
            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 group">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                  <HeadphonesIcon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-2xl font-semibold mb-4">Maintenance & Support</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  We offer optional after-sales support, troubleshooting, and scheduled maintenance to guarantee
                  sustained performance and longevity of your automation solutions.
                </p>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2 flex-shrink-0" />
                    24/7 troubleshooting support
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2 flex-shrink-0" />
                    Scheduled preventive maintenance
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2 flex-shrink-0" />
                    Long-term performance guarantee
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* How We Work */}
      <section className="py-16 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">How We Work</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our systematic 6-step process ensures successful automation implementation
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Step 1 */}
            <Card className="border-0 shadow-lg relative">
              <CardContent className="p-6">
                <div className="absolute -top-4 left-6 w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold text-sm">
                  1
                </div>
                <div className="pt-4">
                  <Users className="h-8 w-8 text-primary mb-4" />
                  <h3 className="text-lg font-semibold mb-3">Consultation & Needs Analysis</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    We begin with a site visit or remote consultancy, assessing your current operations and identifying
                    where automation delivers real value.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Step 2 */}
            <Card className="border-0 shadow-lg relative">
              <CardContent className="p-6">
                <div className="absolute -top-4 left-6 w-8 h-8 bg-secondary text-secondary-foreground rounded-full flex items-center justify-center font-bold text-sm">
                  2
                </div>
                <div className="pt-4">
                  <FileText className="h-8 w-8 text-secondary mb-4" />
                  <h3 className="text-lg font-semibold mb-3">Solution Proposal</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    Based on your input, we propose a tailored system design, including hardware selection, software
                    interfaces, estimated costs, and timelines.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Step 3 */}
            <Card className="border-0 shadow-lg relative">
              <CardContent className="p-6">
                <div className="absolute -top-4 left-6 w-8 h-8 bg-accent text-accent-foreground rounded-full flex items-center justify-center font-bold text-sm">
                  3
                </div>
                <div className="pt-4">
                  <Truck className="h-8 w-8 text-accent mb-4" />
                  <h3 className="text-lg font-semibold mb-3">Import & Logistics</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    Once approved, we import the required hardware from Sweden via Hanter IT, managing all customs,
                    shipping, and logistics.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Step 4 */}
            <Card className="border-0 shadow-lg relative">
              <CardContent className="p-6">
                <div className="absolute -top-4 left-6 w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold text-sm">
                  4
                </div>
                <div className="pt-4">
                  <Wrench className="h-8 w-8 text-primary mb-4" />
                  <h3 className="text-lg font-semibold mb-3">Installation & Testing</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    Our engineering team undertakes on-site setup, electrical integration, and system testing,
                    collaborating with your staff throughout the process.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Step 5 */}
            <Card className="border-0 shadow-lg relative">
              <CardContent className="p-6">
                <div className="absolute -top-4 left-6 w-8 h-8 bg-secondary text-secondary-foreground rounded-full flex items-center justify-center font-bold text-sm">
                  5
                </div>
                <div className="pt-4">
                  <GraduationCap className="h-8 w-8 text-secondary mb-4" />
                  <h3 className="text-lg font-semibold mb-3">Commissioning & Training</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    We commission the system, perform final acceptance tests, and deliver training sessions to ensure
                    your team can operate and maintain the solution effectively.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Step 6 */}
            <Card className="border-0 shadow-lg relative">
              <CardContent className="p-6">
                <div className="absolute -top-4 left-6 w-8 h-8 bg-accent text-accent-foreground rounded-full flex items-center justify-center font-bold text-sm">
                  6
                </div>
                <div className="pt-4">
                  <Settings className="h-8 w-8 text-accent mb-4" />
                  <h3 className="text-lg font-semibold mb-3">Ongoing Support</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    Post-handover, we remain available for troubleshooting, updates, and preventive maintenance—ensuring
                    long-term reliability.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Service Benefits */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Why Choose Our Services?</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Comprehensive support that ensures your automation investment delivers maximum value
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">Proven Expertise</h3>
              <p className="text-sm text-muted-foreground">60+ years of Swedish automation experience</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-secondary" />
              </div>
              <h3 className="font-semibold mb-2">Local Team</h3>
              <p className="text-sm text-muted-foreground">Pakistan-based engineers and support staff</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Settings className="h-8 w-8 text-accent" />
              </div>
              <h3 className="font-semibold mb-2">Complete Solutions</h3>
              <p className="text-sm text-muted-foreground">End-to-end service from import to maintenance</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <HeadphonesIcon className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">Ongoing Support</h3>
              <p className="text-sm text-muted-foreground">Long-term partnership and maintenance</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-balance">Ready to Get Started?</h2>
          <p className="text-xl mb-8 text-primary-foreground/90 leading-relaxed">
            Contact our team today to discuss your automation needs and discover how our comprehensive services can
            transform your operations.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-white text-primary hover:bg-white/90">
              <Link href="/contact">
                Schedule Consultation <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-primary bg-transparent"
            >
              <Link href="/products">View Our Products</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
