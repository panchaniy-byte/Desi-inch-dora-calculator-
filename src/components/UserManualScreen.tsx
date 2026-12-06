import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  BookOpen,
  Building2,
  Check,
  CheckCircle2,
  ChevronRight,
  Copy,
  Divide,
  Headset,
  Info,
  Keyboard,
  LayoutGrid,
  MapPin,
  Minus,
  Phone,
  Plus,
  Ruler,
  Target,
  User,
  X,
} from 'lucide-react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import {
  type FaqIconName,
  type ManualBlock,
  type UserManualTopic,
  customerSupportContent,
  userManualTopics,
} from '../data/userManualContent';
import { MeasurementText } from './MeasurementDisplay';

interface UserManualScreenProps {
  onBackToCalculator: () => void;
}

const getTopicIcon = (icon: FaqIconName) => {
  const iconClass = 'w-4 h-4 text-[#0F766E]';
  switch (icon) {
    case 'info':
      return <Info className={iconClass} />;
    case 'ruler':
      return <Ruler className={iconClass} />;
    case 'keyboard':
      return <Keyboard className={iconClass} />;
    case 'grid':
      return <LayoutGrid className={iconClass} />;
    case 'plus':
      return <Plus className={iconClass} />;
    case 'minus':
      return <Minus className={iconClass} />;
    case 'multiply':
      return <X className={iconClass} />;
    case 'divide':
      return <Divide className={iconClass} />;
    case 'result':
      return <CheckCircle2 className={iconClass} />;
    case 'alert':
      return <AlertTriangle className={iconClass} />;
    case 'target':
      return <Target className={iconClass} />;
  }
};

