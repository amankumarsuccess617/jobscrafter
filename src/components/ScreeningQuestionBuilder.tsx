'use client';

import { useState } from 'react';
import {
  Plus,
  Trash2,
  CheckSquare,
  CircleDot,
  ToggleLeft,
  Type,
  Sparkles,
} from 'lucide-react';
import { ScreeningQuestionItem, ScreeningQuestionType } from '@/lib/hrContact';

interface Props {
  questions: ScreeningQuestionItem[];
  onChange: (next: ScreeningQuestionItem[]) => void;
}

const PRESETS: Array<{ label: string; item: Omit<ScreeningQuestionItem, 'id'> }> = [
  {
    label: '2-Wheeler & DL (Yes/No)',
    item: {
      question: 'Do you own a 2-wheeler with a valid Driving License?',
      type: 'yes_no',
      options: [],
      required: true,
    },
  },
  {
    label: 'Languages (Checkbox)',
    item: {
      question: 'Which languages can you speak fluently?',
      type: 'multi_choice',
      options: ['Hindi', 'English', 'Bhojpuri / Regional'],
      required: true,
    },
  },
  {
    label: 'Experience (Radio)',
    item: {
      question: 'How many years of relevant experience do you have?',
      type: 'single_choice',
      options: ['Fresher', '1 – 2 Years', '2 – 5 Years', '5+ Years'],
      required: true,
    },
  },
  {
    label: 'Immediate Join (Yes/No)',
    item: {
      question: 'Can you join immediately if selected?',
      type: 'yes_no',
      options: [],
      required: true,
    },
  },
  {
    label: 'Tally / Excel (Checkbox)',
    item: {
      question: 'Which accounting / computer skills do you have?',
      type: 'multi_choice',
      options: ['Tally Prime', 'GST Filing', 'MS Excel', 'Data Entry'],
      required: true,
    },
  },
  {
    label: 'Expected Salary (Text)',
    item: {
      question: 'What is your expected monthly in-hand salary?',
      type: 'text',
      options: [],
      required: true,
    },
  },
];

const TYPE_META: Record<
  ScreeningQuestionType,
  { label: string; icon: typeof Type; badge: string }
> = {
  yes_no: { label: 'Yes / No', icon: ToggleLeft, badge: 'bg-[#dcfce7] text-[#15803d]' },
  single_choice: { label: 'Single Option', icon: CircleDot, badge: 'bg-[#e0f2fe] text-[#0369a1]' },
  multi_choice: { label: 'Checkbox (Multi)', icon: CheckSquare, badge: 'bg-[#f3eeff] text-[#6b21d6]' },
  text: { label: 'Short Answer', icon: Type, badge: 'bg-[#fef3c7] text-[#b45309]' },
};

