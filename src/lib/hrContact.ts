export interface HrJobLike {
  title: string;
  company: string;
  location: string;
  salary?: string;
  experience?: string;
  category?: string;
  hrPhone?: string | null;
  hrWhatsapp?: string | null;
  screeningQuestions?: string[];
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

export function getJobScreeningQuestions(job: HrJobLike): string[] {
  if (Array.isArray(job.screeningQuestions) && job.screeningQuestions.length > 0) {
    return job.screeningQuestions;
  }
  const text = `${job.title} ${job.category || ''} ${job.experience || ''}`.toLowerCase();
  const isAccountant = text.includes('accountant') || text.includes('finance') || text.includes('tally');
  const isTech = text.includes('developer') || text.includes('engineer') || text.includes('software') || text.includes('it');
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
      'How many years of accounting / bookkeeping experience do you have?',
      'Do you have hands-on experience with Tally Prime, GST filing, and MS Excel?',
      'What is your current & expected monthly salary, and how soon can you join?',
    ];
  }
  if (isTech) {
    return [
      'How many years of hands-on development / IT experience do you have?',
      'Which primary technologies or projects have you worked on recently?',
      'What is your expected monthly salary and notice period?',
    ];
  }
  if (isSenior) {
    return [
      `How many years of relevant experience do you have for ${job.title}?`,
      'Have you handled team targets, client coordination, or operations previously?',
      'What is your expected salary and availability to join?',
    ];
  }
  return [];
}
