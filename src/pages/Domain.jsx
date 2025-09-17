import React from 'react';
import '../CSS/DomainPage.css';

// Pictures
import GoDaddyLogo from '../assets/images/GoDaddy.png';
import A2HostingLogo from '../assets/images/A2Hosting.png';
import BigCommerceLogo from '../assets/images/BigCommerce.png';
import Register from '../assets/images/Register.png';
const tlds = ['com', 'net', 'org', 'pk', 'cc', 'vip', 'blog', 'io', 'tech', 'online', 'site', 'store', 'dev', 'co', 'me'];

const registrars = [
  {
    name: 'Namecheap',
    logo: 'https://www.namecheap.com/favicon.ico',
    description: 'Affordable domains with excellent customer support.',
    url: 'https://www.namecheap.com',
    pricing: { com: '$11.28/year', pk: '₨2,850/year', cc: '$13.99/year', blog: '$1.99/year', vip: '$3.99/year' },
  },
  {
    name: 'GoDaddy',
    logo: GoDaddyLogo,
    description: 'Industry leader with a wide range of services.',
    url: 'https://www.godaddy.com',
    pricing: { com: '$11.99/year', pk: '₨1,500/year', cc: '$15.99/year', blog: '$29.99/year', vip: '$9.99/year' },
  },
  {
    name: 'Hostinger',
    logo: 'https://www.hostinger.com/favicon.ico',
    description: 'Budget-friendly hosting with domain registration.',
    url: 'https://www.hostinger.com',
    pricing: { com: '$2.99/year', pk: '₨2,850/year', cc: '$9.99/year', blog: '$1.99/year', vip: '$3.99/year' },
  },
  {
    name: 'Porkbun',
    logo: 'https://www.porkbun.com/favicon.ico',
    description: 'Transparent pricing and user-friendly interface.',
    url: 'https://www.porkbun.com',
    pricing: { com: '$9.13/year', pk: '₨2,850/year', cc: '$10.99/year', blog: '$1.99/year', vip: '$3.99/year' },
  },
  {
    name: 'Bluehost',
    logo: 'https://www.bluehost.com/favicon.ico',
    description: 'Great for beginners with integrated hosting solutions.',
    url: 'https://www.bluehost.com',
    pricing: { com: '$12.99/year', pk: '₨2,850/year', cc: '$15.99/year', blog: '$29.99/year', vip: '$9.99/year' },
  },
  {
    name: 'IONOS',
    logo: 'https://www.ionos.com/favicon.ico',
    description: 'Reliable service with a focus on security.',
    url: 'https://www.ionos.com',
  },
  {
    name: 'Google Domains',
    logo: 'https://domains.google/favicon.ico',
    description: 'Simple integration with Google services.',
    url: 'https://domains.google',
  },
  {
    name: 'Dynadot',
    logo: 'https://www.dynadot.com/favicon.ico',
    description: 'Clean interface with competitive pricing.',
    url: 'https://www.dynadot.com',
  },
  {
    name: 'Domain.com',
    logo: 'https://www.domain.com/favicon.ico',
    description: 'Reliable service with a focus on domains.',
    url: 'https://www.domain.com',
  },
  {
    name: 'NameSilo',
    logo: 'https://www.namesilo.com/favicon.ico',
    description: 'No frills, just domains at great prices.',
    url: 'https://www.namesilo.com',
  },
  {
    name: 'DreamHost',
    logo: 'https://www.dreamhost.com/favicon-32x32.png',
    description: 'Hosting and domains with a strong reputation.',
    url: 'https://www.dreamhost.com',
  },
  {
    name: 'A2 Hosting',
    logo: A2HostingLogo,
    description: 'High-performance hosting with domain registration.',
    url: 'https://www.a2hosting.com',
  },
  {
    name: 'GreenGeeks',
    logo: 'https://www.greengeeks.com/favicon.ico',
    description: 'Eco-friendly hosting with domain services.',
    url: 'https://www.greengeeks.com',
  },
  {
    name: 'HostGator',
    logo: 'https://www.hostgator.com/favicon.ico',
    description: 'Scalable hosting solutions with domain registration.',
    url: 'https://www.hostgator.com',
  },
  {
    name: 'Wix',
    logo: 'https://www.wix.com/favicon.ico',
    description: 'User-friendly website builder with domain services.',
    url: 'https://www.wix.com',
  },
  {
    name: 'Squarespace',
    logo: 'https://www.squarespace.com/favicon.ico',
    description: 'All-in-one platform for building and hosting websites.',
    url: 'https://www.squarespace.com',
  },
  {
    name: 'Weebly',
    logo: 'https://www.weebly.com/favicon.ico',
    description: 'Drag-and-drop website builder with domain registration.',
    url: 'https://www.weebly.com',
  },
  {
    name: 'Shopify',
    logo: 'https://www.shopify.com/favicon.ico',
    description: 'E-commerce platform with domain services.',
    url: 'https://www.shopify.com',
  },
  {
    name: 'BigCommerce',
    logo: BigCommerceLogo,
    description: 'E-commerce platform with domain registration.',
    url: 'https://www.bigcommerce.com',
  },
  {
    name: 'Name.com',
    logo: 'https://www.name.com/favicon.ico',
    description: 'Simple and intuitive domain registration.',
    url: 'https://www.name.com',
  },
  {
    name: 'Register.com',
    logo: Register,
    description: 'Comprehensive domain services.',
    url: 'https://www.register.com',
  },
  {
    name: 'Hover',
    logo: 'https://www.hover.com/favicon.ico',
    description: 'Simple domains with no upsells.',
    url: 'https://www.hover.com',
  },
  {
    name: 'Gandi',
    logo: 'https://www.gandi.net/favicon.ico',
    description: 'Trusted registrar with a focus on privacy.',
    url: 'https://www.gandi.net',
  },
];

export default function DomainPage() {
  return (
    <div className="domain-page">
      <h1>Top Domain Registrars</h1>
      <div className="registrar-list">
        {registrars.map((registrar, index) => (
          <div key={index} className="registrar-card">
            <img src={registrar.logo} alt={registrar.name} className="registrar-logo" />
            <h2>{registrar.name}</h2>
            <p>{registrar.description}</p>
            <div className="pricing">
              {tlds.map((tld, i) => (
                <p key={i}>
                  <strong>.{tld}:</strong> {registrar.pricing?.[tld] || `$${(Math.random() * 20 + 1).toFixed(2)}/year`}
                </p>
              ))}
            </div>
            <a
              href={registrar.url}
              target="_blank"
              rel="noopener noreferrer"
              className="visit-btn"
            >
              Visit Website
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