export function ScreeningQuestionBuilder({ questions, onChange }: Props) {
  const [draftText, setDraftText] = useState('');
  const [draftType, setDraftType] = useState<ScreeningQuestionType>('single_choice');
  const [draftOptions, setDraftOptions] = useState('Option 1, Option 2, Option 3');
  const [draftRequired, setDraftRequired] = useState(true);

  const addPreset = (preset: Omit<ScreeningQuestionItem, 'id'>) => {
    onChange([
      ...questions,
      { ...preset, id: `q_${Date.now()}_${Math.random().toString(36).slice(2, 6)}` },
    ]);
  };

  const addCustom = () => {
    const q = draftText.trim();
    if (!q) return;
    const opts =
      draftType === 'single_choice' || draftType === 'multi_choice'
        ? draftOptions
            .split(',')
            .map((o) => o.trim())
            .filter(Boolean)
        : [];
    onChange([
      ...questions,
      {
        id: `q_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        question: q,
        type: draftType,
        options: opts.length > 0 ? opts : draftType === 'single_choice' || draftType === 'multi_choice' ? ['Yes', 'No'] : [],
        required: draftRequired,
      },
    ]);
    setDraftText('');
  };

  const removeQuestion = (id: string) => {
    onChange(questions.filter((q) => q.id !== id));
  };

  return (
    <div className="rounded-xl border border-[#e3dbf5] bg-[#faf8ff] p-3.5 space-y-3">
      <div className="flex items-center justify-between gap-2">
        <div>
          <p className="text-[12.5px] font-bold text-[#161326] flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-[#6b21d6]" />
            Screening Questions (Naukri / WorkIndia Style)
          </p>
          <p className="text-[11px] text-[#6e6b80]">
            Add Yes/No, Radio Options, Checkboxes, or Text questions candidates must answer before applying.
          </p>
        </div>
        <span className="px-2 py-0.5 rounded-full bg-[#f3eeff] text-[#6b21d6] text-[10.5px] font-bold shrink-0">
          {questions.length} Added
        </span>
      </div>

      {/* Quick Presets */}
      <div className="flex flex-wrap gap-1.5">
        {PRESETS.map((p) => (
          <button
            key={p.label}
            type="button"
            onClick={() => addPreset(p.item)}
            className="px-2.5 py-1 rounded-full bg-white border border-[#e3dbf5] hover:border-[#6b21d6] hover:text-[#6b21d6] text-[11px] font-semibold text-[#4b4760] transition cursor-pointer"
          >
            + {p.label}
          </button>
        ))}
      </div>

      {/* Custom Question Adder */}
      <div className="bg-white rounded-xl border border-[#eae6f4] p-3 space-y-2.5">
        <div className="grid sm:grid-cols-12 gap-2">
          <input
            value={draftText}
            onChange={(e) => setDraftText(e.target.value)}
            placeholder="Type your screening question (e.g., Do you have Tally Prime experience?)"
            className="sm:col-span-8 px-3 py-1.5 rounded-lg border border-[#eae6f4] text-[12px] outline-none focus:border-[#6b21d6]"
          />
          <select
            value={draftType}
            onChange={(e) => setDraftType(e.target.value as ScreeningQuestionType)}
            className="sm:col-span-4 px-2.5 py-1.5 rounded-lg border border-[#eae6f4] text-[12px] font-semibold bg-white outline-none focus:border-[#6b21d6]"
          >
            <option value="yes_no">Yes / No Buttons</option>
            <option value="single_choice">Single Option (Radio)</option>
            <option value="multi_choice">Multiple Choice (Checkbox)</option>
            <option value="text">Text Answer (Type-in)</option>
          </select>
        </div>

        {(draftType === 'single_choice' || draftType === 'multi_choice') && (
          <div>
            <label className="block text-[10.5px] font-semibold text-[#6e6b80] mb-1">
              Options (comma separated)
            </label>
            <input
              value={draftOptions}
              onChange={(e) => setDraftOptions(e.target.value)}
              placeholder="e.g. Fresher, 1-2 Years, 2-5 Years, 5+ Years"
              className="w-full px-3 py-1.5 rounded-lg border border-[#eae6f4] text-[12px] outline-none focus:border-[#6b21d6]"
            />
          </div>
        )}

        <div className="flex items-center justify-between gap-2 pt-0.5">
          <label className="flex items-center gap-1.5 text-[11.5px] font-semibold text-[#4b4760] cursor-pointer">
            <input
              type="checkbox"
              checked={draftRequired}
              onChange={(e) => setDraftRequired(e.target.checked)}
              className="accent-[#6b21d6]"
            />
            Mandatory question
          </label>
          <button
            type="button"
            onClick={addCustom}
            className="px-3 py-1.5 rounded-lg bg-[#6b21d6] hover:bg-[#4c1d95] text-white text-[11.5px] font-semibold inline-flex items-center gap-1 cursor-pointer transition"
          >
            <Plus className="w-3.5 h-3.5" /> Add Question
          </button>
        </div>
      </div>

      {/* Added Questions List */}
      {questions.length > 0 && (
        <div className="space-y-2">
          {questions.map((q, idx) => {
            const meta = TYPE_META[q.type] || TYPE_META.text;
            const Icon = meta.icon;
            return (
              <div
                key={q.id}
                className="bg-white rounded-xl border border-[#eae6f4] px-3 py-2.5 flex items-start justify-between gap-2.5"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-1.5 mb-1">
                    <span className="text-[10.5px] font-bold text-[#6e6b80]">Q{idx + 1}</span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold inline-flex items-center gap-1 ${meta.badge}`}
                    >
                      <Icon className="w-2.5 h-2.5" /> {meta.label}
                    </span>
                    {q.required && (
                      <span className="text-[10px] font-semibold text-[#dc2626]">Required</span>
                    )}
                  </div>
                  <p className="text-[12px] font-semibold text-[#161326]">{q.question}</p>
                  {q.options && q.options.length > 0 && (
                    <div className="mt-1.5 flex flex-wrap gap-1">
                      {q.options.map((opt) => (
                        <span
                          key={opt}
                          className="px-2 py-0.5 rounded bg-[#f7f5fc] border border-[#eae6f4] text-[10.5px] text-[#4b4760]"
                        >
                          {q.type === 'multi_choice' ? '☐ ' : '○ '}
                          {opt}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => removeQuestion(q.id)}
                  className="p-1.5 rounded-lg text-[#dc2626] hover:bg-[#fee2e2] cursor-pointer shrink-0"
                  title="Remove Question"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
