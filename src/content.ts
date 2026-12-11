export interface NavItem {
  label: string;
  href: string;
}

export interface CapabilityItem {
  title: string;
  description: string;
}

export interface WorkflowStepItem {
  number: string;
  title: string;
  description: string;
}

export interface ExtractionModeItem {
  tag: string;
  title: string;
  subtitle: string;
  description: string;
  points: string[];
}

export interface UseCaseItem {
  title: string;
  description: string;
}

export interface TeamMemberItem {
  name: string;
  initials: string;
  role: string;
  department?: string;
  email: string;
}

export const navigation: NavItem[] = [
  { label: 'Capabilities', href: '#capabilities' },
  { label: 'Workflow', href: '#workflow' },
  { label: 'Performance', href: '#performance' },
  { label: 'Use cases', href: '#use-cases' },
  { label: 'Team', href: '#team' },
];

export const hero = {
  eyebrow: 'AUTOMOTIVE CLAIM OPERATIONS',
  headline: 'Claim verification, built around ',
  headlineHighlight: 'your business.',
  description:
    'A configurable platform for automotive businesses to extract document data, verify information, and apply claim rules across different brands and programmes.',
  primaryAction: {
    label: 'Explore capabilities',
    href: '#capabilities',
  },
  secondaryAction: {
    label: 'See the workflow',
    href: '#workflow',
  },
  assurances: [
    'Configurable by client',
    'OCR and LLM options',
    'API-enabled verification',
  ],
};

export const workflowPanel = {
  kicker: 'CLAIM PROCESSING',
  heading: 'One workflow. Configured to your process.',
  status: 'Workflow ready',
  stages: [
    { title: 'Documents received', detail: 'PDFs and supporting files' },
    { title: 'Fields extracted', detail: 'Client-defined document rules' },
    { title: 'Checks completed', detail: 'Rules and optional API checks' },
  ],
  footerTitle: 'Client-controlled configuration',
  footerDetail: 'Documents · Fields · Verification rules · Infrastructure',
};

export const capabilityStrip = [
  { title: 'Multi-brand ready', subtitle: 'Independent client configurations' },
  { title: 'Document-defined', subtitle: 'Choose the fields that matter' },
  { title: 'Integration-ready', subtitle: 'External verification providers' },
  { title: 'Configurable rules', subtitle: 'Workflows that fit your process' },
];

export const capabilities = {
  heading: {
    eyebrow: 'Platform capabilities',
    title: 'The controls to shape your verification process',
    description:
      'Configure what the system looks for, how information is extracted, which checks are applied, and how each client workflow is operated.',
  },
  items: [
    {
      title: 'Configurable document extraction',
      description:
        'Specify which documents to locate in a PDF and define the fields to extract from each document type.',
    },
    {
      title: 'Two extraction approaches',
      description:
        'Choose cost-efficient OCR for structured documents or LLM-based processing for more context-heavy material.',
    },
    {
      title: 'AWS infrastructure controls',
      description:
        'Configure the cloud resources behind your workflow, including compute fleets, storage buckets, and queue settings.',
    },
    {
      title: 'External verification providers',
      description:
        'Select supported API vendors and use their verification responses as part of the configured claim process.',
    },
    {
      title: 'Brand-independent workflows',
      description:
        'Adapt document requirements, field mappings, and validation steps to the processes of each automotive client.',
    },
    {
      title: 'Client-specific business rules',
      description:
        'Set claim conditions, validation logic, exception handling, and the rules used to evaluate eligibility.',
    },
  ],
};

export const workflow = {
  heading: {
    eyebrow: 'A connected process',
    title: 'From incoming documents to verification outcomes',
    description:
      "Each stage follows the configuration established for the client's documents, data fields, integrations, and claim rules.",
  },
  steps: [
    {
      number: '01',
      title: 'Ingest documents',
      description: 'Receive claim PDFs and supporting documents.',
    },
    {
      number: '02',
      title: 'Extract configured fields',
      description: 'Identify required documents and capture the specified data.',
    },
    {
      number: '03',
      title: 'Verify information',
      description: 'Run field checks and optional external API verification.',
    },
    {
      number: '04',
      title: 'Apply claim rules',
      description: 'Evaluate the extracted data against client-defined conditions.',
    },
    {
      number: '05',
      title: 'Review outcomes',
      description: 'Make results and exceptions available for follow-up.',
    },
  ],
};

