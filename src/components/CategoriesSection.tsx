import { motion } from "framer-motion";
import { 
  Wrench, 
  Sparkles, 
  Truck, 
  PaintBucket, 
  Zap, 
  Hammer,
  LucideIcon 
} from "lucide-react";

interface Category {
  name: string;
  icon: LucideIcon;
  description: string;
  count: string;
}

const categories: Category[] = [
  { name: "Home Repairs", icon: Wrench, description: "Plumbing, HVAC & more", count: "2,400+ pros" },
  { name: "Cleaning", icon: Sparkles, description: "Home & office cleaning", count: "1,800+ pros" },
  { name: "Moving & Delivery", icon: Truck, description: "Local moves & hauling", count: "950+ pros" },
  { name: "Painting", icon: PaintBucket, description: "Interior & exterior", count: "720+ pros" },
  { name: "Electrical", icon: Zap, description: "Wiring & installations", count: "580+ pros" },
  { name: "Handyman", icon: Hammer, description: "General repairs & tasks", count: "1,200+ pros" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

const CategoriesSection = () => {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <h2 className="mb-4 font-display text-3xl font-bold md:text-4xl">
            Browse by category
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            From quick fixes to major projects, find the right professional for any job
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {categories.map((category) => (
            <motion.div
              key={category.name}
              variants={itemVariants}
              whileHover={{ y: -4 }}
              className="group cursor-pointer rounded-2xl bg-card p-6 shadow-soft transition-shadow hover:shadow-medium"
            >
              <div className="mb-4 flex items-start justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-primary text-primary-foreground">
                  <category.icon className="h-6 w-6" />
                </div>
                <span className="text-sm text-muted-foreground">{category.count}</span>
              </div>
              <h3 className="mb-1 font-display text-lg font-semibold group-hover:text-primary">
                {category.name}
              </h3>
              <p className="text-sm text-muted-foreground">{category.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default CategoriesSection;
