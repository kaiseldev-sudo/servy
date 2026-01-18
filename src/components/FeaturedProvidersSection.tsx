import { motion } from "framer-motion";
import { Star, Shield, Clock } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

const providers = [
  {
    name: "Sarah Mitchell",
    service: "House Cleaning",
    rating: 4.9,
    reviews: 127,
    hourlyRate: 45,
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop",
    verified: true,
    responseTime: "< 1 hour",
  },
  {
    name: "Marcus Johnson",
    service: "Electrical Services",
    rating: 5.0,
    reviews: 89,
    hourlyRate: 75,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop",
    verified: true,
    responseTime: "< 2 hours",
  },
  {
    name: "Elena Rodriguez",
    service: "Handyman",
    rating: 4.8,
    reviews: 156,
    hourlyRate: 55,
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&h=150&fit=crop",
    verified: true,
    responseTime: "< 30 min",
  },
  {
    name: "David Chen",
    service: "Plumbing",
    rating: 4.9,
    reviews: 203,
    hourlyRate: 65,
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop",
    verified: true,
    responseTime: "< 1 hour",
  },
];

const FeaturedProvidersSection = () => {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 flex flex-col items-center justify-between gap-4 md:flex-row"
        >
          <div>
            <h2 className="mb-2 font-display text-3xl font-bold md:text-4xl">
              Top-rated professionals
            </h2>
            <p className="text-muted-foreground">
              Highly skilled pros ready to help with your next project
            </p>
          </div>
          <button className="font-semibold text-primary hover:underline">
            View all pros →
          </button>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {providers.map((provider, index) => (
            <motion.div
              key={provider.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -4 }}
              className="group cursor-pointer overflow-hidden rounded-2xl bg-card shadow-soft transition-shadow hover:shadow-medium"
            >
              <div className="p-5">
                <div className="mb-4 flex items-start gap-3">
                  <Avatar className="h-14 w-14 border-2 border-primary/20">
                    <AvatarImage src={provider.image} alt={provider.name} />
                    <AvatarFallback>{provider.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex items-center gap-1.5">
                      <h3 className="font-display font-semibold">{provider.name}</h3>
                      {provider.verified && (
                        <Shield className="h-4 w-4 text-primary" />
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">{provider.service}</p>
                  </div>
                </div>

                <div className="mb-4 flex items-center gap-4 text-sm">
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-accent text-accent" />
                    <span className="font-semibold">{provider.rating}</span>
                    <span className="text-muted-foreground">({provider.reviews})</span>
                  </div>
                  <div className="flex items-center gap-1 text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    <span>{provider.responseTime}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-border pt-4">
                  <div>
                    <span className="text-lg font-bold">${provider.hourlyRate}</span>
                    <span className="text-sm text-muted-foreground">/hr</span>
                  </div>
                  <Badge variant="secondary" className="bg-primary/10 text-primary hover:bg-primary/20">
                    View Profile
                  </Badge>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProvidersSection;
