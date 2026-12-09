import { useState } from 'react';
import SectionTitle from '../components/common/SectionTitle';
import useDocumentTitle from '../hooks/useDocumentTitle';

/** Restyled to match the "market crate" identity — see HomePage.tsx design notes. */

const faqs = [
  { question: 'How fast is delivery?', answer: 'Most orders arrive in under 30 minutes in select service zones.' },
  { question: 'Can I return items?', answer: 'Yes. Fresh items and household essentials can usually be returned or exchanged with simple support.' },
  { question: 'How do I track my order?', answer: 'Use the order history page and the in-app tracking view for real-time progress.' },
  { question: 'Is checkout secure?', answer: 'Yes. We use encrypted payments and safeguarded account access for every purchase.' },
];

const HelpPage = () => {
  useDocumentTitle('Help');
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-8 bg-[#FBF7EE]">
      <div className="rounded-[2rem] border border-[#16342A]/10 bg-white p-7 shadow-sm">
        <SectionTitle title="Help & support" description="Everything you need to shop confidently, track orders and get quick assistance." />
        <div className="mt-4 grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="relative overflow-hidden rounded-[1.5rem] bg-[#16342A] p-6 text-white">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-[0.07]"
              style={{ backgroundImage: 'radial-gradient(circle, #FBF7EE 1px, transparent 1px)', backgroundSize: '18px 18px' }}
            />
            <div className="relative">
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#F2A93B]">Support center</p>
              <h2 className="mt-3 font-[Fraunces,serif] text-2xl font-semibold text-[#FBF7EE]">Real help for real shopping moments.</h2>
              <p className="mt-3 text-sm leading-7 text-[#FBF7EE]/70">
                From delivery questions to account help, our support experience is structured around fast and friendly resolutions.
              </p>
            </div>
          </div>
          <div className="rounded-[1.5rem] border-2 border-dashed border-[#2F9E63]/40 bg-[#2F9E63]/5 p-6">
            <p className="font-[Fraunces,serif] text-sm font-semibold text-[#2F9E63]">Need help now?</p>
            <div className="mt-4 space-y-3 text-sm text-[#16342A]/70">
              <a href="mailto:support@cartix.com" className="block rounded-2xl bg-white p-3 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
                Email support@cartix.com
              </a>
              <div className="rounded-2xl bg-white p-3 shadow-sm">Live chat available from 8AM to 10PM</div>
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-[2rem] border border-[#16342A]/10 bg-white p-2 shadow-sm sm:p-3">
        {faqs.map((faq, index) => {
          const isOpen = openIndex === index;
          return (
            <div key={faq.question} className={index !== 0 ? 'border-t border-[#16342A]/10' : ''}>
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : index)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-4 px-4 py-5 text-left sm:px-5"
              >
                <h3 className="font-[Fraunces,serif] text-lg font-semibold text-[#16342A]">{faq.question}</h3>
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 border-dashed border-[#2F9E63] text-[#2F9E63] transition-transform ${
                    isOpen ? 'rotate-45' : ''
                  }`}
                >
                  +
                </span>
              </button>
              {isOpen && (
                <p className="px-4 pb-5 text-sm leading-7 text-[#16342A]/60 sm:px-5">{faq.answer}</p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default HelpPage;