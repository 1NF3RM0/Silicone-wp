export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  company: string;
  verified: boolean;
}

export interface CaseStudy {
  id: string;
  title: string;
  client: string;
  industry: string;
  complexity: 'SME' | 'Startup' | 'Enterprise';
  problem: string;
  approach: 'AI' | 'Hand-coded' | 'Hybrid';
  stack: string[];
  outcomes: string;
  performanceGains: {
    metric: string;
    value: string;
  }[];
  costTimeReduction: {
    metric: string;
    value: string;
  }[];
  testimonial: Testimonial;
}

export const caseStudies: CaseStudy[] = [
  {
    id: '1',
    title: 'Streamlining Operations for a Growing E-commerce Startup',
    client: 'GourmetBox',
    industry: 'E-commerce',
    complexity: 'Startup',
    problem: 'GourmetBox, a rapidly growing startup delivering artisanal food products, was struggling with inventory management and order fulfillment. Their manual processes were error-prone and couldn\'t keep up with the increasing sales volume, leading to shipping delays and customer dissatisfaction.',
    approach: 'Hybrid',
    stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Vercel', 'Custom AI Inventory Prediction Model'],
    outcomes: 'We developed a custom inventory management system with an AI-powered prediction model. This system automated order processing, optimized stock levels, and provided accurate demand forecasting.',
    performanceGains: [
      { metric: 'Order Processing Time', value: '90% Reduction' },
      { metric: 'Inventory Accuracy', value: '99.5% Accuracy' },
      { metric: 'Stockouts', value: '80% Decrease' },
    ],
    costTimeReduction: [
      { metric: 'Manual Labor', value: '25 hours/week saved' },
      { metric: 'Shipping Errors', value: '60% Reduction' },
    ],
    testimonial: {
      quote: 'The new system is a game-changer. We can finally focus on growth instead of getting bogged down by logistics. Our customers are happier, and our team is more efficient.',
      author: 'Jane Doe',
      role: 'CEO',
      company: 'GourmetBox',
      verified: true,
    },
  },
  {
    id: '2',
    title: 'Modernizing Legacy Systems for a Mid-Sized Manufacturing Firm',
    client: 'Precision Parts Inc.',
    industry: 'Manufacturing',
    complexity: 'SME',
    problem: 'Precision Parts Inc., a well-established SME, was hampered by an outdated and fragmented software ecosystem. Their legacy systems were difficult to maintain, lacked integration, and couldn\'t provide real-time data for decision-making.',
    approach: 'Hand-coded',
    stack: ['React', '.NET Core', 'Azure SQL', 'Power BI'],
    outcomes: 'We engineered a modern, unified platform to replace their legacy applications. The new system provides a centralized database, streamlined workflows, and real-time analytics dashboards.',
    performanceGains: [
      { metric: 'Data Accessibility', value: 'Real-time' },
      { metric: 'Reporting Time', value: '95% Faster' },
      { metric: 'System Downtime', value: '75% Reduction' },
    ],
    costTimeReduction: [
      { metric: 'IT Maintenance Costs', value: '40% Reduction' },
      { metric: 'Manual Data Entry', value: '15 hours/week saved' },
    ],
    testimonial: {
      quote: 'We were stuck in the past. The new platform has brought us into the modern era, giving us the insights we need to stay competitive. The transition was seamless.',
      author: 'John Smith',
      role: 'COO',
      company: 'Precision Parts Inc.',
      verified: true,
    },
  },
  {
    id: '3',
    title: 'Enterprise-Scale AI Transformation for a Financial Services Giant',
    client: 'Global Finance Corp',
    industry: 'Finance',
    complexity: 'Enterprise',
    problem: 'Global Finance Corp, a leading enterprise in the financial sector, needed to automate their fraud detection processes. Their existing rule-based systems were failing to detect sophisticated fraudulent activities, leading to significant financial losses.',
    approach: 'AI',
    stack: ['Python', 'TensorFlow', 'Kubernetes', 'AWS S3', 'Snowflake'],
    outcomes: 'We designed and deployed a scalable, real-time fraud detection engine powered by deep learning. The model continuously learns from new data to identify and flag suspicious transactions with high accuracy.',
    performanceGains: [
      { metric: 'Fraud Detection Rate', value: '99.8% Accuracy' },
      { metric: 'False Positives', value: '60% Reduction' },
      { metric: 'Detection Time', value: 'Sub-second' },
    ],
    costTimeReduction: [
      { metric: 'Fraud-related Losses', value: '$15M/year saved' },
      { metric: 'Manual Review Effort', value: '80% Reduction' },
    ],
    testimonial: {
      quote: 'The AI-powered fraud detection system has exceeded all our expectations. It\'s a critical component of our risk management strategy and has already saved us millions.',
      author: 'Emily White',
      role: 'CTO',
      company: 'Global Finance Corp',
      verified: true,
    },
  },
];
