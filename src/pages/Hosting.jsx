import React from 'react';
import '../CSS/DomainPage.css';
// Pictures 
import A2HostingLogo from '../assets/images/A2Hosting.png';
import KinstaLogo from '../assets/images/kinsta.png';
import GoDaddyLogo from '../assets/images/GoDaddy.png';
import ScalaHostingLogo from '../assets/images/ScalaHosting.png';

const plans = ['Shared', 'VPS', 'Dedicated', 'Cloud', 'WordPress'];

const hostingProviders = [
  {
    name: 'Bluehost',
    logo: 'https://www.bluehost.com/favicon.ico',
    description: 'Reliable hosting for beginners with integrated website solutions.',
    url: 'https://www.bluehost.com',
    pricing: { Shared: '$2.95/mo', VPS: '$19.99/mo', Dedicated: '$79.99/mo', Cloud: '$6.95/mo', WordPress: '$2.95/mo' },
  },
  {
    name: 'HostGator',
    logo: 'https://www.hostgator.com/favicon.ico',
    description: 'Scalable hosting solutions with excellent support.',
    url: 'https://www.hostgator.com',
    pricing: { Shared: '$2.75/mo', VPS: '$29.95/mo', Dedicated: '$89.98/mo', Cloud: '$4.95/mo', WordPress: '$5.95/mo' },
  },
  {
    name: 'SiteGround',
    logo: 'https://www.siteground.com/favicon.ico',
    description: 'High-performance hosting optimized for speed and security.',
    url: 'https://www.siteground.com',
    pricing: { Shared: '$3.99/mo', VPS: '$80/mo', Dedicated: '$269/mo', Cloud: '$100/mo', WordPress: '$3.99/mo' },
  },
  {
    name: 'A2 Hosting',
    logo: A2HostingLogo ,
    description: 'Turbo-powered hosting for high-speed websites.',
    url: 'https://www.a2hosting.com',
    pricing: { Shared: '$2.99/mo', VPS: '$25/mo', Dedicated: '$99.59/mo', Cloud: '$5/mo', WordPress: '$2.99/mo' },
  },
  {
    name: 'Hostinger',
    logo: 'https://www.hostinger.com/favicon.ico',
    description: 'Affordable hosting with reliable performance.',
    url: 'https://www.hostinger.com',
    pricing: { Shared: '$1.99/mo', VPS: '$3.95/mo', Dedicated: '$39.99/mo', Cloud: '$9.99/mo', WordPress: '$1.99/mo' },
  },
  {
    name: 'DreamHost',
    logo: 'https://www.dreamhost.com/favicon-32x32.png',
    description: 'Trusted hosting with unlimited bandwidth and storage.',
    url: 'https://www.dreamhost.com',
    pricing: { Shared: '$2.59/mo', VPS: '$10/mo', Dedicated: '$149/mo', Cloud: '$4.50/mo', WordPress: '$2.59/mo' },
  },
  {
    name: 'GreenGeeks',
    logo: 'https://www.greengeeks.com/favicon.ico',
    description: 'Eco-friendly hosting solutions with fast performance.',
    url: 'https://www.greengeeks.com',
    pricing: { Shared: '$2.95/mo', VPS: '$39.95/mo', Dedicated: '$169/mo', Cloud: '$5.95/mo', WordPress: '$2.95/mo' },
  },
  // Added 10 more hosting providers
  {
    name: 'InMotion Hosting',
    logo: 'https://www.inmotionhosting.com/favicon.ico',
    description: 'Reliable hosting with a focus on business websites.',
    url: 'https://www.inmotionhosting.com',
    pricing: { Shared: '$2.29/mo', VPS: '$29.99/mo', Dedicated: '$99.99/mo', Cloud: '$5.99/mo', WordPress: '$6.99/mo' },
  },
  {
    name: 'WP Engine',
    logo: 'https://wpengine.com/favicon.ico',
    description: 'Premium WordPress hosting for high-performance sites.',
    url: 'https://wpengine.com',
    pricing: { Shared: '$0/mo', VPS: '$0/mo', Dedicated: '$0/mo', Cloud: '$0/mo', WordPress: '$20/mo' },
  },
  {
    name: 'Kinsta',
    logo: KinstaLogo ,
    description: 'Managed WordPress hosting with enterprise performance.',
    url: 'https://kinsta.com',
    pricing: { Shared: '$30/mo', VPS: '$0/mo', Dedicated: '$0/mo', Cloud: '$0/mo', WordPress: '$30/mo' },
  },
  {
    name: 'Liquid Web',
    logo: 'https://www.liquidweb.com/favicon.ico',
    description: 'High-end hosting with enterprise-grade support.',
    url: 'https://www.liquidweb.com',
    pricing: { Shared: '$0/mo', VPS: '$59/mo', Dedicated: '$199/mo', Cloud: '$79/mo', WordPress: '$39/mo' },
  },
  {
    name: 'Namecheap Hosting',
    logo: 'https://www.namecheap.com/favicon.ico',
    description: 'Budget-friendly hosting with free domain included.',
    url: 'https://www.namecheap.com/hosting/',
    pricing: { Shared: '$1.58/mo', VPS: '$9.88/mo', Dedicated: '$40.88/mo', Cloud: '$9.88/mo', WordPress: '$1.58/mo' },
  },
 {
  name: 'GoDaddy Hosting',
  logo: GoDaddyLogo,
  description: 'All-in-one hosting solutions with global support.',
  url: 'https://www.godaddy.com/hosting',
  pricing: { Shared: '$5.99/mo', VPS: '$29.99/mo', Dedicated: '$89.99/mo', Cloud: '$4.99/mo', WordPress: '$6.99/mo' },
},
  {
    name: 'IONOS',
    logo: 'https://www.ionos.com/favicon.ico',
    description: 'Reliable hosting with a focus on security and scalability.',
    url: 'https://www.ionos.com',
    pricing: { Shared: '$1/mo', VPS: '$2/mo', Dedicated: '$40/mo', Cloud: '$4/mo', WordPress: '$1/mo' },
  },
  {
    name: 'Scala Hosting',
    logo: ScalaHostingLogo,
    description: 'Managed cloud VPS hosting with advanced security.',
    url: 'https://www.scalahosting.com',
    pricing: { Shared: '$3.95/mo', VPS: '$9.95/mo', Dedicated: '$49.95/mo', Cloud: '$5.95/mo', WordPress: '$3.95/mo' },
  },
];

export default function Hosting() {
  return (
    <div className="domain-page">
      <h1>Top Hosting Providers</h1>
      <div className="registrar-list">
        {hostingProviders.map((provider, index) => (
          <div key={index} className="registrar-card">
            <img src={provider.logo} alt={provider.name} className="registrar-logo" />
            <h2>{provider.name}</h2>
            <p>{provider.description}</p>
            <div className="pricing">
              {plans.map((plan, i) => (
                <p key={i}>
                  <strong>{plan}:</strong> {provider.pricing?.[plan] || 'Contact for pricing'}
                </p>
              ))}
            </div>
            <a
              href={provider.url}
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