const renderManualBlock = (block: ManualBlock, index: number) => {
  switch (block.type) {
    case 'placeholder':
      return (
        <div
          key={index}
          className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 text-center"
        >
          <p className="text-sm sm:text-base font-medium tracking-wide text-[#475569]">
            {block.text}
          </p>
        </div>
      );

    case 'heading':
      return (
        <h3
          key={index}
          className="text-lg sm:text-xl font-bold text-[#1E293B] mt-4 mb-2 tracking-tight first:mt-0"
        >
          {block.text}
        </h3>
      );

    case 'subheading':
      return (
        <h4
          key={index}
          className="text-sm sm:text-base font-semibold text-[#0F766E] mt-4 mb-1.5 first:mt-0"
        >
          {block.text}
        </h4>
      );

    case 'paragraph':
      return (
        <p key={index} className="text-[15px] sm:text-base leading-relaxed text-[#334155] mb-3 last:mb-0">
          {block.text}
        </p>
      );

    case 'numberedList':
      return (
        <ol
          key={index}
          className="list-decimal list-outside pl-5 space-y-2 text-[15px] sm:text-base text-[#334155] mb-3 last:mb-0"
        >
          {block.items.map((item, idx) => (
            <li key={idx} className="leading-relaxed pl-1">
              {item}
            </li>
          ))}
        </ol>
      );

    case 'bulletList':
      return (
        <ul
          key={index}
          className="list-disc list-outside pl-5 space-y-2 text-[15px] sm:text-base text-[#334155] mb-3 last:mb-0"
        >
          {block.items.map((item, idx) => (
            <li key={idx} className="leading-relaxed pl-1">
              {item}
            </li>
          ))}
        </ul>
      );

    case 'table':
      return (
        <div
          key={index}
          className="my-3 overflow-x-auto rounded-xl border border-[#E2E8F0] bg-white"
        >
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-[#F8FAFC] border-b border-[#E2E8F0]">
                {block.headers.map((header, idx) => (
                  <th key={idx} className="px-3.5 py-2.5 font-semibold text-[#1E293B]">
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F1F5F9]">
              {block.rows.map((row, rowIdx) => (
                <tr key={rowIdx}>
                  {row.map((cell, cellIdx) => (
                    <td key={cellIdx} className="px-3.5 py-2.5 text-[#334155] tabular-nums">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );

    case 'measurementExample':
      return (
        <div
          key={index}
          className="my-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] divide-y divide-[#E2E8F0]"
        >
          {block.items.map((item, idx) => (
            <div
              key={idx}
              className="flex items-center justify-between gap-4 px-4 py-3"
            >
              <div className="font-digital text-xl font-medium text-[#0F172A] shrink-0">
                <MeasurementText
                  parts={item.parts}
                  supClassName="text-[#64748B]"
                  quoteClassName="text-[#94A3B8]"
                />
              </div>
              <div className="text-right">
                <p className="text-sm font-medium text-[#1E293B]">{item.description}</p>
                {item.unitsNote && (
                  <p className="text-xs text-[#64748B]">{item.unitsNote}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      );

    case 'image':
      return (
        <figure
          key={index}
          className="my-3 rounded-xl overflow-hidden border border-[#E2E8F0] bg-white"
        >
          <img
            src={block.src}
            alt={block.alt}
            referrerPolicy="no-referrer"
            className="w-full h-auto object-contain"
          />
          {block.caption && (
            <figcaption className="px-4 py-2.5 text-xs text-[#64748B] border-t border-[#E2E8F0]">
              {block.caption}
            </figcaption>
          )}
        </figure>
      );
  }
};

export const UserManualScreen: React.FC<UserManualScreenProps> = ({
  onBackToCalculator,
}) => {
  const [selectedTopicId, setSelectedTopicId] = useState<number | null>(null);
  const [highlightedId, setHighlightedId] = useState<number | null>(null);
  const [copiedNumber, setCopiedNumber] = useState(false);

  const selectedTopic: UserManualTopic | null =
    selectedTopicId !== null
      ? userManualTopics.find((t) => t.id === selectedTopicId) ?? null
      : null;

  const handleSelectTopic = (topicId: number) => {
    setHighlightedId(topicId);
    window.setTimeout(() => {
      setSelectedTopicId(topicId);
      setHighlightedId(null);
    }, 110);
  };

  const handleCopyNumber = async () => {
    const number = customerSupportContent.mobileNumber;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(number);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = number;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setCopiedNumber(true);
      window.setTimeout(() => setCopiedNumber(false), 2000);
    } catch {
      // Ignore clipboard permission errors silently
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-dvh bg-[#F4F5F7] text-[#1E293B] flex flex-col">
        {/* Sticky Header */}
        <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-[#E2E8F0] px-4 py-3 shadow-[0_2px_8px_rgba(15,23,42,0.03)]">
          <div className="max-w-2xl mx-auto flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={
                selectedTopic ? () => setSelectedTopicId(null) : onBackToCalculator
              }
              className="min-h-[44px] px-4 py-2 rounded-xl bg-[#F1F5F9] hover:bg-[#E2E8F0] active:scale-[0.97] text-[#1E293B] border border-[#CBD5E1] inline-flex items-center gap-2 text-sm font-semibold tracking-wide transition-all duration-100 touch-manipulation whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
            >
              <ArrowLeft className="w-4 h-4 text-[#0F766E]" />
              <span>BACK</span>
            </button>

            <div className="text-right min-w-0">
              <h1 className="text-xs sm:text-sm font-bold tracking-tight text-[#1E293B] truncate">
                {selectedTopic ? selectedTopic.label : 'USER MANUAL (उपयोग कैसे करें)'}
              </h1>
              <p className="truncate">
                <span className="text-[10px] sm:text-[11px] font-extrabold text-[#0F172A]">INCH</span>
                <span className="text-[8px] sm:text-[9px] font-light text-[#64748B]">-DORA / </span>
                <span className="text-[10px] sm:text-[11px] font-extrabold text-[#0F172A]">INCH</span>
                <span className="text-[8px] sm:text-[9px] font-light text-[#64748B]">-AANI CALCULATOR</span>
              </p>
            </div>
          </div>
        </header>

        {/* Scrollable Screen Body */}
        <main className="flex-1 overflow-y-auto px-4 py-5">
          <div className="max-w-2xl mx-auto">
            <AnimatePresence mode="wait" initial={false}>
              {selectedTopic === null ? (
                /* 11 FAQ Topic Buttons Menu */
                <motion.div
                  key="faq-menu"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="mb-4 flex items-center gap-2.5 px-1">
                    <div className="w-8 h-8 rounded-xl bg-[#E6F7F5] border border-[#99F6E4] flex items-center justify-center shrink-0">
                      <BookOpen className="w-4 h-4 text-[#0F766E]" />
                    </div>
                    <div>
                      <h2 className="text-sm sm:text-base font-bold text-[#1E293B]">
                        FAQ Topics · विषय सूची
                      </h2>
                      <p className="text-xs text-[#64748B]">
                        Tap any topic to read in Hindi &amp; Gujarati
                      </p>
                    </div>
                  </div>

                  <nav aria-label="User Manual Topics" className="space-y-2.5">
                    {userManualTopics.map((topic) => {
                      const isHighlighted = highlightedId === topic.id;
                      return (
                        <button
                          key={topic.id}
                          type="button"
                          onClick={() => handleSelectTopic(topic.id)}
                          className={`w-full min-h-[56px] rounded-2xl border px-3.5 py-3 flex items-center justify-between gap-3 text-left transition-all duration-100 select-none touch-manipulation active:scale-[0.985] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${
                            isHighlighted
                              ? 'bg-[#E6F7F5] border-[#5EEAD4] shadow-[0_4px_12px_rgba(13,148,136,0.12)]'
                              : 'bg-white hover:bg-[#F8FAFC] border-[#E2E8F0] hover:border-[#99F6E4] shadow-[0_2px_8px_rgba(15,23,42,0.04)]'
                          }`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <span className="w-9 h-9 rounded-xl bg-[#E6F7F5] border border-[#99F6E4] flex items-center justify-center shrink-0">
                              {getTopicIcon(topic.icon)}
                            </span>
                            <span className="text-sm sm:text-[15px] font-semibold text-[#1E293B] leading-snug">
                              {topic.label}
                            </span>
                          </div>
                          <ChevronRight className="w-4 h-4 text-[#64748B] shrink-0" />
                        </button>
                      );
                    })}
                  </nav>

                  {/* Customer Support Section at the very bottom of the User Manual */}
                  <section
                    aria-label="Customer Support"
                    className="mt-6 rounded-2xl border border-[#E2E8F0] bg-white shadow-[0_4px_16px_rgba(15,23,42,0.05)] p-4 sm:p-5"
                  >
                    <div className="flex items-center gap-2.5 pb-3 border-b border-[#F1F5F9]">
                      <div className="w-9 h-9 rounded-xl bg-[#E6F7F5] border border-[#99F6E4] flex items-center justify-center shrink-0">
                        <Headset className="w-4.5 h-4.5 text-[#0F766E]" />
                      </div>
                      <h2 className="text-sm sm:text-base font-bold tracking-wide text-[#1E293B]">
                        {customerSupportContent.heading}
                      </h2>
                    </div>

                    {/* Bilingual Welcome Message */}
                    <div className="mt-3.5 space-y-2 text-xs sm:text-sm leading-relaxed">
                      <p className="text-[#334155]">{customerSupportContent.hindiMessage}</p>
                      <p className="text-[#475569]">{customerSupportContent.gujaratiMessage}</p>
                    </div>

                    {/* Contact Details */}
                    <div className="mt-4 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] divide-y divide-[#E2E8F0]">
                      <div className="px-3.5 py-2.5 flex items-center gap-3">
                        <User className="w-4 h-4 text-[#0F766E] shrink-0" />
                        <div className="min-w-0">
                          <p className="text-[11px] font-medium text-[#64748B]">Contact Person</p>
                          <p className="text-sm font-semibold text-[#1E293B]">
                            {customerSupportContent.contactPerson}
                          </p>
                        </div>
                      </div>

                      <div className="px-3.5 py-2.5 flex items-center gap-3">
                        <Phone className="w-4 h-4 text-[#0F766E] shrink-0" />
                        <div className="min-w-0">
                          <p className="text-[11px] font-medium text-[#64748B]">Mobile Number</p>
                          <p className="text-sm font-semibold text-[#1E293B] tabular-nums">
                            {customerSupportContent.mobileNumber}
                          </p>
                        </div>
                      </div>

                      <div className="px-3.5 py-2.5 flex items-center gap-3">
                        <Building2 className="w-4 h-4 text-[#0F766E] shrink-0" />
                        <div className="min-w-0">
                          <p className="text-[11px] font-medium text-[#64748B]">Business Name</p>
                          <p className="text-sm font-semibold text-[#1E293B]">
                            {customerSupportContent.businessName}
                          </p>
                        </div>
                      </div>

                      <div className="px-3.5 py-2.5 flex items-start gap-3">
                        <MapPin className="w-4 h-4 text-[#0F766E] shrink-0 mt-0.5" />
                        <div className="min-w-0">
                          <p className="text-[11px] font-medium text-[#64748B]">Address</p>
                          <p className="text-sm font-medium text-[#1E293B] leading-snug">
                            {customerSupportContent.address}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* CALL NOW & COPY NUMBER Actions */}
                    <div className="mt-4 grid grid-cols-2 gap-2.5">
                      <a
                        href={`tel:${customerSupportContent.mobileNumber}`}
                        className="min-h-[44px] rounded-xl bg-[#0D9488] hover:bg-[#0F766E] active:scale-[0.98] text-white text-xs sm:text-sm font-bold tracking-wide flex items-center justify-center gap-2 px-3 transition-all duration-100 touch-manipulation whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
                      >
                        <Phone className="w-4 h-4 shrink-0" />
                        <span>CALL NOW</span>
                      </a>

                      <button
                        type="button"
                        onClick={handleCopyNumber}
                        className={`min-h-[44px] rounded-xl border text-xs sm:text-sm font-bold tracking-wide flex items-center justify-center gap-2 px-3 transition-all duration-100 active:scale-[0.98] touch-manipulation whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${
                          copiedNumber
                            ? 'bg-[#E6F7F5] border-[#5EEAD4] text-[#0F766E]'
                            : 'bg-[#F1F5F9] hover:bg-[#E2E8F0] border-[#CBD5E1] text-[#1E293B]'
                        }`}
                      >
                        {copiedNumber ? (
                          <>
                            <Check className="w-4 h-4 shrink-0 text-[#0F766E]" />
                            <span>COPIED</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-4 h-4 shrink-0 text-[#0F766E]" />
                            <span>COPY NUMBER</span>
                          </>
                        )}
                      </button>
                    </div>
                  </section>
                </motion.div>
              ) : (
                /* Individual FAQ Topic Explanation Screen (Hindi first, Gujarati below) */
                <motion.article
                  key={`faq-topic-${selectedTopic.id}`}
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 12 }}
                  transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-4"
                >
                  {/* Topic Header Card */}
                  <div className="rounded-2xl border border-[#E2E8F0] bg-white shadow-[0_2px_10px_rgba(15,23,42,0.04)] px-4 py-4 flex items-center gap-3">
                    <span className="w-10 h-10 rounded-xl bg-[#E6F7F5] border border-[#99F6E4] flex items-center justify-center shrink-0">
                      {getTopicIcon(selectedTopic.icon)}
                    </span>
                    <div className="min-w-0">
                      <h2 className="text-base sm:text-lg font-bold text-[#1E293B] leading-snug">
                        {selectedTopic.hindiTitle}
                      </h2>
                      <p className="text-sm font-medium text-[#0F766E] mt-0.5 leading-snug">
                        {selectedTopic.gujaratiTitle}
                      </p>
                    </div>
                  </div>

                  {/* Hindi Explanation Section (First) */}
                  <section
                    aria-label="Hindi Explanation"
                    className="rounded-2xl border border-[#E2E8F0] bg-white shadow-[0_2px_10px_rgba(15,23,42,0.04)] p-4 sm:p-5"
                  >
                    <div className="pb-2.5 mb-3 border-b border-[#F1F5F9] flex items-center justify-between">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-[#0F766E]">
                        हिंदी (Hindi)
                      </h3>
                    </div>
                    <div>
                      {selectedTopic.hindiBlocks.map((block, index) =>
                        renderManualBlock(block, index)
                      )}
                    </div>
                  </section>

                  {/* Gujarati Explanation Section (Below) */}
                  <section
                    aria-label="Gujarati Explanation"
                    className="rounded-2xl border border-[#E2E8F0] bg-white shadow-[0_2px_10px_rgba(15,23,42,0.04)] p-4 sm:p-5"
                  >
                    <div className="pb-2.5 mb-3 border-b border-[#F1F5F9] flex items-center justify-between">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-[#EA580C]">
                        ગુજરાતી (Gujarati)
                      </h3>
                    </div>
                    <div>
                      {selectedTopic.gujaratiBlocks.map((block, index) =>
                        renderManualBlock(block, index)
                      )}
                    </div>
                  </section>
                </motion.article>
              )}
            </AnimatePresence>
          </div>
        </main>
      </div>
    </MotionConfig>
  );
};
