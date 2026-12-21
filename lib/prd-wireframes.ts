export interface ScreenState {
  label: string;
  title: string;
  status: string;
  message: string;
  fields?: { label: string; value: string }[];
  primary: string;
  locked?: boolean;
  secondary?: string;
}

export interface Wireframe {
  area: string;
  initial?: number;
  states: ScreenState[];
}

const wireframes: Record<string, Wireframe> = {
  onboarding: {
    area: 'Candidate · Signup',
    states: [
      {
        label: 'Start with a resume', title: 'Start your profile', status: 'New draft',
        message: 'Upload your resume to get a draft you can edit.',
        fields: [{ label: 'Resume', value: 'No file selected' }],
        primary: 'Choose resume',
      },
      {
        label: 'Resume a draft', title: 'Continue your profile', status: 'Draft recovered',
        message: 'Return to the saved step after confirming you own the account.',
        primary: 'Open draft',
      },
      {
        label: 'Resume needs replacement', title: 'We couldn’t read your resume', status: 'Upload needs attention',
        message: 'Choose a readable PDF or DOCX, or enter your details manually.',
        primary: 'Choose another file', secondary: 'Enter details manually',
      },
    ],
  },
  'profile-review': {
    area: 'Candidate · Profile',
    states: [
      {
        label: 'Review suggestions', title: 'Confirm your experience', status: 'Needs confirmation',
        message: 'Check the suggestions against your work. Correct uncertain details before confirming.',
        fields: [
          { label: 'Suggested skill', value: 'React · Review' },
          { label: 'Experience date', value: 'Start month · Confirm' },
        ],
        primary: 'Confirm checked details', secondary: 'Save draft',
      },
      {
        label: 'Choose preferences', title: 'Set your job preferences', status: 'Editable',
        message: 'Review your preferences and what can be shown before saving.',
        fields: [
          { label: 'Location', value: 'Bengaluru' },
          { label: 'Work arrangement', value: 'Hybrid' },
        ],
        primary: 'Save preferences',
      },
    ],
  },
  home: {
    area: 'Candidate · Home',
    states: [
      {
        label: 'Dashboard available', title: 'Home', status: 'Profile confirmed',
        message: 'Return to Profile, Projects or Jobs, or prepare for a career call.',
        fields: [{ label: 'GitHub', value: 'Optional for dashboard access' }],
        primary: 'Go to Jobs', secondary: 'Open Profile',
      },
      {
        label: 'Career call prerequisite', title: 'Prepare for your career call', status: 'GitHub required for voice',
        message: 'Connect and verify GitHub to start this call. You can return to Home and keep the intended call.',
        primary: 'Connect GitHub', secondary: 'Back to Home',
      },
    ],
  },
  'eligible-jobs': {
    area: 'Candidate · Jobs',
    states: [
      {
        label: 'No eligible jobs', title: 'Jobs', status: 'No eligible jobs right now',
        message: 'Your profile stays active. Review your experience or explore an optional project.',
        primary: 'Open Profile', secondary: 'Browse Projects',
      },
      {
        label: 'Eligible job', title: 'Front-end engineer', status: 'Eligible role',
        message: 'Review the brief and see which requirements your evidence supports before choosing Apply.',
        fields: [
          { label: 'Supported evidence', value: 'Interface work' },
          { label: 'Gap to consider', value: 'Testing' },
        ],
        primary: 'View role',
      },
    ],
  },
  'identity-at-apply': {
    area: 'Candidate · Jobs',
    initial: 1,
    states: [
      {
        label: 'Before verification', title: 'Verify your identity', status: 'Permission required',
        message: 'Persona checks your government ID. A SmartDude Super admin reviews limited evidence before you can apply.',
        primary: 'Continue to Persona', secondary: 'Later',
      },
      {
        label: 'Awaiting review', title: 'Awaiting review', status: 'Identity check pending',
        message: 'Super admin review is pending. Your interest in this job is saved.',
        primary: 'Apply', locked: true, secondary: 'Back to Jobs',
      },
      {
        label: 'Return to an eligible job', title: 'Return to the job', status: 'Identity approved',
        message: 'This job is still eligible and open. Choose whether to continue.',
        primary: 'Review job', secondary: 'Back to Jobs',
      },
    ],
  },
  apply: {
    area: 'Candidate · Application',
    states: [
      {
        label: 'Job-specific permission', title: 'Review before applying', status: 'Your choice',
        message: 'Choose whether to share relevant evidence for this employer and job version.',
        fields: [{ label: 'Evidence preview', value: 'Relevant profile and fitment evidence' }],
        primary: 'Opt in and continue', secondary: 'Back to job',
      },
      {
        label: 'Fitment in progress', title: 'Your role interview', status: 'In progress',
        message: 'Complete the required responses before the job closes. You can withdraw from the application history.',
        primary: 'Resume interview', secondary: 'View application history',
      },
      {
        label: 'Withdrawn', title: 'Application withdrawn', status: 'Closed for this application',
        message: 'You can still use your profile and browse other eligible Jobs.',
        primary: 'Back to Jobs',
      },
    ],
  },
  shortlist: {
    area: 'Employer · Secure shortlist',
    states: [
      {
        label: 'Masked profile', title: 'Review your shortlist', status: 'Masked candidate',
        message: 'Review the evidence and any gaps before deciding whether to meet the candidate.',
        fields: [
          { label: 'Evidence', value: 'Interface work and debugging example' },
          { label: 'Open question', value: 'Testing experience' },
        ],
        primary: 'Request a meeting', secondary: 'Decline with feedback',
      },
      {
        label: 'Access needs verification', title: 'Confirm shortlist access', status: 'Access pending',
        message: 'Verify buyer or interviewer access and agree to the current hiring terms before opening candidate cards.',
        primary: 'Verify access',
      },
      {
        label: 'Link unavailable', title: 'Shortlist unavailable', status: 'Access not granted',
        message: 'If you were invited, contact support to verify access and request a new link.',
        primary: 'Contact support',
      },
    ],
  },
  offer: {
    area: 'Employer · Secure offer link',
    states: [
      {
        label: 'Review offer', title: 'Review current offer', status: 'Awaiting confirmation',
        message: 'Confirm the current offer and agreed fee before moving to settlement.',
        fields: [
          { label: 'Offer version', value: 'Current written offer' },
          { label: 'Placement fee', value: 'Per approved buyer terms' },
        ],
        primary: 'Confirm current terms', secondary: 'Revise offer',
      },
      {
        label: 'Handoff paused', title: 'Contact release on hold', status: 'Review required',
        message: 'Contact details stay masked while the payment or permission exception is reviewed.',
        primary: 'Open handoff status',
      },
    ],
  },
  'identity-queue': {
    area: 'Super admin · Identity review',
    states: [
      {
        label: 'Pending review', title: 'Review identity case', status: 'Persona cleared',
        message: 'Review limited evidence and record the decision and reason. Notify the candidate through the private inbox.',
        fields: [
          { label: 'Inquiry', value: 'Current provider result' },
          { label: 'Decision', value: 'Approve, clarify or decline' },
          { label: 'Reason', value: 'Required before recording' },
        ],
        primary: 'Record decision', locked: true, secondary: 'Back to queue',
      },
      {
        label: 'Clarification requested', title: 'Awaiting clarification', status: 'Apply remains locked',
        message: 'Ask for clarification privately. Direct the candidate to the approved secure channel for identity evidence.',
        primary: 'Open private message',
      },
    ],
  },
};

export function getWireframe(id: string) {
  if (!Object.hasOwn(wireframes, id)) throw new Error(`Unknown screen wireframe: ${id}`);
  return wireframes[id];
}

export function wireframeAsMarkdown(id: string) {
  return getWireframe(id).states.map(state =>
    `- **${state.label}** · ${state.status}. ${state.message} Primary action: ${state.primary}${state.locked ? ' (locked)' : ''}.`,
  ).join('\n');
}
