import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Star, X } from "lucide-react";

interface FilterSidebarProps {
  onFiltersChange?: (filters: FilterState) => void;
  onClose?: () => void;
  isMobile?: boolean;
  initialFilters?: FilterState;
}

export interface FilterState {
  priceRange: [number, number];
  minRating: number;
  maxDistance: number;
  availability: string[];
  categories: string[];
}

const availabilityOptions = [
  { id: "today", label: "Available Today" },
  { id: "tomorrow", label: "Available Tomorrow" },
  { id: "this-week", label: "This Week" },
  { id: "weekends", label: "Weekends Only" },
];

const categoryOptions = [
  "Plumbing",
  "Electrical",
  "Cleaning",
  "Handyman",
  "Moving",
  "Landscaping",
  "Painting",
  "HVAC",
];

const FilterSidebar = ({ onFiltersChange, onClose, isMobile, initialFilters }: FilterSidebarProps) => {
  const [priceRange, setPriceRange] = useState<[number, number]>(initialFilters?.priceRange || [100, 1000]);
  const [minRating, setMinRating] = useState(initialFilters?.minRating || 0);
  const [maxDistance, setMaxDistance] = useState(initialFilters?.maxDistance || 50);
  const [selectedAvailability, setSelectedAvailability] = useState<string[]>(initialFilters?.availability || []);
  const [selectedCategories, setSelectedCategories] = useState<string[]>(initialFilters?.categories || []);

  // Real-time filter updates
  useEffect(() => {
    onFiltersChange?.({
      priceRange,
      minRating,
      maxDistance,
      availability: selectedAvailability,
      categories: selectedCategories,
    });
  }, [priceRange, minRating, maxDistance, selectedAvailability, selectedCategories]);

  const handleAvailabilityChange = (id: string, checked: boolean) => {
    setSelectedAvailability((prev) =>
      checked ? [...prev, id] : prev.filter((item) => item !== id)
    );
  };

  const handleCategoryChange = (category: string, checked: boolean) => {
    setSelectedCategories((prev) =>
      checked ? [...prev, category] : prev.filter((item) => item !== category)
    );
  };

  const handleClearFilters = () => {
    setPriceRange([100, 1000]);
    setMinRating(0);
    setMaxDistance(50);
    setSelectedAvailability([]);
    setSelectedCategories([]);
  };

  const activeFilterCount = 
    (priceRange[0] !== 100 || priceRange[1] !== 1000 ? 1 : 0) +
    (minRating > 0 ? 1 : 0) +
    (maxDistance < 50 ? 1 : 0) +
    selectedAvailability.length +
    selectedCategories.length;

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      className="bg-card rounded-2xl border border-border p-6 space-y-6"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <h3 className="font-display font-semibold text-lg text-foreground">Filters</h3>
          {activeFilterCount > 0 && (
            <span className="bg-primary text-primary-foreground text-xs font-medium px-2 py-0.5 rounded-full">
              {activeFilterCount}
            </span>
          )}
        </div>
        {isMobile && (
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="w-5 h-5" />
          </Button>
        )}
      </div>

      {/* Price Range */}
      <div className="space-y-4">
        <Label className="text-sm font-medium text-foreground">Price Range (₱/hr)</Label>
        <Slider
          value={priceRange}
          onValueChange={(value) => setPriceRange(value as [number, number])}
          min={100}
          max={1000}
          step={25}
          className="mt-2"
        />
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <span>₱{priceRange[0]}</span>
          <span>₱{priceRange[1]}+</span>
        </div>
      </div>

      {/* Rating */}
      <div className="space-y-4">
        <Label className="text-sm font-medium text-foreground">Minimum Rating</Label>
        <div className="flex flex-wrap gap-2">
          {[0, 3, 3.5, 4, 4.5].map((rating) => (
            <button
              key={rating}
              onClick={() => setMinRating(rating)}
              className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-sm transition-all ${
                minRating === rating
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              }`}
            >
              {rating === 0 ? (
                "Any"
              ) : (
                <>
                  <Star className="w-3.5 h-3.5 fill-current" />
                  {rating}+
                </>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Distance */}
      <div className="space-y-4">
        <Label className="text-sm font-medium text-foreground">Maximum Distance</Label>
        <Slider
          value={[maxDistance]}
          onValueChange={(value) => setMaxDistance(value[0])}
          min={1}
          max={50}
          step={1}
          className="mt-2"
        />
        <div className="text-sm text-muted-foreground">
          Within {maxDistance} miles
        </div>
      </div>

      {/* Availability */}
      <div className="space-y-3">
        <Label className="text-sm font-medium text-foreground">Availability</Label>
        <div className="space-y-2">
          {availabilityOptions.map((option) => (
            <div key={option.id} className="flex items-center space-x-2">
              <Checkbox
                id={option.id}
                checked={selectedAvailability.includes(option.id)}
                onCheckedChange={(checked) =>
                  handleAvailabilityChange(option.id, checked as boolean)
                }
              />
              <Label
                htmlFor={option.id}
                className="text-sm text-muted-foreground cursor-pointer"
              >
                {option.label}
              </Label>
            </div>
          ))}
        </div>
      </div>

      {/* Categories */}
      <div className="space-y-3">
        <Label className="text-sm font-medium text-foreground">Service Category</Label>
        <div className="grid grid-cols-2 gap-2">
          {categoryOptions.map((category) => (
            <div key={category} className="flex items-center space-x-2">
              <Checkbox
                id={category}
                checked={selectedCategories.includes(category)}
                onCheckedChange={(checked) =>
                  handleCategoryChange(category, checked as boolean)
                }
              />
              <Label
                htmlFor={category}
                className="text-sm text-muted-foreground cursor-pointer"
              >
                {category}
              </Label>
            </div>
          ))}
        </div>
      </div>

      {/* Clear Button */}
      {activeFilterCount > 0 && (
        <Button
          variant="outline"
          className="w-full"
          onClick={handleClearFilters}
        >
          Clear All Filters
        </Button>
      )}
    </motion.div>
  );
};

export default FilterSidebar;
