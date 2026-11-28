import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Gift } from "lucide-react";

const GiftCardSection = () => {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [activeTab, setActiveTab] = useState<"gift-cards" | "packages">("gift-cards");

  const giftPackages = [
    {
      name: "10-Class Combined Pack",
      description: "A mix of mat and reformer classes.",
      url: "https://momence.com/Pureform-Movement/membership/10-Class-Pack---Combined/961295/gift",
    },
    {
      name: "4-Class Reformer Pack",
      description: "Four reformer classes to share.",
      url: "https://momence.com/Pureform-Movement/membership/4-Class-Pack---Reformer/557099/gift",
    },
    {
      name: "4-Class Mat Pack",
      description: "Four mat classes to share.",
      url: "https://momence.com/Pureform-Movement/membership/4-Class-Pack---Mat/557102/gift",
    },
    {
      name: "Unlimited Membership",
      description: "Unlimited mat and reformer classes.",
      url: "https://momence.com/Pureform-Movement/membership/Unlimited-Membership-(Mat-%26-Reformer)/557092/gift",
    },
  ];

  useEffect(() => {
    const resizeGiftCardFrame = (event: MessageEvent) => {
      const data = event.data;
      if (!data || typeof data !== "object") return;

      const height = Number(data.height);
      const type = data.type;
      const iframe = iframeRef.current;
      if (
        !type ||
        !String(type).includes("iframe_gift_cards_123151_resize") ||
        !Number.isFinite(height) ||
        !iframe
      ) {
        return;
      }

      iframe.style.height = `${height}px`;
    };

    window.addEventListener("message", resizeGiftCardFrame);
    return () => window.removeEventListener("message", resizeGiftCardFrame);
  }, []);

  return (
    <section id="gift-cards" className="section-spacing section-padding bg-background">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <Gift className="mx-auto text-primary mb-4" size={32} />
          <h2 className="font-display text-3xl md:text-4xl font-light text-foreground mb-4">
            Give the Gift of <span className="italic">Movement</span>
          </h2>
          <p className="font-body text-sm text-muted-foreground font-light max-w-md mx-auto leading-relaxed">
            Share the experience of Pureform Movement with someone you love. Gift cards are perfect for birthdays, celebrations, or just because.
          </p>
        </motion.div>
        <div className="mb-8 flex flex-wrap justify-center gap-2" role="tablist" aria-label="Choose a gift">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "gift-cards"}
            onClick={() => setActiveTab("gift-cards")}
            className={`rounded-full px-5 py-2.5 font-body text-sm tracking-wide transition-colors ${activeTab === "gift-cards" ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:text-foreground"}`}
          >
            Gift Cards
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "packages"}
            onClick={() => setActiveTab("packages")}
            className={`rounded-full px-5 py-2.5 font-body text-sm tracking-wide transition-colors ${activeTab === "packages" ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:text-foreground"}`}
          >
            Gift a Package
          </button>
        </div>

        {activeTab === "gift-cards" ? (
          <iframe
            ref={iframeRef}
            id="iframe_gift_cards_123151"
            src="https://momence.com/gcc/123151"
            title="Pureform Movement gift cards"
            className="block w-full border-0 mix-blend-multiply"
            height="780"
            allowFullScreen
            scrolling="no"
          />
        ) : (
          <div role="tabpanel" className="grid gap-5 sm:grid-cols-2">
            {giftPackages.map((giftPackage) => (
              <article key={giftPackage.name} className="flex flex-col rounded-2xl border border-border bg-card p-6 text-center">
                <h3 className="mb-2 font-display text-xl font-medium text-foreground">{giftPackage.name}</h3>
                <p className="mb-5 flex-1 font-body text-sm font-light text-muted-foreground">{giftPackage.description}</p>
                <a
                  href={giftPackage.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-primary px-5 py-2.5 font-body text-sm font-medium tracking-wide text-primary-foreground transition-opacity hover:opacity-90"
                >
                  Give this as a gift
                </a>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default GiftCardSection;
