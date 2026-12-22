import { useEffect, useState } from 'react'
import './ServiceDetail.css'

const servicesData = {
  'indirect-tax-gst': {
    name: 'Indirect Tax & GST',
    icon: '📊',
    description: 'Comprehensive GST registration, filing, and compliance services for your business.',
    details: [
      'GST Registration and Cancellation',
      'GST Return Filing (GSTR-1, GSTR-3B, GSTR-9)',
      'Input Tax Credit Reconciliation',
      'GST Annual Return Filing',
      'GST Audit and Assessment Support',
      'Reply to GST Notices',
      'GST Refund Claims',
      'Compliance Advisory',
    ],
    benefits: [
      'Timely filing and compliance',
      'Maximize input tax credit',
      'Avoid penalties and interest',
      'Expert handling of notices',
    ],
  },
  'direct-tax': {
    name: 'Direct Tax',
    icon: '📈',
    description: 'Complete income tax return filing, tax planning, and assessment support services.',
    details: [
      'Income Tax Return Filing (ITR-1 to ITR-7)',
      'Tax Planning and Advisory',
      'TDS Return Filing',
      'Response to Income Tax Notices',
      'Tax Assessment Support',
      'Advance Tax Calculation',
      'Capital Gains Tax Planning',
      'Tax Optimization Strategies',
    ],
    benefits: [
      'Minimize tax liability legally',
      'Expert tax planning',
      'Quick refund processing',
      'Professional notice handling',
    ],
  },
  'audit-assurance': {
    name: 'Audit & Assurance',
    icon: '🔍',
    description: 'Professional audit services including statutory, tax, and internal audits.',
    details: [
      'Statutory Audit as per Companies Act',
      'Tax Audit under Income Tax Act',
      'GST Audit',
      'Internal Audit',
      'Stock Audit',
      'Bank Audit',
      'Concurrent Audit',
      'Forensic Audit',
    ],
    benefits: [
      'Regulatory compliance',
      'Risk identification',
      'Financial transparency',
      'Stakeholder confidence',
    ],
  },
  'startup-business': {
    name: 'Startup & Business Setup',
    icon: '🚀',
    description: 'Complete company incorporation, business registration, and startup support services.',
    details: [
      'Private Limited Company Registration',
      'LLP Registration',
      'Partnership Firm Registration',
      'Sole Proprietorship Setup',
      'Startup India Registration',
      'MSME/Udyam Registration',
      'Import Export Code (IEC)',
      'Trademark Registration',
    ],
    benefits: [
      'Quick incorporation',
      'Complete documentation',
      'Government compliance',
      'Expert guidance',
    ],
  },
  'virtual-cfo': {
    name: 'Virtual CFO & Outsourcing',
    icon: '💼',
    description: 'Outsourced CFO services, financial management, and bookkeeping solutions.',
    details: [
      'Financial Planning & Analysis',
      'Budgeting and Forecasting',
      'Cash Flow Management',
      'Bookkeeping Services',
      'MIS Reporting',
      'Financial Statement Preparation',
      'Payroll Management',
      'Working Capital Management',
    ],
    benefits: [
      'Cost-effective CFO services',
      'Professional financial management',
      'Real-time reporting',
      'Strategic business insights',
    ],
  },
  'international-fema': {
    name: 'International & FEMA',
    icon: '🌍',
    description: 'FEMA compliance, international taxation, and foreign remittance services.',
    details: [
      'FEMA Compliance and Advisory',
      'Foreign Remittance Documentation',
      'RBI Reporting (FLA, FC-GPR, etc.)',
      'International Tax Planning',
      'Transfer Pricing Documentation',
      'Double Taxation Avoidance',
      'Foreign Investment Advisory',
      'NRI Tax Services',
    ],
    benefits: [
      'RBI compliance',
      'Cross-border taxation',
      'Expert international advisory',
      'Risk mitigation',
    ],
  },
}

function ServiceDetail() {
  const [serviceId, setServiceId] = useState('')
  const service = servicesData[serviceId]

  useEffect(() => {
    const hash = window.location.hash
    const id = hash.split('/').pop()
    setServiceId(id)

    const onHashChange = () => {
      const newHash = window.location.hash
      const newId = newHash.split('/').pop()
      setServiceId(newId)
    }

    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  if (!service) {
    return (
      <div className="service-detail">
        <div className="service-not-found">
          <h2>Service not found</h2>
          <a href="#/services" className="btn">Back to Services</a>
        </div>
      </div>
    )
  }

  return (
    <div className="service-detail">
      <section className="service-hero">
        <span className="service-hero-icon">{service.icon}</span>
        <h1>{service.name}</h1>
        <p>{service.description}</p>
        <a href="#contact" className="btn">Get Started</a>
      </section>

      <section className="service-content">
        <div className="service-section">
          <h2>What We Offer</h2>
          <ul className="service-list">
            {service.details.map((detail, index) => (
              <li key={index}>
                <span className="check-icon">✓</span>
                {detail}
              </li>
            ))}
          </ul>
        </div>

        <div className="service-section benefits">
          <h2>Key Benefits</h2>
          <div className="benefits-grid">
            {service.benefits.map((benefit, index) => (
              <div key={index} className="benefit-card">
                <span className="benefit-icon">★</span>
                <p>{benefit}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="service-cta">
          <h2>Ready to Get Started?</h2>
          <p>Contact us today to discuss your requirements</p>
          <div className="cta-buttons">
            <a href="#contact" className="btn solid">Book a Consultation</a>
            <a href="#/services" className="btn">View All Services</a>
          </div>
        </div>
      </section>
    </div>
  )
}

export default ServiceDetail
