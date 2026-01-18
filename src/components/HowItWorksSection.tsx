import { motion } from "framer-motion";
import { Search, UserCheck, Calendar } from "lucide-react";

const steps = [
  {
    icon: Search,
    title: "Tell us what you need",
    description: "Describe your project or choose from popular services. Our smart matching finds the best pros for your specific needs.",
  },
  {
    icon: UserCheck,
    title: "Get matched with pros",
    description: "Review profiles, ratings, and verified reviews. Compare quotes and choose the professional that fits your budget.",
  },
  {
    icon: Calendar,
    title: "Book and get it done",
    description: "Schedule at your convenience and pay securely through the platform. Your satisfaction is guaranteed.",
  },
];

const HowItWorksSection = () => {
  return (
    <section className="bg-secondary py-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="mb-4 font-display text-3xl font-bold md:text-4xl">
            How it works
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            Getting help has never been easier. Three simple steps to connect with trusted professionals.
          </p>
        </motion.div>

        <div className="relative">
          {/* Connection line */}
          <div className="absolute left-1/2 top-12 hidden h-0.5 w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-border to-transparent lg:block" />

          <div className="grid gap-8 lg:grid-cols-3">
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15, duration: 0.5 }}
                className="relative text-center"
              >
                <div className="relative z-10 mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-card shadow-soft">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-primary">
                    <step.icon className="h-7 w-7 text-primary-foreground" />
                  </div>
                  <div className="absolute -bottom-2 -right-2 flex h-8 w-8 items-center justify-center rounded-full bg-accent text-sm font-bold text-accent-foreground">
                    {index + 1}
                  </div>
                </div>
                <h3 className="mb-3 font-display text-xl font-semibold">{step.title}</h3>
                <p className="mx-auto max-w-xs text-muted-foreground">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
