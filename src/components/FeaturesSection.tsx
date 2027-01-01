import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { content } from '../content';
import { Check, Phone, Volume2, Clock, MicOff, Grid3X3 } from 'lucide-react';

export const FeaturesSection: React.FC = () => {
  const { features } = content;

  // Typewriter effect state for "Reclaim your time"
  const summaryText =
    'Caller reported sudden boiler leak in basement. Verified service address at 42 Elm St. Confirmed diagnostic slot for Tuesday 9:30 AM with master tech.';
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timeout: NodeJS.Timeout;
    if (!isDeleting && displayText.length < summaryText.length) {
      timeout = setTimeout(() => {
        setDisplayText(summaryText.slice(0, displayText.length + 1));
      }, 40);
    } else if (!isDeleting && displayText.length === summaryText.length) {
      timeout = setTimeout(() => {
        setIsDeleting(true);
      }, 2600);
    } else if (isDeleting && displayText.length > 0) {
      timeout = setTimeout(() => {
        setDisplayText(summaryText.slice(0, displayText.length - 2));
      }, 20);
    } else if (isDeleting && displayText.length === 0) {
      timeout = setTimeout(() => {
        setIsDeleting(false);
      }, 600);
    }
    return () => clearTimeout(timeout);
  }, [displayText, isDeleting]);

  return (
    <section id="features" className="w-full pt-[110px] sm:pt-[140px] md:pt-[160px] pb-[140px] bg-white">
      <div className="max-w-[1187px] mx-auto px-4">
        {/* Section Heading: 52px, weight 400, letter-spacing -0.03em */}
        <motion.div
          initial={{ opacity: 0, filter: 'blur(12px)', y: 24 }}
          whileInView={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="text-center pt-6 sm:pt-10 md:pt-12 mb-14"
        >
          <h2 className="pt-4 sm:pt-6 md:pt-8 text-3xl sm:text-4xl md:text-[52px] font-display font-normal text-[#0F172A] tracking-[-0.03em] leading-[1.15]">
            {features.h2}
          </h2>
        </motion.div>

        {/* 1. Wide Card (987x580, radius 60, surface #F8FAFC, soft diffuse shadow, no visible borders) */}
        <motion.div
          initial={{ opacity: 0, filter: 'blur(16px)', y: 24 }}
          whileInView={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="w-full max-w-[987px] mx-auto bg-[#F8FAFC] rounded-2xl border border-[#E2E8F0] p-6 sm:p-10 relative overflow-hidden flex flex-col items-center shadow-none min-h-[620px]"
        >
          <div className="relative z-10 w-full flex items-center justify-center py-3">
            <div className="w-full max-w-[300px] mx-auto rounded-[34px] border-[6px] border-[#0F172A] bg-white p-4 shadow-[0_20px_50px_rgba(15,23,42,0.12)]">
              <div className="flex items-center justify-between px-1 text-[11px] font-semibold text-[#0F172A]">
                <span>9:41</span>
                <span className="flex items-center gap-1.5" aria-label="Signal and battery">
                  <span className="flex items-end gap-[2px] h-3" aria-hidden="true">
                    <span className="w-[3px] h-1.5 rounded-sm bg-[#475569]" />
                    <span className="w-[3px] h-2 rounded-sm bg-[#475569]" />
                    <span className="w-[3px] h-2.5 rounded-sm bg-[#475569]" />
                    <span className="w-[3px] h-3 rounded-sm bg-[#475569]" />
                  </span>
                  <span className="relative w-[17px] h-[9px] border border-[#475569] rounded-[2px]" aria-hidden="true">
                    <span className="absolute top-[1px] bottom-[1px] left-[1px] w-[70%] bg-[#475569] rounded-[1px]" />
                    <span className="absolute -right-[3px] top-[2px] h-[3px] w-[2px] bg-[#475569] rounded-r-sm" />
                  </span>
                </span>
              </div>

              <div className="mt-3 border-b border-[#E2E8F0] pb-3 text-center">
                <span className="text-[12px] font-semibold text-[#0F172A]">Appsian Voice · Main line</span>
              </div>

              <div className="flex flex-col items-center pt-5">
                <div className="w-16 h-16 rounded-full bg-[#EFF6FF] text-[#1D4ED8] flex items-center justify-center text-[17px] font-semibold">JM</div>
                <h3 className="mt-3 text-lg font-semibold text-[#0F172A] tracking-tight">Jamie Morgan</h3>
                <p className="mt-1 flex items-center gap-1.5 text-xs text-[#64748B]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB]" />
                  Backup active · <span className="tabular-nums">00:18</span>
                </p>
              </div>

              <div className="mt-7 flex h-10 items-center justify-center gap-[3px]" aria-label="Call audio waveform">
                {Array.from({ length: 28 }, (_, index) => (
                  <span
                    key={index}
                    className="w-[4px] rounded-full"
                    style={{
                      height: `${10 + ((index * 11) % 22)}px`,
                      backgroundColor: index % 4 === 0 ? '#93C5FD' : '#2563EB',
                    }}
                  />
                ))}
              </div>

              <div className="mt-7 grid grid-cols-3 gap-2">
                {[
                  { label: 'Mute', Icon: MicOff },
                  { label: 'Keypad', Icon: Grid3X3 },
                  { label: 'Speaker', Icon: Volume2 },
                ].map(({ label, Icon }) => (
                  <div key={label} className="flex flex-col items-center gap-2">
                    <div className="w-11 h-11 rounded-full border border-[#E2E8F0] bg-[#F8FAFC] text-[#475569] flex items-center justify-center">
                      <Icon className="w-[17px] h-[17px] stroke-[1.7]" />
                    </div>
                    <span className="text-[10px] text-[#64748B]">{label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <p className="relative z-10 text-[11px] text-[#64748B] text-center mt-1">
            Example rollover screen (not a live call).
          </p>

          <div className="relative z-10 text-center max-w-xl mx-auto pt-5">
            <h3 className="text-2xl sm:text-[24px] font-semibold text-[#0F172A] tracking-tight mb-2">
              {features.bigCard.title}
            </h3>
            <p className="text-[15px] sm:text-[16px] leading-[25px] text-[#475569]">
              {features.bigCard.blurb}
            </p>
          </div>
        </motion.div>

        {/* 2. Two Half-Width Cards (485x430, radius 50, 16px gap, no borders, soft diffuse shadow) */}
        <div className="max-w-[987px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
          {/* Left Card: Reclaim your time (485x430, radius 50) */}
          <motion.div
            initial={{ opacity: 0, filter: 'blur(14px)', y: 24 }}
            whileInView={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="w-full md:w-[485px] h-[430px] bg-[#F8FAFC] rounded-[50px] p-6 sm:p-8 flex flex-col justify-between shadow-[0_10px_40px_rgba(15,23,42,0.06)] relative overflow-hidden"
          >
            {/* Mockup with "Mark as complete" chip and typewriter summary, bleeding off bottom */}
            <div className="bg-white rounded-3xl p-5 shadow-sm flex-1 flex flex-col justify-between mb-4">
              <div>
                <div className="flex items-center justify-between mb-3.5">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#2563EB]" />
                    <span className="text-xs font-semibold text-slate-800">
                      AI Call Summary
                    </span>
                  </div>
                  <div className="flex items-center gap-1 bg-[#EFF6FF] text-[#1D4ED8] text-[10px] font-medium px-2 py-0.5 rounded-full">
                    <Check className="w-3 h-3" />
                    <span>Mark as complete</span>
                  </div>
                </div>

                {/* Rich text box with typewriter effect */}
                <div className="bg-[#FAFBFD] rounded-xl p-3 min-h-[96px] text-xs text-slate-700 leading-relaxed font-sans">
                  <span>{displayText}</span>
                  <span className="inline-block w-1.5 h-3.5 bg-[#1D4ED8] ml-0.5 animate-pulse" />
                </div>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-slate-100 text-[10px] text-slate-400">
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3" /> Duration: 2m 14s
                </span>
                <span>Dispatched to technician</span>
              </div>
            </div>

            {/* Title & Blurb */}
            <div>
              <h3 className="text-xl sm:text-[24px] font-display font-medium text-[#0F172A] tracking-tight mb-1">
                {features.card1.title}
              </h3>
              <p className="text-[16px] leading-[25px] text-[#0F172A]/85">
                {features.card1.blurb}
              </p>
            </div>
          </motion.div>

          {/* Right Card: Stay on top of every call (485x430, radius 50) */}
          <motion.div
            initial={{ opacity: 0, filter: 'blur(14px)', y: 24 }}
            whileInView={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="w-full md:w-[485px] h-[430px] bg-[#F8FAFC] rounded-[50px] p-6 sm:p-8 flex flex-col justify-between shadow-[0_10px_40px_rgba(15,23,42,0.06)] relative overflow-hidden"
          >
            {/* Mockup with two call rows (Booked, Escalated) & skeleton lines */}
            <div className="bg-white rounded-3xl p-5 shadow-sm flex-1 flex flex-col justify-center space-y-3 mb-4">
              {/* Row 1: Booked */}
              <div className="p-3 bg-[#FAFBFD] rounded-xl flex items-center justify-between">
                <div className="space-y-1.5 flex-1 pr-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-slate-800">
                      Sarah Jenkins
                    </span>
                    <span className="text-[10px] text-slate-400">· 11:42 AM</span>
                  </div>
                  {/* Skeleton lines */}
                  <div className="w-4/5 h-2 bg-slate-200/80 rounded-full" />
                  <div className="w-2/5 h-1.5 bg-slate-100 rounded-full" />
                </div>
                <span className="text-[10px] font-semibold text-[#1D4ED8] bg-[#2563EB]/30 px-2.5 py-1 rounded-full whitespace-nowrap">
                  Booked
                </span>
              </div>

              {/* Row 2: Escalated */}
              <div className="p-3 bg-[#FAFBFD] rounded-xl flex items-center justify-between">
                <div className="space-y-1.5 flex-1 pr-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-slate-800">
                      Highland Dental Clinic
                    </span>
                    <span className="text-[10px] text-slate-400">· 01:15 PM</span>
                  </div>
                  {/* Skeleton lines */}
                  <div className="w-3/4 h-2 bg-slate-200/80 rounded-full" />
                  <div className="w-1/2 h-1.5 bg-slate-100 rounded-full" />
                </div>
                <span className="text-[10px] font-semibold text-[#475569] bg-[#F8FAFC] px-2.5 py-1 rounded-full whitespace-nowrap">
                  Escalated
                </span>
              </div>
            </div>

            {/* Title & Blurb */}
            <div>
              <h3 className="text-xl sm:text-[24px] font-display font-medium text-[#0F172A] tracking-tight mb-1">
                {features.card2.title}
              </h3>
              <p className="text-[16px] leading-[25px] text-[#0F172A]/85">
                {features.card2.blurb}
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
