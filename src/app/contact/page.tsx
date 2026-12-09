import type { Metadata } from "next";
import QuoteForm from "@/components/QuoteForm";
import SectionWrapper from "@/components/SectionWrapper";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export const metadata: Metadata = {
  title: "Get a Free Export Quote — Contact Ambeza",
  description:
    "Get a free export logistics quote within 24 hours. Air freight, ocean freight, customs clearance, door-to-door from India.",
};

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#0A1628] to-[#1e3a5f] text-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h1 className="text-4xl font-bold mb-4">Get a free export quote</h1>
            <p className="text-slate-300 text-lg">We reply within 24 hours. Fixed price, zero hidden charges.</p>
          </div>
        </div>
      </section>

      <SectionWrapper>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Form */}
          <div className="bg-white border border-[#E2E8F0] rounded-2xl p-8 shadow-sm">
            <h2 className="text-2xl font-bold text-[#0A1628] mb-6">Send us your shipment details</h2>
            <QuoteForm />
          </div>

          {/* Offices and FAQs */}
          <div className="space-y-6">
            {/* Offices */}
            <div>
              <h3 className="font-bold text-[#0A1628] mb-3">Our offices</h3>
              <Accordion multiple={false} className="space-y-2">
                {[
                  { city: "Hyderabad", address: "RGIA Air Cargo Complex, Shamshabad, Hyderabad — 500 108" },
                  { city: "Mumbai", address: "JNPT Road, Navi Mumbai, Maharashtra — 400 707" },
                  { city: "Chennai", address: "Chennai Port Trust Area, Chennai — 600 001" },
                  { city: "Delhi NCR", address: "ICD Tughlakabad, New Delhi — 110 044" },
                ].map(({ city, address }) => (
                  <AccordionItem
                    key={city}
                    value={city}
                    className="border border-[#E2E8F0] rounded-xl px-4 data-[state=open]:shadow-sm"
                  >
                    <AccordionTrigger className="text-sm font-semibold text-[#0A1628] hover:no-underline py-3">
                      {city} Office
                    </AccordionTrigger>
                    <AccordionContent className="text-xs text-[#475569] pb-3">
                      {address}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>

            {/* Quick FAQs */}
            <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl p-5 space-y-3">
              {[
                { q: "How fast will I get a quote?", a: "Within 24 hours for standard cargo. For complex or ODC cargo, 48 hours." },
                { q: "Is the quote binding?", a: "Yes — our quotes are fixed price. What we quote is what you pay, no additional charges at the port." },
                { q: "Do I need an IEC to get a quote?", a: "No — you can get a quote without an IEC. You will need one before we can file the Shipping Bill." },
              ].map(({ q, a }) => (
                <div key={q}>
                  <p className="font-semibold text-[#0A1628] text-xs mb-1">{q}</p>
                  <p className="text-xs text-[#475569]">{a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </SectionWrapper>
    </>
  );
}
