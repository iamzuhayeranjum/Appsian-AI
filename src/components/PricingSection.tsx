import React, { useState } from 'react';
import { Check } from 'lucide-react';

interface PricingSectionProps {
  onPlanSelect: (planName: string) => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({ onPlanSelect }) => {
  const [selectedOption, setSelectedOption] = useState<'pilot' | 'custom'>('pilot');
  const isPilot = selectedOption === 'pilot';

  const handleContinue = () => {
    onPlanSelect(isPilot ? 'Founding Pilot' : 'Multi-van / after-hours · Custom GBP');
  };

  return (
    <section id="pricing" className="w-full bg-[#F8FAFC] py-20 sm:py-24 px-4 sm:px-6">
      <div className="w-full max-w-[1100px] mx-auto">
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-[0.92fr_1.08fr] gap-8 lg:gap-10">
          <div className="min-w-0">
            <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 sm:p-6">
              <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#E2E8F0]">
                <div>
                  <p className="text-[11px] font-semibold text-[#0F172A]">Appsian · SMS summary</p>
                  <p className="mt-0.5 text-[10px] text-[#64748B]">Example call notification</p>
                </div>
                <span className="text-[10px] text-[#64748B] tabular-nums">9:41</span>
              </div>

              <div className="pt-5">
                <p className="text-[13px] font-semibold text-[#0F172A]">New call enquiry</p>
                <p className="mt-1 text-[12px] leading-5 text-[#475569]">
                  A caller has been captured by the backup receptionist.
                </p>
              </div>

              <dl className="mt-5 divide-y divide-[#E2E8F0]">
                <div className="flex items-start justify-between gap-4 py-3">
                  <dt className="text-xs text-[#64748B]">Caller</dt>
                  <dd className="text-xs font-medium text-[#0F172A] text-right">Jamie Morgan</dd>
                </div>
                <div className="flex items-start justify-between gap-4 py-3">
                  <dt className="text-xs text-[#64748B]">Postcode</dt>
                  <dd className="text-xs font-medium text-[#0F172A] text-right tabular-nums">M1 4AB</dd>
                </div>
                <div className="flex items-start justify-between gap-4 py-3">
                  <dt className="text-xs text-[#64748B]">Issue</dt>
                  <dd className="text-xs font-medium text-[#0F172A] text-right">Roof repair enquiry</dd>
                </div>
                <div className="flex items-start justify-between gap-4 py-3">
                  <dt className="text-xs text-[#64748B]">Callback status</dt>
                  <dd className="text-xs font-medium text-[#0F172A] text-right">Awaiting team callback</dd>
                </div>
              </dl>
            </div>
            <p className="mt-3 text-[11px] text-[#64748B]">Sample SMS dispatch after rollover.</p>
          </div>

          <div className="min-w-0 flex flex-col">
            <div className="text-[10px] font-semibold tracking-[0.12em] text-[#64748B]">
              FOUNDING PILOT · UK TRADE
            </div>
            <h2 className="mt-3 text-[28px] sm:text-[32px] leading-[1.12] tracking-[-0.03em] font-semibold text-[#0F172A]">
              Backup Receptionist Pilot
            </h2>
            <p className="mt-2 text-sm leading-6 text-[#475569]">
              Your team answers first; AI catches overflow and after-hours calls.
            </p>

            <ul className="mt-6 space-y-3 text-[13px] leading-5 text-[#0F172A]">
              {[
                'Priority ring-no-answer & after-hours rollover',
                'Captures name, phone, UK postcode & job urgency',
                'Instant SMS/email summary + Missed-Call Text-Back',
              ].map((feature) => (
                <li key={feature} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" strokeWidth={2} />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            <fieldset className="mt-7 space-y-2.5">
              <legend className="sr-only">Choose your pilot option</legend>
              <label className={`flex items-center gap-3 rounded-xl border px-4 py-3.5 cursor-pointer transition-colors ${isPilot ? 'border-[#2563EB] bg-[#EFF6FF]' : 'border-[#E2E8F0] bg-white hover:bg-[#F8FAFC]'}`}>
                <input
                  type="radio"
                  name="founding-pilot-option"
                  value="pilot"
                  checked={isPilot}
                  onChange={() => setSelectedOption('pilot')}
                  className="h-4 w-4 shrink-0 accent-[#2563EB]"
                />
                <span className="flex-1 text-sm font-medium text-[#0F172A]">Founding Pilot</span>
                <span className="text-sm font-semibold text-[#0F172A] tabular-nums">£0 setup</span>
              </label>

              <label className={`flex items-center gap-3 rounded-xl border px-4 py-3.5 cursor-pointer transition-colors ${!isPilot ? 'border-[#2563EB] bg-[#EFF6FF]' : 'border-[#E2E8F0] bg-white hover:bg-[#F8FAFC]'}`}>
                <input
                  type="radio"
                  name="founding-pilot-option"
                  value="custom"
                  checked={!isPilot}
                  onChange={() => setSelectedOption('custom')}
                  className="h-4 w-4 shrink-0 accent-[#2563EB]"
                />
                <span className="flex-1 text-sm font-medium text-[#0F172A]">Multi-van / after-hours</span>
                <span className="text-sm font-semibold text-[#0F172A]">Custom GBP</span>
              </label>
            </fieldset>

            <div className="mt-6">
              <button
                type="button"
                onClick={handleContinue}
                className="w-full min-h-12 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] px-5 py-3 text-sm font-semibold text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
              >
                {isPilot ? 'Start £0-Setup Pilot' : 'Discuss Custom GBP Plan'}
              </button>
              <p className="mt-3 text-[11px] leading-5 text-[#64748B]">
                £0 Appsian fee in month 1; third-party carrier/AI usage applies.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
