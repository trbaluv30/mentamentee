// Plain HTML form fields (server components, zero JS). Browser-native validation
// via `required`, with the same rules enforced again on the server.

import type { ReactNode } from "react";
import { ALL_COUNTRIES, POPULAR_COUNTRIES } from "@/lib/countries";
import type { Option } from "@/lib/options";
import { safeErrorMessage } from "@/lib/safe-error";

export function Fieldset({ legend, step, children }: { legend: string; step?: number; children: ReactNode }) {
  return (
    <fieldset className="rounded-3xl border border-slate-200 bg-white p-5 md:p-8">
      <legend className="sr-only">{legend}</legend>
      <div aria-hidden="true" className="flex items-center gap-3">
        {step !== undefined && (
          <span className="flex h-9 w-9 flex-none items-center justify-center rounded-full bg-slate-950 text-base font-display font-semibold text-white">
            {step}
          </span>
        )}
        <span className="text-xl font-display font-semibold tracking-tight text-slate-950 md:text-2xl">{legend}</span>
      </div>
      <div className="mt-6 grid gap-6 md:grid-cols-2">{children}</div>
    </fieldset>
  );
}

type Base = { name: string; label: string; hint?: string; required?: boolean; wide?: boolean };

const wrap = (wide?: boolean) => (wide ? "md:col-span-2" : "");
const Req = ({ required, hide }: { required?: boolean; hide?: boolean }) =>
  required || hide ? null : <span className="font-normal text-slate-500"> (optional)</span>;

export function TextField({
  name,
  label,
  hint,
  required,
  wide,
  type = "text",
  autoComplete,
  placeholder,
  maxLength = 200,
  inputMode,
  hideOptional,
  pattern,
  title,
}: Base & {
  /** Don't show "(optional)" for fields that are only needed in some cases. */
  hideOptional?: boolean;
  type?: "text" | "email" | "tel" | "url";
  autoComplete?: string;
  placeholder?: string;
  maxLength?: number;
  inputMode?: "text" | "email" | "tel" | "url";
  /** Browser check before sending. The server checks again. */
  pattern?: string;
  /** Message the browser shows when the pattern does not match. */
  title?: string;
}) {
  return (
    <label className={`stack ${wrap(wide)}`}>
      <span className="label">
        {label}
        <Req required={required} hide={hideOptional} />
      </span>
      {hint && <span className="hint">{hint}</span>}
      <input
        className="field"
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        placeholder={placeholder}
        maxLength={maxLength}
        inputMode={inputMode}
        pattern={pattern}
        title={title}
      />
    </label>
  );
}

export function TextArea({ name, label, hint, required, maxLength = 1000 }: Base & { maxLength?: number }) {
  return (
    <label className="block md:col-span-2">
      <span className="label">
        {label}
        <Req required={required} />
      </span>
      {hint && <span className="hint">{hint}</span>}
      <textarea className="field min-h-[132px] resize-y" name={name} required={required} maxLength={maxLength} rows={4} />
    </label>
  );
}

export function SelectField({
  name,
  label,
  hint,
  required,
  wide,
  options,
  defaultValue = "",
}: Base & { options: Option[]; defaultValue?: string }) {
  return (
    <label className={`stack ${wrap(wide)}`}>
      <span className="label">
        {label}
        <Req required={required} />
      </span>
      {hint && <span className="hint">{hint}</span>}
      <select className="field" name={name} required={required} defaultValue={defaultValue}>
        <option value="" disabled={required}>
          Choose…
        </option>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </label>
  );
}

