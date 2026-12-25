export type ScreeningQuestionType = 'text' | 'yes_no' | 'single_choice' | 'multi_choice';

export interface ScreeningQuestionItem {
  id: string;
  question: string;
  type: ScreeningQuestionType;
  options?: string[];
  required?: boolean;
}

export interface HrJobLike {
  title: string;
  company: string;
  location: string;
  salary?: string;
  experience?: string;
  category?: string;
  hrPhone?: string | null;
  hrWhatsapp?: string | null;
  screeningQuestions?: Array<string | ScreeningQuestionItem>;
}

export interface CandidateLike {
  name?: string;
  phone?: string;
  location?: string;
  education?: string;
  experience?: string;
}

export function cleanPhoneForWhatsApp(raw?: string | null): string {
  const digits = String(raw || '').replace(/\D/g, '');
  if (!digits) return '919876543210';
  if (digits.length === 10) return `91${digits}`;
  return digits;
}

export function buildHrTelUrl(raw?: string | null): string {
  const digits = String(raw || '').replace(/[^\d+]/g, '');
  return `tel:${digits || '+919876543210'}`;
}

export function buildHrWhatsAppUrl(job: HrJobLike, candidate: CandidateLike): string {
  const waPhone = cleanPhoneForWhatsApp(job.hrWhatsapp || job.hrPhone);
  const lines = [
    'Dear HR Team,',
    '',
    `I am interested in your job posting for *${job.title}* in *${job.location}* on *Jobscrafter*. My details are as follows -`,
    '',
    `*Name:* ${candidate.name || 'Candidate'}`,
    `*Qualification:* ${candidate.education || 'Graduate / 12th Pass'}`,
    `*Location:* ${candidate.location || 'Patna, Bihar'}`,
    `*Experience:* ${candidate.experience || 'Fresher'}`,
    `*Mobile:* ${candidate.phone || 'Not provided'}`,
    '',
    'Thanks',
  ];
  return `https://wa.me/${waPhone}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export function normalizeScreeningQuestions(
  raw?: Array<string | ScreeningQuestionItem> | null,
): ScreeningQuestionItem[] {
  if (!Array.isArray(raw)) return [];
  const out: ScreeningQuestionItem[] = [];
  raw.forEach((item, idx) => {
    let parsed: string | ScreeningQuestionItem = item;
    if (typeof item === 'string' && item.trim().startsWith('{')) {
      try {
        parsed = JSON.parse(item) as ScreeningQuestionItem;
      } catch {
        parsed = item;
      }
    }
    if (typeof parsed === 'string') {
      const q = parsed.trim();
      if (q) {
        out.push({ id: `q_${idx}`, question: q, type: 'text', options: [], required: true });
      }
    } else if (parsed && typeof parsed === 'object' && parsed.question) {
      out.push({
        id: parsed.id || `q_${idx}`,
        question: String(parsed.question).trim(),
        type: (['text', 'yes_no', 'single_choice', 'multi_choice'].includes(parsed.type)
          ? parsed.type
          : 'text') as ScreeningQuestionType,
        options: Array.isArray(parsed.options) ? parsed.options.map(String).filter(Boolean) : [],
        required: parsed.required !== false,
      });
    }
  });
  return out;
}

export function getStructuredScreeningQuestions(job: HrJobLike): ScreeningQuestionItem[] {
  const normalized = normalizeScreeningQuestions(job.screeningQuestions);
  if (normalized.length > 0) return normalized;

  const text = `${job.title} ${job.category || ''} ${job.experience || ''}`.toLowerCase();
  const isAccountant = text.includes('accountant') || text.includes('finance') || text.includes('tally');
  const isTech =
    text.includes('developer') ||
    text.includes('engineer') ||
    text.includes('software') ||
    text.includes('it');
  const isSenior =
    text.includes('manager') ||
    text.includes('leader') ||
    text.includes('senior') ||
    text.includes('1-3') ||
    text.includes('3+') ||
    text.includes('2-5') ||
    (job.salary || '').includes('25,000') ||
    (job.salary || '').includes('30,000') ||
    (job.salary || '').includes('35,000') ||
    (job.salary || '').includes('40,000') ||
    (job.salary || '').includes('50,000');

  if (isAccountant) {
    return [
      {
        id: 'acc_1',
        question: 'How many years of Accounting / Bookkeeping experience do you have?',
        type: 'single_choice',
        options: ['Fresher', '1 – 2 Years', '2 – 5 Years', '5+ Years'],
        required: true,
      },
      {
        id: 'acc_2',
        question: 'Which accounting tools & skills do you know? (Select all that apply)',
        type: 'multi_choice',
        options: ['Tally Prime', 'GST Filing', 'TDS / ITR', 'MS Excel', 'Payroll'],
        required: true,
      },
      {
        id: 'acc_3',
        question: 'Can you join immediately or within 15 days?',
        type: 'yes_no',
        required: true,
      },
    ];
  }
  if (isTech) {
    return [
      {
        id: 'tech_1',
        question: 'Total hands-on IT / Software Development experience?',
        type: 'single_choice',
        options: ['Fresher', '1 – 2 Years', '2 – 4 Years', '4+ Years'],
        required: true,
      },
      {
        id: 'tech_2',
        question: 'Which technologies are you comfortable working with?',
        type: 'multi_choice',
        options: ['React / Next.js', 'Node.js', 'Flutter', 'Python', 'SQL / PostgreSQL'],
        required: true,
      },
      {
        id: 'tech_3',
        question: 'What is your expected monthly salary (in-hand)?',
        type: 'text',
        required: true,
      },
    ];
  }
  if (isSenior) {
    return [
      {
        id: 'sen_1',
        question: `How many years of relevant experience do you have for ${job.title}?`,
        type: 'single_choice',
        options: ['Fresher', '1 – 2 Years', '2 – 5 Years', '5+ Years'],
        required: true,
      },
      {
        id: 'sen_2',
        question: 'Are you comfortable working in the specified shift & location?',
        type: 'yes_no',
        required: true,
      },
      {
        id: 'sen_3',
        question: 'What is your expected monthly salary?',
        type: 'text',
        required: false,
      },
    ];
  }
  return [];
}

export function getJobScreeningQuestions(job: HrJobLike): string[] {
  return getStructuredScreeningQuestions(job).map((q) => q.question);
}
