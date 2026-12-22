import { Link } from 'react-router-dom'
import './Services.css'

const services = [
  {
    id: 'indirect-tax-gst',
    name: 'Indirect Tax & GST',
    icon: '📊',
    description: 'Complete GST registration, filing, and compliance services.',
  },
  {
    id: 'direct-tax',
    name: 'Direct Tax',
    icon: '📈',
    description: 'Income tax return filing, tax planning, and assessment support.',
  },
  {
    id: 'audit-assurance',
    name: 'Audit & Assurance',
    icon: '🔍',
    description: 'Statutory audit, tax audit, and internal audit services.',
  },
  {
    id: 'startup-business',
    name: 'Startup & Business Setup',
    icon: '🚀',
    description: 'Company incorporation, business registration, and startup support.',
  },
  {
    id: 'virtual-cfo',
    name: 'Virtual CFO & Outsourcing',
    icon: '💼',
    description: 'Financial management, bookkeeping, and CFO advisory services.',
  },
  {
    id: 'international-fema',
    name: 'International & FEMA',
    icon: '🌍',
    description: 'FEMA compliance, international taxation, and foreign remittances.',
  },
]

function Services() {
  return (
    <div className="services-page">
      <section className="services-hero">
        <h1>Our Services</h1>
        <p>Comprehensive financial and compliance solutions for your business</p>
      </section>

      <section className="services-list">
        <div className="services-container">
          {services.map((service) => (
            <Link
              key={service.id}
              to={`/services/${service.id}`}
              className="service-card"
            >
              <span className="service-icon">{service.icon}</span>
              <h3>{service.name}</h3>
              <p>{service.description}</p>
              <span className="service-arrow">→</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}

export default Services
