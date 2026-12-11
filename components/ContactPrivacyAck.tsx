import { Checkbox } from "@/components/fields";
import { CONTACT_NOTICE_WHY, ackName } from "@/lib/contact-privacy";

/** "Your contact details stay private" card with one required tick box per statement. Works without JavaScript. */
export function ContactPrivacyAck({ items }: { items: readonly string[] }) {
  return (
    <section
      aria-labelledby="contact-privacy-title"
      className="rounded-3xl border-2 border-teal-700 bg-white p-5 md:p-8"
    >
      <h2
        id="contact-privacy-title"
        className="text-xl font-display font-semibold tracking-tight text-slate-950 md:text-2xl"
      >
        Your contact details stay private
      </h2>
      <p className="mt-2 text-base leading-relaxed text-slate-700 md:text-lg">{CONTACT_NOTICE_WHY}</p>
      <p className="mt-2 text-base font-semibold text-slate-900 md:text-lg">Please read and tick each box.</p>
      <div className="mt-5 space-y-4">
        {items.map((text, i) => (
          <Checkbox key={ackName(i)} name={ackName(i)} required>
            {text}
          </Checkbox>
        ))}
      </div>
    </section>
  );
}
