import {
  FileText,
  Filter,
  Users,
  Wallet,
  BarChart3,
  LayoutDashboard,
} from 'lucide-react';

export const features = [
  {
    id: 'intake-forms',
    icon: FileText,
    title: 'Intake Forms',
    description:
      'Build branded, multi-step application forms with conditional logic, document uploads, and auto-save — so applicants never lose progress.',
  },
  {
    id: 'eligibility-screening',
    icon: Filter,
    title: 'Eligibility Screening',
    description:
      'Automatically screen applicants against your criteria before they reach reviewers, reducing manual triage by up to 70%.',
  },
  {
    id: 'collaborative-review',
    icon: Users,
    title: 'Collaborative Review & Scoring',
    description:
      'Assign reviewers, blind-score applications, resolve conflicts, and reach consensus with built-in discussion threads.',
  },
  {
    id: 'disbursement-tracking',
    icon: Wallet,
    title: 'Disbursement & Budget Tracking',
    description:
      'Track award amounts, payment schedules, and budget utilization in real time with automated alerts for overspend.',
  },
  {
    id: 'compliance-reporting',
    icon: BarChart3,
    title: 'Compliance Reporting',
    description:
      'Generate audit-ready reports, export to your ERP, and maintain a complete trail of every decision and disbursement.',
  },
  {
    id: 'role-dashboards',
    icon: LayoutDashboard,
    title: 'Role-Based Dashboards',
    description:
      'Give program officers, finance teams, and executives tailored views with the metrics that matter to their role.',
  },
];

export const howItWorksSteps = [
  {
    step: 1,
    title: 'Configure Your Program',
    description:
      'Set up funding cycles, eligibility rules, review panels, and scoring rubrics in minutes — no IT required.',
  },
  {
    step: 2,
    title: 'Launch Applications',
    description:
      'Publish branded intake forms, invite applicants, and track submissions from a single program dashboard.',
  },
  {
    step: 3,
    title: 'Review & Award',
    description:
      'Collaborate with reviewers, score applications, and make data-driven award decisions with full transparency.',
  },
  {
    step: 4,
    title: 'Disburse & Report',
    description:
      'Process payments, monitor budgets, and generate compliance reports — all from one connected platform.',
  },
];

export const spotlightSections = [
  {
    id: 'review-workflow',
    badge: 'Review Workflow',
    title: 'Bring your entire review committee together',
    description:
      'GrantFlow eliminates scattered spreadsheets and email chains. Reviewers score applications side-by-side, leave threaded comments, and flag conflicts — all within a single, auditable workspace.',
    bullets: [
      'Blind review mode with conflict-of-interest checks',
      'Customizable scoring rubrics per program',
      'Real-time progress tracking across review panels',
      'One-click consensus reports for board approval',
    ],
    accent: 'indigo',
  },
  {
    id: 'compliance-suite',
    badge: 'Compliance Suite',
    title: 'Stay audit-ready without the scramble',
    description:
      'Every action in GrantFlow is logged automatically. When auditors ask for documentation, export complete decision trails, disbursement records, and applicant communications in seconds.',
    bullets: [
      'Immutable audit log for every user action',
      'Automated compliance checklists per grant cycle',
      'Export to PDF, CSV, or your existing ERP',
      'Role-based access controls with SSO support',
    ],
    accent: 'accent',
  },
];
