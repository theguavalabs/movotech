import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { CheckCircle, Globe, Users, Award, ArrowRight } from "lucide-react"

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary to-secondary text-primary-foreground py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-balance">About MovoTech</h1>
          <p className="text-xl text-primary-foreground/90 max-w-3xl mx-auto leading-relaxed">
            Your trusted partner for advanced automation systems, bringing world-class Swedish technology to Pakistan
          </p>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center text-balance">Company Overview</h2>
            <div className="prose prose-lg max-w-none text-muted-foreground leading-relaxed">
              <p className="mb-6">
                MovoTech Engineering and Automation is a Pakistan-based engineering company specializing in advanced
                automation and material handling solutions. In partnership with Hanter IT, a renowned Swedish company
                with decades of global expertise, we bring world-class technologies such as pneumatic tube systems and
                gantry robots to the local market.
              </p>
              <p className="mb-6">
                At MovoTech, we not only import high-quality systems but also provide complete end-to-end services
                including installation, testing, and commissioning. With a focus on innovation, efficiency, and
                reliability, we are dedicated to helping businesses and institutions in Pakistan streamline operations,
                reduce costs, and achieve higher productivity through smart automation solutions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Who We Are */}
      <section className="py-16 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-balance">Who We Are</h2>
              <p className="text-muted-foreground leading-relaxed mb-8">
                MovoTech Engineering and Automation is a Pakistan-based provider of cutting-edge commercial automation
                solutions. In collaboration with our Swedish partner, Hanter IT, we bring proven, international-standard
                hardware and software directly to the local market.
              </p>
              <Button asChild className="bg-primary hover:bg-primary/90">
                <Link href="/contact">
                  Partner With Us <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Card className="border-0 shadow-lg">
                <CardContent className="p-6 text-center">
                  <Globe className="h-12 w-12 text-primary mx-auto mb-4" />
                  <h3 className="font-semibold mb-2">Global Partnership</h3>
                  <p className="text-sm text-muted-foreground">Swedish technology expertise</p>
                </CardContent>
              </Card>
              <Card className="border-0 shadow-lg">
                <CardContent className="p-6 text-center">
                  <Users className="h-12 w-12 text-secondary mx-auto mb-4" />
                  <h3 className="font-semibold mb-2">Local Support</h3>
                  <p className="text-sm text-muted-foreground">Pakistan-based service team</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Why Choose MovoTech?</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Three key reasons that make us your ideal automation partner
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* International Quality, Local Support */}
            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mb-6">
                  <Globe className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-4">International Quality, Local Support</h3>
                <p className="text-muted-foreground leading-relaxed">
                  We import top-tier automation products from Sweden through Hanter IT and provide full lifecycle
                  support here in Pakistan.
                </p>
              </CardContent>
            </Card>

            {/* End-to-End Services */}
            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-secondary/10 rounded-lg flex items-center justify-center mb-6">
                  <CheckCircle className="h-8 w-8 text-secondary" />
                </div>
                <h3 className="text-xl font-semibold mb-4">End-to-End Services</h3>
                <p className="text-muted-foreground leading-relaxed">
                  From supplying the equipment to installation, testing, and commissioning, we ensure solutions work
                  seamlessly before handover.
                </p>
              </CardContent>
            </Card>

            {/* Customer-Focused */}
            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-accent/10 rounded-lg flex items-center justify-center mb-6">
                  <Users className="h-8 w-8 text-accent" />
                </div>
                <h3 className="text-xl font-semibold mb-4">Customer-Focused</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Our team works closely with clients to understand operational challenges and tailor automation systems
                  that deliver measurable results.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Partnership Section */}
      <section className="py-16 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Our Swedish Partnership</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Decades of proven expertise from Hanter IT, Sweden
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <Card className="border-0 shadow-lg">
                <CardContent className="p-8">
                  <Award className="h-12 w-12 text-primary mb-6" />
                  <h3 className="text-2xl font-semibold mb-4">Hanter IT Partnership</h3>
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    Since the 1960s, Hanter IT has been developing, installing, and delivering state-of-the-art
                    automation systems. Their decades of global expertise in pneumatic tube systems, conveyor systems,
                    and gantry robots ensures we deliver only the highest quality solutions.
                  </p>
                  <ul className="space-y-2 text-muted-foreground">
                    <li className="flex items-center">
                      <CheckCircle className="h-4 w-4 text-primary mr-2 flex-shrink-0" />
                      60+ years of automation expertise
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="h-4 w-4 text-primary mr-2 flex-shrink-0" />
                      Global installations and proven track record
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="h-4 w-4 text-primary mr-2 flex-shrink-0" />
                      Cutting-edge technology and innovation
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="h-4 w-4 text-primary mr-2 flex-shrink-0" />
                      Comprehensive training and support
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-6">
              <Card className="border-0 shadow-lg">
                <CardContent className="p-6">
                  <h4 className="font-semibold mb-2 text-primary">Quality Assurance</h4>
                  <p className="text-sm text-muted-foreground">
                    All products are CE certified and tested by the Technical Research Institute of Sweden (SP)
                  </p>
                </CardContent>
              </Card>
              <Card className="border-0 shadow-lg">
                <CardContent className="p-6">
                  <h4 className="font-semibold mb-2 text-secondary">Global Standards</h4>
                  <p className="text-sm text-muted-foreground">
                    International-standard hardware and software with local adaptation
                  </p>
                </CardContent>
              </Card>
              <Card className="border-0 shadow-lg">
                <CardContent className="p-6">
                  <h4 className="font-semibold mb-2 text-accent">Continuous Innovation</h4>
                  <p className="text-sm text-muted-foreground">
                    Regular updates and improvements based on latest technological advances
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-balance">Ready to Transform Your Operations?</h2>
          <p className="text-xl mb-8 text-primary-foreground/90 leading-relaxed">
            Partner with MovoTech and experience the difference that world-class automation can make for your business.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-white text-primary hover:bg-white/90">
              <Link href="/contact">
                Get Started Today <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-primary bg-transparent"
            >
              <Link href="/services">Our Services</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
