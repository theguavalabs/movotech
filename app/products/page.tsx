import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import {
  ArrowRight,
  CheckCircle,
  Settings,
  Building2,
  ShoppingCart,
  Factory,
  Truck,
  Package,
  Zap,
  Shield,
  Clock,
} from "lucide-react"

export default function ProductsPage() {
  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary to-secondary text-primary-foreground py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-balance">Our Products</h1>
          <p className="text-xl text-primary-foreground/90 max-w-3xl mx-auto leading-relaxed">
            Advanced automation systems from Sweden, proven globally and tailored for Pakistani industries
          </p>
        </div>
      </section>

      {/* Product Categories Overview */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Three Core Product Lines</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Comprehensive automation solutions for hospitals, retail, manufacturing, and logistics
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 group">
              <CardContent className="p-8 text-center">
                <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-primary/20 transition-colors">
                  <Settings className="h-10 w-10 text-primary" />
                </div>
                <h3 className="text-2xl font-semibold mb-4">Pneumatic Tube Systems</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  Fast, secure transport for hospitals, retail, and industries since the 1960s
                </p>
                <Button
                  asChild
                  variant="outline"
                  className="group-hover:bg-primary group-hover:text-primary-foreground bg-transparent"
                >
                  <Link href="#pneumatic">Explore Systems</Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 group">
              <CardContent className="p-8 text-center">
                <div className="w-20 h-20 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-secondary/20 transition-colors">
                  <Truck className="h-10 w-10 text-secondary" />
                </div>
                <h3 className="text-2xl font-semibold mb-4">Conveyor Systems</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  Efficient material handling for lightweight goods and heavy pallets
                </p>
                <Button
                  asChild
                  variant="outline"
                  className="group-hover:bg-secondary group-hover:text-secondary-foreground bg-transparent"
                >
                  <Link href="#conveyor">Explore Systems</Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 group">
              <CardContent className="p-8 text-center">
                <div className="w-20 h-20 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-accent/20 transition-colors">
                  <Package className="h-10 w-10 text-accent" />
                </div>
                <h3 className="text-2xl font-semibold mb-4">Gantry Robots</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  Versatile automated material handling and palletizing solutions
                </p>
                <Button
                  asChild
                  variant="outline"
                  className="group-hover:bg-accent group-hover:text-accent-foreground bg-transparent"
                >
                  <Link href="#gantry">Explore Systems</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Pneumatic Tube Systems */}
      <section id="pneumatic" className="py-16 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-primary text-primary-foreground">Since 1960s</Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Pneumatic Tube Systems</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              State-of-the-art pneumatic tube systems that enhance efficiency in hospitals and industries while ensuring
              secure cash handling in retail environments.
            </p>
          </div>

          {/* Hospital Systems */}
          <div className="mb-16">
            <div className="flex items-center mb-8">
              <Building2 className="h-8 w-8 text-primary mr-3" />
              <h3 className="text-2xl font-bold">Hospital Solutions</h3>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center mb-8">
              <div>
                <h4 className="text-xl font-semibold mb-4">MVXMedic Pneumatic Tube System</h4>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Efficient logistics are essential for modern healthcare. Hospitals face constant pressure to deliver
                  faster, safer, and more cost-effective services. Our MVXMedic PTS automates the transport of samples,
                  medicines, and small packages, saving time, cutting costs, and improving overall hospital efficiency.
                </p>
                <div className="space-y-2 mb-6">
                  <div className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2 flex-shrink-0" />
                    <span className="text-sm">Available in 110mm and 160mm tube diameters</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2 flex-shrink-0" />
                    <span className="text-sm">Flexible configurations with multiple stations</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2 flex-shrink-0" />
                    <span className="text-sm">User-friendly interface with clear monitoring</span>
                  </div>
                </div>
              </div>

              <Card className="border-0 shadow-lg">
                <CardContent className="p-6">
                  <h5 className="font-semibold mb-4 text-primary">Key Benefits</h5>
                  <ul className="space-y-3">
                    <li className="flex items-start">
                      <Zap className="h-4 w-4 text-primary mr-2 mt-0.5 flex-shrink-0" />
                      <span className="text-sm">Fast, hygienic, and secure transport</span>
                    </li>
                    <li className="flex items-start">
                      <Shield className="h-4 w-4 text-primary mr-2 mt-0.5 flex-shrink-0" />
                      <span className="text-sm">Cost-effective and scalable design</span>
                    </li>
                    <li className="flex items-start">
                      <Clock className="h-4 w-4 text-primary mr-2 mt-0.5 flex-shrink-0" />
                      <span className="text-sm">Reliable operation with low maintenance costs</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Retail Systems */}
          <div className="mb-16">
            <div className="flex items-center mb-8">
              <ShoppingCart className="h-8 w-8 text-secondary mr-3" />
              <h3 className="text-2xl font-bold">Retail Solutions</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Cashtronic MVX Two-Way */}
              <Card className="border-0 shadow-lg">
                <CardContent className="p-6">
                  <Badge className="mb-3 bg-secondary text-secondary-foreground">Two-Way System</Badge>
                  <h4 className="text-lg font-semibold mb-3">Cashtronic® MVX Two-Way</h4>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                    Designed to transport cash and valuables both from checkout to the cash office and back, offering
                    unmatched flexibility and safety.
                  </p>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-center">
                      <CheckCircle className="h-3 w-3 text-secondary mr-2 flex-shrink-0" />
                      <span>Flexible integration with multiple station types</span>
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="h-3 w-3 text-secondary mr-2 flex-shrink-0" />
                      <span>CE certified and SP tested</span>
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="h-3 w-3 text-secondary mr-2 flex-shrink-0" />
                      <span>Easy to upgrade and scale</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              {/* Cashtronic MVX One-Way */}
              <Card className="border-0 shadow-lg">
                <CardContent className="p-6">
                  <Badge className="mb-3 bg-accent text-accent-foreground">One-Way System</Badge>
                  <h4 className="text-lg font-semibold mb-3">Cashtronic® MVX One-Way</h4>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                    Transports cash and valuables directly from checkout lines to the cash office. Popular among
                    European retailers for its simplicity and reliability.
                  </p>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-center">
                      <CheckCircle className="h-3 w-3 text-accent mr-2 flex-shrink-0" />
                      <span>Fast, secure, and hygienic transport</span>
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="h-3 w-3 text-accent mr-2 flex-shrink-0" />
                      <span>Works with various station types</span>
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="h-3 w-3 text-accent mr-2 flex-shrink-0" />
                      <span>Cost-effective and easy to expand</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>

            {/* Point-to-Point Systems */}
            <Card className="border-0 shadow-lg mt-8">
              <CardContent className="p-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-center">
                  <div>
                    <Badge className="mb-3 bg-primary text-primary-foreground">Point-to-Point</Badge>
                    <h4 className="text-lg font-semibold mb-3">Cashtronic® 02 Systems</h4>
                    <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                      Simple, reliable, and cost-effective transport for businesses requiring secure transport between
                      two work zones. Ideal for gas stations, warehouses, production facilities, and offices.
                    </p>
                    <p className="text-sm font-medium mb-2">Available tube diameters:</p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      <Badge variant="outline">63mm</Badge>
                      <Badge variant="outline">90mm</Badge>
                      <Badge variant="outline">110mm</Badge>
                      <Badge variant="outline">160mm</Badge>
                      <Badge variant="outline">200mm</Badge>
                    </div>
                  </div>
                  <div>
                    <h5 className="font-semibold mb-3">Commonly Transported Items:</h5>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-center">
                        <CheckCircle className="h-3 w-3 text-primary mr-2 flex-shrink-0" />
                        <span>Cash and valuables</span>
                      </li>
                      <li className="flex items-center">
                        <CheckCircle className="h-3 w-3 text-primary mr-2 flex-shrink-0" />
                        <span>Medicines and documents</span>
                      </li>
                      <li className="flex items-center">
                        <CheckCircle className="h-3 w-3 text-primary mr-2 flex-shrink-0" />
                        <span>Spare parts and test samples</span>
                      </li>
                      <li className="flex items-center">
                        <CheckCircle className="h-3 w-3 text-primary mr-2 flex-shrink-0" />
                        <span>Small packages (even shoeboxes)</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Industrial Systems */}
          <div>
            <div className="flex items-center mb-8">
              <Factory className="h-8 w-8 text-accent mr-3" />
              <h3 className="text-2xl font-bold">Industrial & Office Solutions</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* MVX Systems */}
              <Card className="border-0 shadow-lg">
                <CardContent className="p-6">
                  <h4 className="text-lg font-semibold mb-3">MVX Pneumatic Tube Systems</h4>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                    Our most advanced pneumatic tube system, designed for complex transport requirements in large-scale
                    industrial operations.
                  </p>
                  <ul className="space-y-2 text-sm mb-4">
                    <li className="flex items-center">
                      <CheckCircle className="h-3 w-3 text-accent mr-2 flex-shrink-0" />
                      <span>Microprocessor-controlled and fully automatic</span>
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="h-3 w-3 text-accent mr-2 flex-shrink-0" />
                      <span>Real-time tracking via Main Control Unit</span>
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="h-3 w-3 text-accent mr-2 flex-shrink-0" />
                      <span>Tube diameters: Ø90mm to Ø200mm</span>
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="h-3 w-3 text-accent mr-2 flex-shrink-0" />
                      <span>Carrier load capacity: up to 10 kg</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              {/* 02 Point-to-Point */}
              <Card className="border-0 shadow-lg">
                <CardContent className="p-6">
                  <h4 className="text-lg font-semibold mb-3">02 Point-to-Point Systems</h4>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                    Simple, cost-effective system for direct transport between two locations. Perfect for businesses
                    needing secure, reliable internal transport.
                  </p>
                  <div className="mb-4">
                    <p className="text-sm font-medium mb-2">Common Applications:</p>
                    <ul className="space-y-1 text-sm">
                      <li>• Office ↔ Production</li>
                      <li>• Office ↔ Freight terminal</li>
                      <li>• Laboratory ↔ Sample collection</li>
                      <li>• Storage ↔ Sales</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Conveyor Systems */}
      <section id="conveyor" className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-secondary text-secondary-foreground">Material Handling</Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Conveyor Systems</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              World-class conveyor systems for both lightweight goods and heavy pallet handling, designed for
              manufacturing, warehousing, logistics, e-commerce, food processing, and recycling.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            {/* Lightweight Goods */}
            <Card className="border-0 shadow-lg">
              <CardContent className="p-8">
                <h3 className="text-2xl font-semibold mb-4">Lightweight Goods Conveyors</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Designed for parcels, boxes, trays, and similar items up to 100 kg/m. Ideal for distribution centers,
                  production lines, packing areas, and sorting facilities.
                </p>

                <h4 className="font-semibold mb-3">Product Range:</h4>
                <ul className="space-y-2 mb-6">
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-secondary mr-2 flex-shrink-0" />
                    <span className="text-sm">Belt conveyors</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-secondary mr-2 flex-shrink-0" />
                    <span className="text-sm">Roller conveyors (powered or unpowered)</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-secondary mr-2 flex-shrink-0" />
                    <span className="text-sm">Modular belt conveyors</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-secondary mr-2 flex-shrink-0" />
                    <span className="text-sm">Timing belt conveyors</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-secondary mr-2 flex-shrink-0" />
                    <span className="text-sm">Vertical conveyors</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-secondary mr-2 flex-shrink-0" />
                    <span className="text-sm">Transfer units and pushers</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Heavy Goods */}
            <Card className="border-0 shadow-lg">
              <CardContent className="p-8">
                <h3 className="text-2xl font-semibold mb-4">Pallet & Heavy Goods Conveyors</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Advanced pallet handling conveyor systems with over five decades of proven expertise. Designed for
                  standardized pallets (EUR and others) and can handle loads of up to 1000 kg/m.
                </p>

                <h4 className="font-semibold mb-3">Product Range:</h4>
                <ul className="space-y-2 mb-6">
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-accent mr-2 flex-shrink-0" />
                    <span className="text-sm">Roller conveyors</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-accent mr-2 flex-shrink-0" />
                    <span className="text-sm">Chain conveyors</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-accent mr-2 flex-shrink-0" />
                    <span className="text-sm">Modular belt conveyors</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-accent mr-2 flex-shrink-0" />
                    <span className="text-sm">Vertical conveyors</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-accent mr-2 flex-shrink-0" />
                    <span className="text-sm">Transfer cars and turntables</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-accent mr-2 flex-shrink-0" />
                    <span className="text-sm">Pallet stackers</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Specialized Components */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="border-0 shadow-lg">
              <CardContent className="p-6">
                <h4 className="font-semibold mb-3">Pallet Stackers</h4>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Designed for stacking and de-stacking empty pallets. Can be integrated into larger conveyor systems or
                  operate as standalone units.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardContent className="p-6">
                <h4 className="font-semibold mb-3">Transfer Cars</h4>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Transport pallets between conveyors that are not directly connected, keeping floor areas free for
                  truck transport or flexible workflows.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardContent className="p-6">
                <h4 className="font-semibold mb-3">Turntables</h4>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Redirect pallets between conveyors or change their transport orientation. Can be equipped with roller,
                  chain, or other conveyor types.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Gantry Robots */}
      <section id="gantry" className="py-16 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-accent text-accent-foreground">Automation</Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Gantry Robots</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Cost-effective and versatile solutions for automated material handling. Each system is tailored to meet
              specific customer needs and applications.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-semibold mb-6">Hanter IT Gantry Robot</h3>
              <p className="text-muted-foreground leading-relaxed mb-6">
                These gantry robots are widely used for palletizing, loading and unloading boxes, machine servicing, and
                other internal logistics tasks. With a proprietary robot profile developed by Hanter IT, the system
                offers exceptional flexibility.
              </p>

              <div className="space-y-4 mb-8">
                <div className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-accent mr-3 mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold mb-1">Customized Solutions</h4>
                    <p className="text-sm text-muted-foreground">
                      Each system tailored to specific customer needs and applications
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-accent mr-3 mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold mb-1">Flexible Gripping</h4>
                    <p className="text-sm text-muted-foreground">
                      Gripping device customized to suit the exact product being handled
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-accent mr-3 mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold mb-1">Proprietary Technology</h4>
                    <p className="text-sm text-muted-foreground">
                      Proprietary robot profile developed by Hanter IT for exceptional flexibility
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-accent mr-3 mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold mb-1">Cost-Effective</h4>
                    <p className="text-sm text-muted-foreground">
                      Smart choice for efficient and adaptable industrial automation
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <Card className="border-0 shadow-lg">
              <CardContent className="p-8">
                <h4 className="text-xl font-semibold mb-6 text-center">Common Applications</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center">
                    <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-3">
                      <Package className="h-6 w-6 text-accent" />
                    </div>
                    <h5 className="font-medium mb-1">Palletizing</h5>
                    <p className="text-xs text-muted-foreground">Automated stacking and organizing</p>
                  </div>

                  <div className="text-center">
                    <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-3">
                      <Truck className="h-6 w-6 text-accent" />
                    </div>
                    <h5 className="font-medium mb-1">Loading/Unloading</h5>
                    <p className="text-xs text-muted-foreground">Box and material handling</p>
                  </div>

                  <div className="text-center">
                    <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-3">
                      <Settings className="h-6 w-6 text-accent" />
                    </div>
                    <h5 className="font-medium mb-1">Machine Servicing</h5>
                    <p className="text-xs text-muted-foreground">Automated maintenance tasks</p>
                  </div>

                  <div className="text-center">
                    <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-3">
                      <Factory className="h-6 w-6 text-accent" />
                    </div>
                    <h5 className="font-medium mb-1">Internal Logistics</h5>
                    <p className="text-xs text-muted-foreground">Facility material movement</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-balance">Ready to Explore Our Solutions?</h2>
          <p className="text-xl mb-8 text-primary-foreground/90 leading-relaxed">
            Contact our experts to discuss which automation system is right for your specific needs and get a customized
            solution proposal.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-white text-primary hover:bg-white/90">
              <Link href="/contact">
                Get Product Consultation <ArrowRight className="ml-2 h-5 w-5" />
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
