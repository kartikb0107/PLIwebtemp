import Header from "@/components/Header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import OptimizedImage from "@/components/OptimizedImage";
import { Cpu, Smartphone, Globe, Database, Shield, Cloud, ArrowRight, Mail, Phone } from "lucide-react";

const offerings = [
  {
    title: "Customised Hardware (IoT)",
    icon: Cpu,
    description:
      "Purpose-built IoT devices and gateways for field data capture, tracking, and automation. Rugged, secure, and certified for industry use.",
  },
  {
    title: "Customised Software",
    icon: Smartphone,
    description:
      "End-to-end software tailored to your workflows with mobile, web and desktop interfaces. Modern UX, secure auth and offline-first capabilities.",
  },
  {
    title: "Integrations (SAP, Tally, IoT)",
    icon: Globe,
    description:
      "Seamless integration with enterprise systems and devices to unify data and automate processes across your stack.",
  },
  {
    title: "Cloud & Scalability",
    icon: Cloud,
    description: "Cloud-native architectures for reliability and scale with real-time sync and secure APIs.",
  },
  {
    title: "Data & Analytics",
    icon: Database,
    description: "Structured pipelines and dashboards that turn operational data into actionable insights.",
  },
  {
    title: "Security & Compliance",
    icon: Shield,
    description: "Enterprise-grade security, role-based access and audit-ready practices for regulated environments.",
  },
];

export default function Services() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-brand-50">
      <Header />

      <main className="pt-28">
        {/* HERO */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center -mt-14">
            <div className="lg:col-span-6">
              <h1 className="text-[60px] leading-[60px] font-extrabold text-enterprise-900">
                Smart, Practical & Customised Solutions
              </h1>
              <p className="mt-6 text-[18px] leading-7 text-enterprise-600 max-w-2xl">
                PLI provides cost-effective customised solutions based on your needs. We deliver tailored hardware (IoT) and software with modern mobile, web and desktop interfaces. Our team integrates systems with SAP, Tally and field devices to create unified, automated workflows.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <Button
                  onClick={() => (window as any).triggerInquiryModal?.()}
                  className="inline-flex items-center gap-2 bg-brand-500 hover:bg-brand-600 text-white shadow-md"
                >
                  Get a consultation
                  <ArrowRight className="w-4 h-4" />
                </Button>

                <a href="mailto:info@portlinksindia.com" className="inline-flex items-center text-enterprise-700 hover:text-brand-600">
                  <Mail className="w-4 h-4 mr-2 text-brand-500" /> info@portlinksindia.com
                </a>
              </div>

              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-brand-100 text-brand-600 rounded-lg flex items-center justify-center shadow-sm">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm text-enterprise-600">Talk to sales</p>
                    <a href="tel:+911234567890" className="font-medium text-enterprise-900 hover:text-brand-600">+91 12345 67890</a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-electric-50 text-electric-600 rounded-lg flex items-center justify-center shadow-sm">
                    <ArrowRight className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm text-enterprise-600">Request demo</p>
                    <button onClick={() => (window as any).triggerInquiryModal?.()} className="text-medium text-brand-600 hover:underline">Book a slot</button>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 flex items-center justify-center">
              <div className="w-full max-w-md lg:max-w-lg bg-gradient-to-br from-brand-50 to-cyber-50 rounded-3xl p-6 shadow-xl transform hover:scale-102 transition-transform">
                <OptimizedImage
                  src="/placeholder.svg"
                  alt="Services illustration"
                  width={640}
                  height={420}
                  className="rounded-xl"
                />
                <div className="mt-4 text-sm text-enterprise-600">Tailored solutions across hardware, software and integrations.</div>
              </div>
            </div>
          </div>
        </section>

        {/* OFFERINGS */}
        <section className="mt-16 pb-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-10">
              <h2 className="text-2xl font-bold text-enterprise-900">What we offer</h2>
              <p className="mt-2 text-enterprise-600">Modular services so you can pick what fits your business — or get an end-to-end delivery from us.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {offerings.map((o) => (
                <Card key={o.title} className="border-0 bg-white shadow-lg hover:shadow-2xl transition-shadow transform hover:-translate-y-1">
                  <CardHeader className="pb-2">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-brand-100 to-cyber-100 flex items-center justify-center text-brand-600 shadow">
                        <o.icon className="w-6 h-6" />
                      </div>
                      <CardTitle className="text-lg font-semibold text-enterprise-900">{o.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="text-enterprise-600">
                    <p>{o.description}</p>
                    <div className="mt-4">
                      <button className="inline-flex items-center gap-2 text-brand-600 hover:underline" onClick={() => (window as any).triggerInquiryModal?.()}>Learn more <ArrowRight className="w-4 h-4" /></button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-gradient-to-r from-brand-500 to-cyber-500 py-12">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-white">
              <h3 className="text-xl font-bold">Ready to transform your operations?</h3>
              <p className="mt-2 opacity-90">Talk to our experts for a tailored plan and pilot.</p>
            </div>
            <div className="flex items-center gap-3">
              <Button onClick={() => (window as any).triggerInquiryModal?.()} className="bg-white text-brand-600">Enquire Now</Button>
              <a href="tel:+911234567890" className="text-white inline-flex items-center gap-2"> <Phone className="w-4 h-4" /> +91 12345 67890</a>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
