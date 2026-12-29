import {
  demo,
  faqs,
  fits,
  hero,
  howItWorks,
  links,
  notFit,
  pricing,
  problem,
  proofLine,
} from "@/data/leadRescue";

const external = { target: "_blank", rel: "noopener noreferrer" };

export default function LeadRescue() {
  return (
    <section id="lead-rescue" className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 py-20 scroll-mt-20">
      <div className="flex items-center gap-4 mb-4">
        <span className="w-8 h-px bg-accent" />
        <span className="text-xs font-semibold tracking-[0.2em] uppercase text-accent">
          {hero.eyebrow}
        </span>
      </div>
      <h2 className="text-3xl md:text-5xl font-bold mb-5 max-w-[24ch] leading-tight">{hero.headline}</h2>
      <p className="text-muted max-w-[62ch] leading-relaxed">{hero.subhead}</p>
      <div className="flex flex-col sm:flex-row gap-4 mt-8">
        <a href="#lead-rescue-demo" className="btn-pill btn-primary text-center">
          See a demo on your phone
        </a>
        <a href={links.audit} {...external} className="btn-pill btn-outline text-center">
          Get a free audit
        </a>
      </div>
      <p className="text-xs text-muted mt-4">{hero.note}</p>
      <p className="text-sm font-semibold mt-6">{proofLine}</p>

      <div className="mt-16">
        <h3 className="text-2xl font-bold mb-4">{problem.heading}</h3>
        {problem.paragraphs.map((text) => (
          <p key={text} className="text-sm text-muted max-w-[68ch] leading-relaxed mb-4">
            {text}
          </p>
        ))}
      </div>

      <div className="mt-12">
        <h3 className="text-2xl font-bold mb-6">{howItWorks.heading}</h3>
        <ol className="grid grid-cols-1 md:grid-cols-5 border-t border-l border-card-border">
          {howItWorks.steps.map((step, i) => (
            <li key={step.title} className="p-6 border-b border-r border-card-border">
              <span className="text-4xl font-bold text-accent/15 leading-none block mb-3 font-mono">
                0{i + 1}
              </span>
              <h4 className="font-bold text-sm mb-2">{step.title}</h4>
              <p className="text-xs text-muted leading-relaxed">{step.body}</p>
            </li>
          ))}
        </ol>
        <p className="text-xs text-muted max-w-[80ch] leading-relaxed mt-4">{howItWorks.voiceNote}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-16">
        <div>
          <h3 className="text-2xl font-bold mb-4">{fits.heading}</h3>
          <p className="text-sm text-muted leading-relaxed mb-5">{fits.body}</p>
          <p className="text-sm font-semibold mb-2">Good fit if:</p>
          <ul className="space-y-2">
            {fits.list.map((item) => (
              <li key={item} className="text-xs text-muted flex items-center gap-3 py-1.5 border-b border-card-border/50">
                <span className="text-accent text-[10px] shrink-0">&rarr;</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-2xl font-bold mb-4">{notFit.heading}</h3>
          <p className="text-sm text-muted leading-relaxed">{notFit.body}</p>
        </div>
      </div>

      <div className="mt-16">
        <h3 className="text-2xl font-bold mb-6">{pricing.heading}</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 border-t border-l border-card-border">
          {pricing.tiers.map((tier) => (
            <div key={tier.name} className="p-8 border-b border-r border-card-border">
              <h4 className="font-bold mb-2">{tier.name}</h4>
              <p className="text-lg font-bold text-accent mb-3">{tier.price}</p>
              <p className="text-xs text-muted leading-relaxed">{tier.body}</p>
            </div>
          ))}
        </div>
        <p className="text-xs text-muted max-w-[80ch] leading-relaxed mt-4 mb-6">{pricing.note}</p>
        <a href={links.fit} className="btn-pill btn-primary inline-block text-center">
          Check if my shop fits
        </a>
      </div>

      <div id="lead-rescue-demo" className="mt-16 border border-card-border p-8 md:p-12 scroll-mt-24">
        <h3 className="text-2xl font-bold mb-3">{demo.heading}</h3>
        <p className="text-sm text-muted max-w-[65ch] leading-relaxed mb-6">{demo.body}</p>
        <a href={links.demo} className="btn-pill btn-primary inline-block text-center">
          Show me the demo
        </a>
        <p className="text-xs text-muted mt-4">
          Opens an email to hicksdigital.dev@gmail.com with the details to fill in.
        </p>
      </div>

      <div className="mt-16">
        <h3 className="text-2xl font-bold mb-6">Lead Rescue questions</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-card-border">
          {faqs.map((faq) => (
            <div key={faq.question} className="p-8 border-b border-r border-card-border">
              <h4 className="font-bold text-sm mb-3">{faq.question}</h4>
              <p className="text-sm text-muted leading-relaxed">{faq.answer}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
