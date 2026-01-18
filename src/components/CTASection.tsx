import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

const benefits = [
  "Verified and background-checked professionals",
  "Secure payment protection",
  "Satisfaction guarantee on every job",
  "24/7 customer support",
];

const CTASection = () => {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-3xl bg-gradient-primary p-10 md:p-16"
        >
          {/* Decorative elements */}
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/10" />
          <div className="absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-white/10" />

          <div className="relative z-10 grid items-center gap-10 lg:grid-cols-2">
            <div>
              <h2 className="mb-4 font-display text-3xl font-bold text-primary-foreground md:text-4xl">
                Ready to get started?
              </h2>
              <p className="mb-8 text-lg text-primary-foreground/80">
                Join thousands of satisfied customers who've found their perfect service provider.
              </p>
              <ul className="mb-8 space-y-3">
                {benefits.map((benefit) => (
                  <li key={benefit} className="flex items-center gap-3 text-primary-foreground/90">
                    <CheckCircle2 className="h-5 w-5 shrink-0" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button
                  size="lg"
                  className="bg-white text-primary hover:bg-white/90"
                >
                  Find a Pro Now
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white/30 bg-transparent text-primary-foreground hover:bg-white/10"
                >
                  Become a Provider
                </Button>
              </div>
            </div>

            <div className="hidden lg:block">
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="relative"
              >
                <div className="mx-auto h-64 w-64 rounded-3xl bg-white/20 backdrop-blur-sm" />
                <div className="absolute -bottom-4 -right-4 h-48 w-48 rounded-2xl bg-white/10 backdrop-blur-sm" />
                <div className="absolute -left-8 top-8 h-32 w-32 rounded-xl bg-white/15 backdrop-blur-sm" />
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