export const performance = {
  heading: {
    eyebrow: 'Operational performance',
    title: 'Designed to process more, without adding manual capacity',
    description:
      'Observed throughput from an automotive claim-verification workflow shows the operational difference between manual review and software-based processing.',
  },
  columns: ['Measure', 'Manual verification', 'DocuVerity software-based verification'],
  comparisonRows: [
    ['Documents processed per day', 'Around 100', 'Around 250–300'],
    ['People / compute required', '3–4 people', '1 EC2 instance'],
    ['Operating hours', 'Limited by working hours', 'Can operate continuously'],
    ['Process consistency', 'Can vary by reviewer and workload', 'Repeatable, configured workflow'],
    ['Accuracy', 'Depends on reviewer and document quality', 'Comparable to human verification in the tested workflow'],
    ['Best suited for', 'Manual review and exceptions', 'Higher-volume processing with exception review'],
  ],
  note: 'Based on tested operating results. The figures reflect an observed automotive claim-verification workflow. Actual throughput can vary with document complexity, configuration, instance sizing, API limits, and the proportion of cases requiring manual review.',
};

export const extraction = {
  heading: {
    eyebrow: 'Flexible extraction',
    title: 'Choose the right approach for each workflow',
    description:
      'Select the processing approach that best fits the document type, complexity, cost requirements, and verification needs.',
  },
  modes: [
    {
      tag: 'OCR',
      title: 'OCR processing',
      subtitle: 'Cost-conscious document extraction',
      description:
        'A practical approach for structured documents and predictable layouts, with configured field extraction and validation.',
      points: [
        'Efficient for repeatable document formats',
        'Supports high-volume processing flows',
        'Suitable where field positions and formats are consistent',
      ],
    },
    {
      tag: 'LLM',
      title: 'LLM-based processing',
      subtitle: 'Context-aware document understanding',
      description:
        'Use AWS Bedrock-hosted models, including Claude models, to interpret complex documents and extract structured information.',
      points: [
        'Better suited to context-heavy documents',
        'Helps handle varied document layouts',
        'Can be selected for workflows requiring deeper interpretation',
      ],
    },
  ],
};

export const useCases = {
  heading: {
    eyebrow: 'Use cases',
    title: 'One platform for different automotive programmes',
    description:
      'Client-specific configurations allow the same platform to support different claim types, document sets, verification requirements, and eligibility rules.',
  },
  items: [
    {
      title: 'Vehicle sales claims',
      description: 'Validate sales documents and vehicle-related claim information.',
    },
    {
      title: 'Exchange programmes',
      description: 'Review supporting documents against configured exchange criteria.',
    },
    {
      title: 'Corporate claims',
      description: 'Evaluate company, employee, and corporate eligibility evidence.',
    },
    {
      title: 'Customer benefits',
      description: 'Apply configured conditions for customer benefits and claim qualification.',
    },
  ],
  cta: {
    label: 'Discuss your workflow',
    href: '#contact',
  },
};

export const team = {
  heading: {
    eyebrow: 'Team',
    title: 'The team behind DocuVerity',
    description:
      'Built by founders focused on configurable automotive document extraction, verification rules, and reliable claim operations.',
  },
  members: [
    {
      name: 'Zainuddin Fatakdawala',
      initials: 'ZF',
      role: 'Founder',
      department: 'Operations',
      email: 'zainuddinf@docuverity.me',
    },
    {
      name: 'Asmit Dash',
      initials: 'AD',
      role: 'Founder',
      email: 'asmitdash@docuverity.me',
    },
    {
      name: 'Harsh Doshi',
      initials: 'HD',
      role: 'Founder',
      department: 'Finance',
      email: 'harsh21doshi@docuverity.me',
    },
    {
      name: 'Sarat Krishnsai Alane',
      initials: 'SA',
      role: 'Founder',
      department: 'Engineering',
      email: 'saratalane@docuverity.me',
    },
  ] as TeamMemberItem[],
};

export const contact = {
  eyebrow: "Let's talk about your workflow",
  heading: 'Bring your claim process into a configurable system.',
  description:
    'Discuss document requirements, verification rules, infrastructure options, and the integrations your organisation needs.',
  buttonText: 'Contact our team',
  mailto:
    'mailto:contact@docuverity.me,zainuddinf@docuverity.me,asmitdash@docuverity.me,harsh21doshi@docuverity.me,saratalane@docuverity.me?subject=DocuVerity%20Enquiry',
};

export const footer = {
  brand: 'DocuVerity',
  brandTagline: 'Automotive Verification Platform',
  summary:
    'Configurable automotive document extraction, verification, and claim processing for different business requirements.',
  links: [
    { label: 'Capabilities', href: '#capabilities' },
    { label: 'Workflow', href: '#workflow' },
    { label: 'Performance', href: '#performance' },
    { label: 'Use cases', href: '#use-cases' },
    { label: 'Team', href: '#team' },
  ],
  bottomCopy: 'Configurable automotive document verification and workflow automation',
};