/** Every country, with the most common ones first. */
export function CountryField({ name, label, hint, required, wide, defaultValue = "" }: Base & { defaultValue?: string }) {
  return (
    <label className={`stack ${wrap(wide)}`}>
      <span className="label">
        {label}
        <Req required={required} />
      </span>
      {hint && <span className="hint">{hint}</span>}
      <select className="field" name={name} required={required} defaultValue={defaultValue} autoComplete="country">
        <option value="" disabled={required}>
          Choose your country…
        </option>
        <optgroup label="Most common">
          {POPULAR_COUNTRIES.map((o) => (
            <option key={`p-${o.value}`} value={o.value}>
              {o.label}
            </option>
          ))}
        </optgroup>
        <optgroup label="All countries">
          {ALL_COUNTRIES.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </optgroup>
      </select>
    </label>
  );
}

export function ChoiceGroup({
  name,
  label,
  hint,
  options,
  type = "checkbox",
  required,
  defaultValues = [],
  columns = 2,
}: Base & { options: Option[]; type?: "checkbox" | "radio"; defaultValues?: string[]; columns?: 1 | 2 | 3 }) {
  const cols = { 1: "", 2: "sm:grid-cols-2", 3: "sm:grid-cols-2 lg:grid-cols-3" }[columns];
  return (
    <fieldset className="md:col-span-2">
      <legend className="label">
        {label}
        <Req required={required} />
      </legend>
      {hint && <span className="hint">{hint}</span>}
      <div className={`mt-2 grid gap-2 ${cols}`}>
        {options.map((o, i) => (
          <label key={o.value} className="choice">
            <input
              type={type}
              name={name}
              value={o.value}
              defaultChecked={defaultValues.includes(o.value)}
              // A radio group is required through any one of its inputs.
              required={type === "radio" && required && i === 0}
            />
            <span>{o.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function Checkbox({
  name,
  required,
  children,
}: {
  name: string;
  required?: boolean;
  children: ReactNode;
}) {
  return (
    <label className="flex cursor-pointer gap-3 text-[15px] leading-relaxed text-slate-800 md:col-span-2">
      <input type="checkbox" name={name} value="yes" required={required} className="mt-0.5 h-6 w-6 flex-none accent-teal-700" />
      <span>{children}</span>
    </label>
  );
}

/** Spam trap: hidden from people and screen readers, bots fill it in. */
export function Honeypot() {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
      <label>
        Website
        <input type="text" name="website" tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  );
}

/** Fills the hidden timezone field (one tiny inline script; the form still works without it). */
export function TimezoneInput() {
  return (
    <>
      <input type="hidden" name="tz" id="tz" />
      <script
        dangerouslySetInnerHTML={{
          __html:
            "try{document.getElementById('tz').value=Intl.DateTimeFormat().resolvedOptions().timeZone}catch(e){}",
        }}
      />
    </>
  );
}

export function FormError({ message: raw }: { message?: string }) {
  const message = safeErrorMessage(raw);
  if (!message) return null;
  return (
    <div role="alert" className="rounded-2xl border-2 border-red-300 bg-red-50 p-4 text-red-900">
      <p className="font-bold">Please check your answers</p>
      <p className="mt-1">{message}.</p>
    </div>
  );
}

export function SubmitButton({ children }: { children: ReactNode }) {
  return (
    <button
      type="submit"
      className="inline-flex min-h-[60px] w-full items-center justify-center rounded-full bg-teal-700 px-8 text-xl font-bold text-white hover:bg-teal-800 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal-600/40 sm:w-auto"
    >
      {children}
    </button>
  );
}

/**
 * Date of birth as three dropdowns (day, month, year). Dropdowns avoid the DD/MM vs MM/DD mix-up,
 * work on every phone, and need no date-picker script.
 */
export function DateOfBirthField({
  months,
  years,
  hint,
}: {
  months: string[];
  years: number[];
  hint?: ReactNode;
}) {
  return (
    <fieldset className="stack">
      <legend className="label">Your date of birth</legend>
      {hint && <span className="hint">{hint}</span>}
      <div className="stack-end grid grid-cols-3 gap-2 lg:gap-3">
        <label className="block">
          <span className="sr-only">Day</span>
          <select className="field mt-0 px-2.5 lg:px-3.5" name="dob_day" id="dob_day" required autoComplete="bday-day" defaultValue="">
            <option value="" disabled>
              Day
            </option>
            {Array.from({ length: 31 }, (_, i) => (
              <option key={i + 1} value={i + 1}>
                {i + 1}
              </option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="sr-only">Month</span>
          <select className="field mt-0 px-2.5 lg:px-3.5" name="dob_month" id="dob_month" required autoComplete="bday-month" defaultValue="">
            <option value="" disabled>
              Month
            </option>
            {months.map((m, i) => (
              <option key={m} value={i + 1}>
                {m.slice(0, 3)}
              </option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="sr-only">Year</span>
          <select className="field mt-0 px-2.5 lg:px-3.5" name="dob_year" id="dob_year" required autoComplete="bday-year" defaultValue="">
            <option value="" disabled>
              Year
            </option>
            {years.map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>
        </label>
      </div>
      <p id="dob_note" aria-live="polite" className="mt-2 empty:hidden rounded-xl bg-amber-50 px-3.5 py-2.5 text-[15px] font-semibold text-amber-950" />
    </fieldset>
  );
}

/**
 * Small inline script (progressive enhancement): once a full date of birth is chosen, it shows the
 * parent or guardian box only to people under 18 and makes those fields required. Without JavaScript
 * the box always shows and the server still checks everything.
 */
export function DobScript({ minAge, adultAge }: { minAge: number; adultAge: number }) {
  const js = `(function(){try{
var g=function(i){return document.getElementById(i)};
var box=g('guardian_box'),note=g('dob_note'),li=g('linkedin_box');if(!box||!note)return;
var req=box.querySelectorAll('input[name^="guardian_"]');
function age(){var d=+g('dob_day').value,m=+g('dob_month').value,y=+g('dob_year').value;if(!d||!m||!y)return null;
var t=new Date(),a=t.getFullYear()-y;if(t.getMonth()+1<m||(t.getMonth()+1===m&&t.getDate()<d))a--;return a}
function run(){var a=age(),minor=a!==null&&a>=${minAge}&&a<${adultAge};
box.hidden=!minor;if(li)li.hidden=!(a!==null&&a>=${adultAge});for(var i=0;i<req.length;i++)req[i].required=minor;
note.textContent=a===null?'':a<${minAge}?'You need to be ${minAge} or older to join. Please come back when you turn ${minAge}.':'';}
['dob_day','dob_month','dob_year'].forEach(function(i){g(i).addEventListener('change',run)});run();
}catch(e){}})();`;
  return <script dangerouslySetInnerHTML={{ __html: js }} />;
}
