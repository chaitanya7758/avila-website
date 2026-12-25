import EnquiryForm from "@/components/EnquiryForm";
import { contact, whatsappHref } from "@/lib/site";

// The enquiry section closes every page. On phones the form comes straight after the heading.
export default function Enquire({ title = "Plan your next trip", preset }: { title?: string; preset?: string }) {
  const whatsapp = whatsappHref(preset ? `Hello Avila, I'd like to know more about ${preset.replace("Group tour: ", "the group tour ")}.` : "Hello Avila, I'd like to plan a trip.");
  return (
    <section className="section enquire" id="enquire">
      <div className="wrap enquire-grid">
        <h2>{title}</h2>
        <div className="enquire-form"><EnquiryForm preset={preset} /></div>
        <div className="enquire-info">
          <ol className="steps">
            <li><b>Tell us the brief.</b> Where, when, who&apos;s travelling and the budget.</li>
            <li><b>Get a plan within 24 hours.</b> A costed day-by-day itinerary, revised until it feels right.</li>
            <li><b>Travel with back-up.</b> One named travel manager, on call until you&apos;re home.</li>
          </ol>
          <div className="direct">
            <a href={contact.phoneHref}>{contact.phone}</a>
            {whatsapp && <a href={whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp us</a>}
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
            <span>Open {contact.hours}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
