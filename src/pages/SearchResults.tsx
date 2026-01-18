import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useSearchParams } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FilterSidebar, { FilterState } from "@/components/search/FilterSidebar";
import ProviderResultCard from "@/components/search/ProviderResultCard";
import SearchHeader from "@/components/search/SearchHeader";

// Mock data for providers
const mockProviders = [
  {
    id: "1",
    name: "Michael Chen",
    avatar: "",
    service: "Licensed Plumber",
    category: "Plumbing",
    rating: 4.9,
    reviewCount: 127,
    hourlyRate: 450,
    distance: 2.3,
    distanceLabel: "2.3 km",
    responseTime: "< 1 hour",
    isVerified: true,
    isAvailableToday: true,
    isAvailableTomorrow: true,
    isAvailableThisWeek: true,
    isAvailableWeekends: true,
    completedJobs: 450,
    specialties: ["Emergency Repairs", "Pipe Installation", "Water Heaters"],
  },
  {
    id: "2",
    name: "Sarah Williams",
    avatar: "",
    service: "Master Electrician",
    category: "Electrical",
    rating: 4.8,
    reviewCount: 89,
    hourlyRate: 500,
    distance: 3.1,
    distanceLabel: "3.1 km",
    responseTime: "< 2 hours",
    isVerified: true,
    isAvailableToday: false,
    isAvailableTomorrow: true,
    isAvailableThisWeek: true,
    isAvailableWeekends: false,
    completedJobs: 320,
    specialties: ["Panel Upgrades", "Wiring", "Smart Home"],
  },
  {
    id: "3",
    name: "James Rodriguez",
    avatar: "",
    service: "Professional Handyman",
    category: "Handyman",
    rating: 4.7,
    reviewCount: 156,
    hourlyRate: 350,
    distance: 1.8,
    distanceLabel: "1.8 km",
    responseTime: "< 30 mins",
    isVerified: true,
    isAvailableToday: true,
    isAvailableTomorrow: true,
    isAvailableThisWeek: true,
    isAvailableWeekends: true,
    completedJobs: 680,
    specialties: ["Furniture Assembly", "Repairs", "Mounting"],
  },
  {
    id: "4",
    name: "Emily Johnson",
    avatar: "",
    service: "House Cleaner",
    category: "Cleaning",
    rating: 4.9,
    reviewCount: 203,
    hourlyRate: 250,
    distance: 4.2,
    distanceLabel: "4.2 km",
    responseTime: "< 1 hour",
    isVerified: true,
    isAvailableToday: true,
    isAvailableTomorrow: false,
    isAvailableThisWeek: true,
    isAvailableWeekends: true,
    completedJobs: 890,
    specialties: ["Deep Cleaning", "Move-in/Move-out", "Organizing"],
  },
  {
    id: "5",
    name: "David Kim",
    avatar: "",
    service: "HVAC Technician",
    category: "HVAC",
    rating: 4.6,
    reviewCount: 72,
    hourlyRate: 600,
    distance: 5.5,
    distanceLabel: "5.5 km",
    responseTime: "< 3 hours",
    isVerified: true,
    isAvailableToday: false,
    isAvailableTomorrow: false,
    isAvailableThisWeek: true,
    isAvailableWeekends: true,
    completedJobs: 210,
    specialties: ["AC Repair", "Heating Systems", "Maintenance"],
  },
  {
    id: "6",
    name: "Lisa Martinez",
    avatar: "",
    service: "Professional Painter",
    category: "Painting",
    rating: 4.8,
    reviewCount: 94,
    hourlyRate: 400,
    distance: 2.9,
    distanceLabel: "2.9 km",
    responseTime: "< 2 hours",
    isVerified: true,
    isAvailableToday: true,
    isAvailableTomorrow: true,
    isAvailableThisWeek: true,
    isAvailableWeekends: false,
    completedJobs: 340,
    specialties: ["Interior", "Exterior", "Cabinet Refinishing"],
  },
  {
    id: "7",
    name: "Robert Taylor",
    avatar: "",
    service: "Landscaping Expert",
    category: "Landscaping",
    rating: 4.5,
    reviewCount: 68,
    hourlyRate: 380,
    distance: 6.2,
    distanceLabel: "6.2 km",
    responseTime: "< 4 hours",
    isVerified: true,
    isAvailableToday: false,
    isAvailableTomorrow: true,
    isAvailableThisWeek: true,
    isAvailableWeekends: true,
    completedJobs: 180,
    specialties: ["Lawn Care", "Garden Design", "Tree Trimming"],
  },
  {
    id: "8",
    name: "Anna Foster",
    avatar: "",
    service: "Moving Specialist",
    category: "Moving",
    rating: 4.7,
    reviewCount: 112,
    hourlyRate: 300,
    distance: 3.8,
    distanceLabel: "3.8 km",
    responseTime: "< 1 hour",
    isVerified: true,
    isAvailableToday: true,
    isAvailableTomorrow: true,
    isAvailableThisWeek: true,
    isAvailableWeekends: true,
    completedJobs: 520,
    specialties: ["Local Moves", "Packing", "Heavy Lifting"],
  },
];

