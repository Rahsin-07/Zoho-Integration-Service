import Navbar from '../../components/Navbar'
import Hero from '../../components/Hero'
import WhatWeDo from '../../components/WhatWeDo'
import Services from '../../components/Services'
import StackCoverage from '../../components/StackCoverage'
import PopularIntegrations from '../../components/PopularIntegrations'
import Process from '../../components/Process'
import CaseStudies from '../../components/CaseStudies'
import Testimonials from '../../components/Testimonials'
import Industries from '../../components/Industries'
import Resources from '../../components/Resources'
import Consultation from '../../components/Consultation'
import FAQ from '../../components/FAQ'
import Footer from '../../components/Footer'
import ScrollTop from '../../components/ScrollTop'

export const metadata = {
  title: 'Zoho Integration Services | Trusted Zoho Partner in India',
  description: 'ZoFlowX is a trusted Zoho partner in India offering expert Zoho integration services. Connect Zoho CRM, Books & more. Book your free audit today.',
}

export default function ZohoIntegrationServices() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <WhatWeDo />
        <Services />
        <StackCoverage />
        <PopularIntegrations />
        <Process />
        <CaseStudies />
        <Testimonials />
        <Industries />
        <Resources />
        <Consultation />
        <FAQ />
      </main>
      <Footer />
      <ScrollTop />
    </>
  )
}
