import { useState, useEffect } from "react";
import { Search, Package, MapPin, IndianRupee, Building } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Medicine, mockMedicines } from "@/data/mockData";

const Pharmacy = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [medicines, setMedicines] = useState<Medicine[]>([]);
  const [filteredMedicines, setFilteredMedicines] = useState<Medicine[]>([]);

  useEffect(() => {
    // Simulate fetching medicine data
    setMedicines(mockMedicines);
    setFilteredMedicines(mockMedicines);
  }, []);

  useEffect(() => {
    // Filter medicines based on search term
    if (searchTerm) {
      const filtered = medicines.filter(medicine =>
        medicine.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        medicine.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredMedicines(filtered);
    } else {
      setFilteredMedicines(medicines);
    }
  }, [searchTerm, medicines]);

  const getStockColor = (stock: number) => {
    if (stock > 100) return "bg-success text-success-foreground";
    if (stock > 50) return "bg-warning text-warning-foreground";
    return "bg-destructive text-destructive-foreground";
  };

  const getStockStatus = (stock: number) => {
    if (stock > 100) return "In Stock";
    if (stock > 50) return "Low Stock";
    return "Very Low";
  };

  return (
    <div className="max-w-7xl mx-auto p-4 space-y-6">
      {/* Header */}
      <div className="healthcare-card p-6">
        <div className="flex items-center space-x-3">
          <div className="p-3 bg-accent rounded-xl">
            <Package className="h-6 w-6 text-accent-foreground" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-foreground">Pharmacy Locator</h1>
            <p className="text-muted-foreground">Find medicines and check availability in nearby pharmacies</p>
          </div>
        </div>
      </div>

      {/* Search Section */}
      <div className="healthcare-card p-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search for medicines (e.g., Paracetamol, Amoxicillin)..."
            className="pl-10 rounded-xl border-2 border-border/50 focus:border-primary transition-colors"
          />
        </div>
        <p className="text-sm text-muted-foreground mt-2">
          Found {filteredMedicines.length} medicine(s) matching your search
        </p>
      </div>

      {/* Medicine Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredMedicines.map((medicine) => (
          <div key={medicine.id} className="healthcare-card p-6 hover:shadow-xl transition-all duration-300">
            {/* Medicine Header */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-foreground mb-1">
                  {medicine.name}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {medicine.description}
                </p>
              </div>
              <Badge className={`ml-2 rounded-full ${getStockColor(medicine.stock)}`}>
                {getStockStatus(medicine.stock)}
              </Badge>
            </div>

            {/* Medicine Details */}
            <div className="space-y-3">
              {/* Price */}
              <div className="flex items-center space-x-2">
                <IndianRupee className="h-4 w-4 text-success" />
                <span className="text-sm text-foreground">
                  <span className="font-semibold">₹{medicine.price}</span>
                  <span className="text-muted-foreground ml-1">per unit</span>
                </span>
              </div>

              {/* Stock */}
              <div className="flex items-center space-x-2">
                <Package className="h-4 w-4 text-primary" />
                <span className="text-sm text-foreground">
                  <span className="font-semibold">{medicine.stock}</span>
                  <span className="text-muted-foreground ml-1">units available</span>
                </span>
              </div>

              {/* Location */}
              <div className="flex items-start space-x-2">
                <MapPin className="h-4 w-4 text-accent mt-0.5 flex-shrink-0" />
                <span className="text-sm text-foreground">
                  {medicine.location}
                </span>
              </div>

              {/* Manufacturer */}
              <div className="flex items-center space-x-2">
                <Building className="h-4 w-4 text-secondary" />
                <span className="text-sm text-muted-foreground">
                  By {medicine.manufacturer}
                </span>
              </div>
            </div>

            {/* Action Button */}
            <div className="mt-6">
              <button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground py-2 px-4 rounded-xl font-medium transition-colors duration-200">
                Contact Pharmacy
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* No Results */}
      {filteredMedicines.length === 0 && searchTerm && (
        <div className="healthcare-card p-12 text-center">
          <Package className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-foreground mb-2">
            No medicines found
          </h3>
          <p className="text-muted-foreground">
            Try searching with different keywords or check the spelling
          </p>
        </div>
      )}
    </div>
  );
};

export default Pharmacy;