const SearchResults = () => {
  const [searchParams] = useSearchParams();
  const initialQuery = searchParams.get("q") || "";
  const initialLocation = searchParams.get("location") || "";

  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [location, setLocation] = useState(initialLocation);
  const [viewMode, setViewMode] = useState<"grid" | "list">("list");
  const [sortBy, setSortBy] = useState("recommended");
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [filters, setFilters] = useState<FilterState>({
    priceRange: [100, 1000],
    minRating: 0,
    maxDistance: 50,
    availability: [],
    categories: [],
  });

  // Dynamic filtering and sorting
  const filteredProviders = useMemo(() => {
    let results = mockProviders.filter((provider) => {
      // Search query filter
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        const matchesQuery =
          provider.name.toLowerCase().includes(query) ||
          provider.service.toLowerCase().includes(query) ||
          provider.category.toLowerCase().includes(query) ||
          provider.specialties.some((s) => s.toLowerCase().includes(query));
        if (!matchesQuery) return false;
      }

      // Price range filter
      if (
        provider.hourlyRate < filters.priceRange[0] ||
        provider.hourlyRate > filters.priceRange[1]
      ) {
        return false;
      }

      // Rating filter
      if (filters.minRating > 0 && provider.rating < filters.minRating) {
        return false;
      }

      // Distance filter
      if (provider.distance > filters.maxDistance) {
        return false;
      }

      // Availability filter
      if (filters.availability.length > 0) {
        const availabilityMatch = filters.availability.some((avail) => {
          switch (avail) {
            case "today":
              return provider.isAvailableToday;
            case "tomorrow":
              return provider.isAvailableTomorrow;
            case "this-week":
              return provider.isAvailableThisWeek;
            case "weekends":
              return provider.isAvailableWeekends;
            default:
              return true;
          }
        });
        if (!availabilityMatch) return false;
      }

      // Category filter
      if (filters.categories.length > 0) {
        if (!filters.categories.includes(provider.category)) {
          return false;
        }
      }

      return true;
    });

    // Sorting
    switch (sortBy) {
      case "rating":
        results.sort((a, b) => b.rating - a.rating);
        break;
      case "price-low":
        results.sort((a, b) => a.hourlyRate - b.hourlyRate);
        break;
      case "price-high":
        results.sort((a, b) => b.hourlyRate - a.hourlyRate);
        break;
      case "distance":
        results.sort((a, b) => a.distance - b.distance);
        break;
      case "reviews":
        results.sort((a, b) => b.reviewCount - a.reviewCount);
        break;
      default:
        // Recommended: combination of rating and reviews
        results.sort((a, b) => b.rating * b.reviewCount - a.rating * a.reviewCount);
    }

    return results;
  }, [searchQuery, filters, sortBy]);

  const handleFiltersChange = (newFilters: FilterState) => {
    setFilters(newFilters);
    setShowMobileFilters(false);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4 lg:px-8">
          {/* Search Header */}
          <SearchHeader
            searchQuery={searchQuery}
            location={location}
            resultCount={filteredProviders.length}
            viewMode={viewMode}
            sortBy={sortBy}
            onSearchChange={setSearchQuery}
            onLocationChange={setLocation}
            onViewModeChange={setViewMode}
            onSortChange={setSortBy}
            onToggleFilters={() => setShowMobileFilters(true)}
            showMobileFilters={showMobileFilters}
          />

          <div className="flex gap-8 mt-8">
            {/* Desktop Filter Sidebar */}
            <aside className="hidden lg:block w-80 flex-shrink-0">
              <div className="sticky top-24">
                <FilterSidebar 
                  onFiltersChange={handleFiltersChange}
                  initialFilters={filters}
                />
              </div>
            </aside>

            {/* Mobile Filter Overlay */}
            <AnimatePresence>
              {showMobileFilters && (
                <>
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 bg-black/50 z-40 lg:hidden"
                    onClick={() => setShowMobileFilters(false)}
                  />
                  <motion.div
                    initial={{ x: "-100%" }}
                    animate={{ x: 0 }}
                    exit={{ x: "-100%" }}
                    transition={{ type: "spring", damping: 25 }}
                    className="fixed left-0 top-0 bottom-0 w-80 max-w-[85vw] z-50 overflow-y-auto lg:hidden"
                  >
                    <FilterSidebar
                      onFiltersChange={handleFiltersChange}
                      onClose={() => setShowMobileFilters(false)}
                      isMobile
                      initialFilters={filters}
                    />
                  </motion.div>
                </>
              )}
            </AnimatePresence>

            {/* Results */}
            <div className="flex-grow">
              <AnimatePresence mode="wait">
                {filteredProviders.length === 0 ? (
                  <motion.div
                    key="no-results"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="text-center py-16"
                  >
                    <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-muted flex items-center justify-center">
                      <span className="text-3xl">🔍</span>
                    </div>
                    <h3 className="text-xl font-display font-semibold text-foreground mb-2">
                      No providers found
                    </h3>
                    <p className="text-muted-foreground max-w-md mx-auto">
                      Try adjusting your filters or search query to find more service providers in your area.
                    </p>
                  </motion.div>
                ) : viewMode === "list" ? (
                  <motion.div
                    key="list-view"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-4"
                  >
                    {filteredProviders.map((provider, index) => (
                      <ProviderResultCard
                        key={provider.id}
                        provider={{
                          ...provider,
                          distance: provider.distanceLabel,
                        }}
                        index={index}
                      />
                    ))}
                  </motion.div>
                ) : (
                  <motion.div
                    key="grid-view"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="grid grid-cols-1 md:grid-cols-2 gap-4"
                  >
                    {filteredProviders.map((provider, index) => (
                      <ProviderResultCard
                        key={provider.id}
                        provider={{
                          ...provider,
                          distance: provider.distanceLabel,
                        }}
                        index={index}
                      />
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Load More */}
              {filteredProviders.length > 0 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="flex justify-center mt-12"
                >
                  <button className="px-8 py-3 border border-border rounded-xl text-foreground hover:bg-muted transition-colors font-medium">
                    Load More Results
                  </button>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default SearchResults;
