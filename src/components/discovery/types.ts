export type QuestionCategory = 'Business' | 'Product' | 'Technical' | 'Commercial';

export interface DiscoveryQuestion {
  id: string;
  category: QuestionCategory;
  question: string;
  placeholder?: string;
  type: 'text' | 'textarea' | 'select';
  options?: string[]; // for select
}

export type DiscoveryAnswers = Record<string, string>;

export const DISCOVERY_QUESTIONS: DiscoveryQuestion[] = [
  // Business
  { id: 'biz_goal', category: 'Business', question: 'What is the business goal?', type: 'textarea', placeholder: 'e.g., Increase recurring revenue by offering a self-serve tier.' },
  { id: 'biz_problem', category: 'Business', question: 'What problem does the product solve?', type: 'textarea' },
  { id: 'biz_buyer', category: 'Business', question: 'Who is the buyer?', type: 'text' },
  { id: 'biz_user', category: 'Business', question: 'Who is the end user?', type: 'text' },
  { id: 'biz_success', category: 'Business', question: 'What outcome defines success?', type: 'textarea' },
  
  // Product
  { id: 'prod_actions', category: 'Product', question: 'What are the main user actions?', type: 'textarea', placeholder: 'e.g., Users log in, upload a CSV, and view a dashboard.' },
  { id: 'prod_launch', category: 'Product', question: 'What features are required for launch?', type: 'textarea' },
  { id: 'prod_v2', category: 'Product', question: 'What can wait until later?', type: 'textarea' },
  { id: 'prod_replace', category: 'Product', question: 'What existing systems must be replaced?', type: 'text' },
  { id: 'prod_integrate', category: 'Product', question: 'What existing systems must be integrated?', type: 'text' },
  
  // Technical
  { id: 'tech_codebase', category: 'Technical', question: 'Is there an existing codebase?', type: 'select', options: ['No, start from scratch', 'Yes, needs refactoring', 'Yes, stable'] },
  { id: 'tech_hosting', category: 'Technical', question: 'Is there existing hosting?', type: 'text' },
  { id: 'tech_apis', category: 'Technical', question: 'Are there existing APIs?', type: 'text' },
  { id: 'tech_compliance', category: 'Technical', question: 'Are there compliance requirements?', type: 'text', placeholder: 'e.g., HIPAA, SOC2, GDPR' },
  { id: 'tech_traffic', category: 'Technical', question: 'Are there expected traffic levels?', type: 'text' },
  
  // Commercial
  { id: 'com_launch', category: 'Commercial', question: 'Desired launch date', type: 'text' },
  { id: 'com_budget', category: 'Commercial', question: 'Budget range', type: 'text' },
  { id: 'com_decision', category: 'Commercial', question: 'Decision makers', type: 'text' },
  { id: 'com_approval', category: 'Commercial', question: 'Approval process', type: 'text' },
  { id: 'com_payment', category: 'Commercial', question: 'Payment preferences', type: 'text' },
];
