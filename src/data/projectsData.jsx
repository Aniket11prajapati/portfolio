import React from 'react'

// All projects data
export const allProjects = [
  {
    id: 1,
    title: 'Laravel Wallet System',
    description: 'A comprehensive Laravel package for managing user balances, deposits, withdrawals, credits, debits, and refunds. Features transaction tracking, cache-based locks for concurrency safety, and easy integration with existing Laravel applications.',
    tech: ['Laravel', 'PHP', 'MySQL', 'Cache Locks', 'Composer Package'],
    image: '💳',
    links: {
      packagist: 'https://packagist.org/packages/aniket/laravel-wallet-system',
      github: 'https://github.com/Aniket11prajapati/laravel-wallet',
      demo: null
    },
    stats: {
      installs: '80+',
      stars: '5',
      version: 'v1.0.0'
    },
    featured: true,
    category: 'Package'
  },
  {
    id: 2,
    title: 'Fundsheet - Portfolio Management Platform',
    description: 'A comprehensive SaaS platform for PE & VC funds to track portfolio metrics, calculate fund KPIs (IRR, MOIC, DPI), automate LP reporting, manage exit planning, and streamline portfolio operations. Trusted by leading VC & PE funds worldwide.',
    tech: ['Laravel', 'MySQL', 'Livewire', 'Vue.js', 'SaaS', 'PHP'],
    image: '📊',
    links: {
      website: 'https://fundsheet.app/',
      demo: null
    },
    features: [
      'Portfolio Metrics Tracking',
      'Fund KPIs Calculation',
      'Automated LP Reporting',
      'Exit Planning & Waterfalls',
      'Collaborative Access Control'
    ],
    featured: true,
    category: 'SaaS'
  },
  {
    id: 3,
    title: 'Payout System API - Singhai Traders',
    description: (
      <>
        A comprehensive REST API payment system with multiple payment gateway integrations including <strong>HDFC</strong>, <strong>YES Bank</strong>, <strong>Easbuzz</strong>, <strong>Encash Payg</strong>, <strong>Neoforte</strong>, <strong>Lemon Pay</strong>, <strong>EKO</strong>, <strong>Easepay</strong>, and more. Features <strong>virtual wallet system</strong>, authentication, webhooks, IP whitelisting, bank transfers, UPI transfers, bulk transfers, transaction management, and real-time balance tracking.
      </>
    ),
    tech: ['Laravel', 'MySQL', 'REST API', 'Payment Gateways', 'Virtual Wallet', 'PHP'],
    image: '💸',
    links: {
      website: 'https://api.singhaitraders.in/api-docs',
      demo: null
    },
    features: [
      'Multiple Payment Gateway Integration',
      'Virtual Wallet System',
      'Bank & UPI Transfers',
      'Bulk Transfer Support',
      'Webhook Management',
      'IP Whitelisting & Security',
      'Real-time Balance Tracking',
      'Transaction History & Statements'
    ],
    featured: true,
    category: 'API'
  },
  {
    id: 4,
    title: 'iQuantsGraph - Stock Market App',
    description: (
      <>
        A comprehensive <strong>stock market mobile application</strong> with <strong>REST API backend</strong> and <strong>admin panel</strong>. Features include <strong>third-party API integrations</strong>, real-time stock data, portfolio management, financial advisory services, business valuation, due diligence, and comprehensive investment analytics. Built with <strong>Laravel</strong>, <strong>MySQL</strong>, and <strong>Vue.js</strong> for seamless user experience.
      </>
    ),
    tech: ['Laravel', 'MySQL', 'Vue.js', 'REST API', 'Mobile App', 'PHP'],
    image: '📈',
    links: {
      website: 'https://www.iquantsgraph.com/',
      playstore: 'https://play.google.com/store/apps/details?id=com.hackerkernel.quants.android&hl=en_IN',
      demo: null
    },
    features: [
      'REST API Development',
      'Third-party API Integration',
      'Admin Panel Management',
      'Real-time Stock Data',
      'Portfolio Management',
      'Financial Advisory Services',
      'Business Valuation Tools',
      'Due Diligence Features'
    ],
    featured: true,
    category: 'Mobile App'
  },
  {
    id: 5,
    title: 'Horsed - Equestrian Marketplace',
    description: (
      <>
        The UK's leading <strong>equestrian marketplace mobile application</strong> where users can buy and sell horse-related products. Built with <strong>Node.js</strong>, <strong>Express.js</strong>, and <strong>MySQL</strong> for the backend API, featuring <strong>Stripe payment gateway integration</strong>, comprehensive <strong>admin panel</strong>, real-time chat, advanced search filters, and secure transaction management. Designed for the equestrian community to easily buy, sell, and connect.
      </>
    ),
    tech: ['Node.js', 'Express.js', 'MySQL', 'Stripe', 'REST API', 'Admin Panel'],
    image: '🐴',
    links: {
      website: 'https://www.horsed.co.uk/',
      playstore: 'http://play.google.com/store/apps/details?id=com.horsed.app&hl=en_IN',
      demo: null
    },
    features: [
      'REST API Development',
      'Stripe Payment Integration',
      'Admin Panel Management',
      'Buy & Sell Marketplace',
      'Real-time Chat System',
      'Advanced Search & Filters',
      'Product Management',
      'Secure Transaction Handling'
    ],
    featured: true,
    category: 'Marketplace'
  },
  {
    id: 6,
    title: 'HelpToChoose - Product Comparison Platform',
    description: (
      <>
        A comprehensive <strong>product comparison platform</strong> that helps users find the best products through intelligent comparisons. Built with <strong>Laravel</strong> and <strong>MySQL</strong> for the main application, featuring <strong>Node.js</strong> for real-time data scraping. Enables users to compare televisions, AV receivers, soundbars, projectors, and more with expert recommendations and detailed product analysis.
      </>
    ),
    tech: ['Laravel', 'MySQL', 'Node.js', 'Web Scraping', 'Product Comparison', 'PHP'],
    image: '🛒',
    links: {
      website: 'https://helptochoose.com/',
      demo: null
    },
    features: [
      'Product Comparison Engine',
      'Real-time Data Scraping',
      'Expert Recommendations',
      'Multiple Product Categories',
      'Interactive Quiz System',
      'Product Reviews & Ratings',
      'Comparison Tools',
      'Data Analytics Dashboard'
    ],
    featured: true,
    category: 'E-commerce'
  }
]

// Get featured projects
export const getFeaturedProjects = () => allProjects.filter(project => project.featured)

// Get all projects
export const getAllProjects = () => allProjects

// Get projects by category
export const getProjectsByCategory = (category) => {
  if (category === 'All') return allProjects
  return allProjects.filter(project => project.category === category)
}

// Get unique categories
export const getCategories = () => {
  const categories = ['All', ...new Set(allProjects.map(project => project.category))]
  return categories
}

