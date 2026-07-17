import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function FAQ() {
  const faqs = [
    {
      question: "Is the project DTCP approved?",
      answer: "Yes, Nidhi Avenue is a 100% DTCP approved and RERA registered project, ensuring complete legal transparency and security for your investment."
    },
    {
      question: "What are the plot sizes available?",
      answer: "We offer premium plots in 120 Sq. Yards and 160 Sq. Yards sizes to accommodate your requirements."
    },
    {
      question: "Are bank loans available?",
      answer: "Yes, we have tie-ups with leading nationalized and private banks. Our team will assist you with the entire loan process."
    },
    {
      question: "What amenities are currently completed?",
      answer: "The black-top roads, underground drainage, and electricity lines are completed. The clubhouse and park landscaping are currently under active development."
    },
    {
      question: "How far is it from Yadagirigutta?",
      answer: "Nidhi Avenue is strategically located just 10 minutes away from the Yadagirigutta temple, offering both spiritual proximity and peaceful living."
    }
  ];

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
        <div className="text-center mb-16">
          <h2 className="text-sm font-sans tracking-widest text-primary uppercase mb-3">Queries Answered</h2>
          <h3 className="text-3xl md:text-5xl font-serif text-white">Frequently Asked Questions</h3>
        </div>

        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`} className="border-primary/20">
              <AccordionTrigger className="text-left text-lg font-serif text-white hover:text-primary transition-colors py-6">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed pb-6 text-base font-light">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
