import { Layers, CreditCard, Server } from 'lucide-react';

export const services = [
  {
    icon: Layers,
    title: 'Custom Web Platforms',
    description:
      'Full-stack applications, client portals and internal tools built around how your business actually works.',
    tags: ['React', 'Node.js', 'SQL / MongoDB'],
  },
  {
    icon: CreditCard,
    title: 'Commerce & Payment Automation',
    description:
      'Online shops without SaaS commission, subscriptions and automated bookings, with advanced Stripe webhook integration.',
    tags: ['Stripe Webhooks', 'Subscriptions', 'Bookings'],
  },
  {
    icon: Server,
    title: 'Cloud Infrastructure & Speed',
    description:
      'Deployment on dedicated servers, secure video streaming, technical SEO and performance tuning that keeps pages fast.',
    tags: ['Hetzner VPS', 'Cloudflare', 'Technical SEO'],
  },
];
