import { motion } from "framer-motion";
import { Star, MapPin, Clock, Shield, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";

interface ProviderResultCardProps {
  provider: {
    id: string;
    name: string;
    avatar: string;
    service: string;
    rating: number;
    reviewCount: number;
    hourlyRate: number;
    distance: string;
    responseTime: string;
    isVerified: boolean;
    isAvailableToday: boolean;
    completedJobs: number;
    specialties: string[];
  };
  index: number;
}

const ProviderResultCard = ({ provider, index }: ProviderResultCardProps) => {
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="group bg-card rounded-2xl border border-border p-6 hover:shadow-lg hover:border-primary/20 transition-all duration-300"
    >
      <div className="flex flex-col md:flex-row gap-6">
        {/* Avatar & Quick Stats */}
        <div className="flex-shrink-0">
          <div className="relative">
            <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center text-3xl font-display font-bold text-primary">
              {provider.name.split(" ").map((n) => n[0]).join("")}
            </div>
            {provider.isVerified && (
              <div className="absolute -bottom-1 -right-1 bg-primary text-primary-foreground rounded-full p-1">
                <Shield className="w-3.5 h-3.5" />
              </div>
            )}
          </div>
        </div>

        {/* Main Info */}
        <div className="flex-grow space-y-3">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="font-display font-semibold text-lg text-foreground group-hover:text-primary transition-colors">
                {provider.name}
              </h3>
              <p className="text-muted-foreground">{provider.service}</p>
            </div>
            <button
              onClick={() => setIsFavorite(!isFavorite)}
              className="p-2 rounded-full hover:bg-muted transition-colors"
            >
              <Heart
                className={`w-5 h-5 transition-colors ${
                  isFavorite ? "fill-accent text-accent" : "text-muted-foreground"
                }`}
              />
            </button>
          </div>

          {/* Rating & Stats */}
          <div className="flex flex-wrap items-center gap-4 text-sm">
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
              <span className="font-medium text-foreground">{provider.rating}</span>
              <span className="text-muted-foreground">({provider.reviewCount} reviews)</span>
            </div>
            <div className="flex items-center gap-1 text-muted-foreground">
              <MapPin className="w-4 h-4" />
              <span>{provider.distance}</span>
            </div>
            <div className="flex items-center gap-1 text-muted-foreground">
              <Clock className="w-4 h-4" />
              <span>{provider.responseTime}</span>
            </div>
          </div>

          {/* Specialties */}
          <div className="flex flex-wrap gap-2">
            {provider.specialties.map((specialty) => (
              <Badge
                key={specialty}
                variant="secondary"
                className="bg-muted text-muted-foreground font-normal"
              >
                {specialty}
              </Badge>
            ))}
            {provider.isAvailableToday && (
              <Badge className="bg-emerald-500/10 text-emerald-600 border-emerald-500/20">
                Available Today
              </Badge>
            )}
          </div>

          {/* Completed Jobs */}
          <p className="text-sm text-muted-foreground">
            {provider.completedJobs}+ jobs completed
          </p>
        </div>

        <div className="flex flex-col items-end justify-between md:min-w-[140px]">
          <div className="text-right">
            <div className="text-2xl font-display font-bold text-foreground">
              ₱{provider.hourlyRate}
            </div>
            <div className="text-sm text-muted-foreground">per hour</div>
          </div>
          <Button className="w-full md:w-auto mt-4 md:mt-0">
            View Profile
          </Button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProviderResultCard;
