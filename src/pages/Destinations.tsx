import { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Slider } from "@/components/ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import DestinationCard from "@/components/DestinationCard";
import { destinations } from "@/data/destinations";
import { Search, Filter, MapPin, Star, DollarSign, Grid, List } from "lucide-react";
import { useNavigate, useSearchParams } from "react-router-dom";

const Destinations = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCountry, setSelectedCountry] = useState("all");
  const [minRating, setMinRating] = useState(0);
  const [priceRange, setPriceRange] = useState<string>("all");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const navigate = useNavigate();

  useEffect(() => {
    const searchFromUrl = searchParams.get('search');
    if (searchFromUrl) {
      setSearchTerm(searchFromUrl);
    }
    
    const countryFromUrl = searchParams.get('country');
    if (countryFromUrl) {
      setSelectedCountry(countryFromUrl);
    }
    
    const ratingFromUrl = searchParams.get('rating');
    if (ratingFromUrl) {
      setMinRating(parseInt(ratingFromUrl));
    }
  }, [searchParams]);

  const countries = [...new Set(destinations.map(dest => dest.country))];
  
  const filteredDestinations = destinations.filter(dest => {
    const matchesSearch = dest.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         dest.country.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         dest.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCountry = selectedCountry === "all" || dest.country === selectedCountry;
    const matchesRating = dest.rating >= minRating;
    
    let matchesPrice = true;
    if (priceRange === "budget") {
      matchesPrice = dest.price.startsWith("$");
    } else if (priceRange === "mid") {
      matchesPrice = dest.price.startsWith("$$");
    } else if (priceRange === "luxury") {
      matchesPrice = dest.price.startsWith("$$$");
    }
    
    return matchesSearch && matchesCountry && matchesRating && matchesPrice;
  });

  const handleExplore = (id: string) => {
    navigate(`/destination/${id}`);
  };
  
  const updateSearchParams = (key: string, value: string) => {
    const newParams = new URLSearchParams(searchParams);
    if (value) {
      newParams.set(key, value);
    } else {
      newParams.delete(key);
    }
    setSearchParams(newParams);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateSearchParams('search', searchTerm);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-gradient-ocean text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 animate-fade-in">
            Explore Destinations
          </h1>
          <p className="text-xl text-white/90 max-w-2xl mx-auto animate-slide-up">
            Discover amazing places around the world and start planning your next adventure
          </p>
          
          <form onSubmit={handleSearchSubmit} className="mt-8 max-w-lg mx-auto">
            <div className="relative">
              <Input
                type="text"
                placeholder="Search destinations, countries, or experiences..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-6 rounded-full text-foreground bg-background/90 border-0 shadow-lg focus-visible:ring-primary"
              />
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5" />
              <Button 
                type="submit" 
                className="absolute right-1 top-1/2 transform -translate-y-1/2 rounded-full px-6"
              >
                Search
              </Button>
            </div>
          </form>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {/* Filters */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <div className="flex flex-col lg:flex-row justify-between gap-6">
              <div className="flex-1">
                <h3 className="font-medium mb-2 flex items-center">
                  <Filter className="mr-2 h-5 w-5 text-primary" />
                  Filter Options
                </h3>
                
                <div className="space-y-4">
                  {/* Country Filter */}
                  <div>
                    <label className="text-sm font-medium mb-1 block">Country</label>
                    <Select 
                      value={selectedCountry} 
                      onValueChange={(value) => {
                        setSelectedCountry(value);
                        updateSearchParams('country', value);
                      }}
                    >
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="All Countries" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Countries</SelectItem>
                        {countries.map(country => (
                          <SelectItem key={country} value={country}>
                            {country}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  
                  {/* Rating Filter */}
                  <div>
                    <label className="text-sm font-medium mb-1 flex items-center">
                      <Star className="mr-1 h-4 w-4 text-amber-500" />
                      Minimum Rating: {minRating}+
                    </label>
                    <Slider
                      value={[minRating]}
                      min={0}
                      max={5}
                      step={1}
                      onValueChange={(value) => {
                        setMinRating(value[0]);
                        updateSearchParams('rating', value[0].toString());
                      }}
                      className="py-4"
                    />
                  </div>
                  
                  {/* Price Range Filter */}
                  <div>
                    <label className="text-sm font-medium mb-1 flex items-center">
                      <DollarSign className="mr-1 h-4 w-4 text-green-600" />
                      Price Range
                    </label>
                    <div className="flex gap-2 mt-1">
                      <Button 
                        variant={priceRange === "all" ? "default" : "outline"}
                        size="sm"
                        onClick={() => setPriceRange("all")}
                      >
                        All
                      </Button>
                      <Button 
                        variant={priceRange === "budget" ? "default" : "outline"}
                        size="sm"
                        onClick={() => setPriceRange("budget")}
                      >
                        Budget ($)
                      </Button>
                      <Button 
                        variant={priceRange === "mid" ? "default" : "outline"}
                        size="sm"
                        onClick={() => setPriceRange("mid")}
                      >
                        Mid-Range ($$)
                      </Button>
                      <Button 
                        variant={priceRange === "luxury" ? "default" : "outline"}
                        size="sm"
                        onClick={() => setPriceRange("luxury")}
                      >
                        Luxury ($$$)
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="flex flex-col justify-between">
                <div className="flex items-center justify-between mb-4">
                  <span className="font-medium">
                    {filteredDestinations.length} {filteredDestinations.length === 1 ? 'destination' : 'destinations'} found
                  </span>
                  
                  <div className="flex items-center gap-2">
                    <Button
                      variant={viewMode === "grid" ? "default" : "outline"}
                      size="icon"
                      onClick={() => setViewMode("grid")}
                    >
                      <Grid className="h-4 w-4" />
                    </Button>
                    <Button
                      variant={viewMode === "list" ? "default" : "outline"}
                      size="icon"
                      onClick={() => setViewMode("list")}
                    >
                      <List className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                
                <Button 
                  variant="outline" 
                  className="mt-auto"
                  onClick={() => {
                    setSearchTerm("");
                    setSelectedCountry("");
                    setMinRating(0);
                    setPriceRange("all");
                    setSearchParams({});
                  }}
                >
                  Clear All Filters
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Destinations Display */}
        <Tabs defaultValue="all" className="mb-8">
          <TabsList className="mb-6">
            <TabsTrigger value="all">All Destinations</TabsTrigger>
            <TabsTrigger value="featured">Featured</TabsTrigger>
            <TabsTrigger value="trending">Trending</TabsTrigger>
          </TabsList>
          
          <TabsContent value="all" className="mt-0">
            {filteredDestinations.length > 0 ? (
              viewMode === "grid" ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredDestinations.map((destination, index) => (
                    <div 
                      key={destination.id}
                      className="animate-fade-in"
                      style={{ animationDelay: `${index * 0.1}s` }}
                    >
                      <DestinationCard
                        {...destination}
                        onExplore={handleExplore}
                      />
                    </div>
                  ))}
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredDestinations.map((destination, index) => (
                    <Card key={destination.id} className="overflow-hidden animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                      <div className="flex flex-col md:flex-row">
                        <div className="md:w-1/3 h-48 md:h-auto relative">
                          <img 
                            src={destination.image} 
                            alt={destination.name}
                            className="w-full h-full object-cover"
                          />
                          <Badge className="absolute top-2 right-2 bg-primary/90">{destination.rating} ★</Badge>
                        </div>
                        <div className="p-6 md:w-2/3 flex flex-col justify-between">
                          <div>
                            <div className="flex justify-between items-start mb-2">
                              <div>
                                <h3 className="text-xl font-bold">{destination.name}</h3>
                                <p className="text-muted-foreground flex items-center">
                                  <MapPin className="h-4 w-4 mr-1" />
                                  {destination.country}
                                </p>
                              </div>
                              <Badge variant="outline">{destination.price}</Badge>
                            </div>
                            <p className="line-clamp-2 mb-4">{destination.description}</p>
                            <div className="flex flex-wrap gap-2 mb-4">
                              {destination.attractions.slice(0, 3).map(attraction => (
                                <Badge key={attraction.id} variant="secondary">{attraction.name}</Badge>
                              ))}
                              {destination.attractions.length > 3 && (
                                <Badge variant="outline">+{destination.attractions.length - 3} more</Badge>
                              )}
                            </div>
                          </div>
                          <Button onClick={() => handleExplore(destination.id)}>
                            Explore Destination
                          </Button>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              )
            ) : (
              <div className="text-center py-16 animate-fade-in">
                <div className="text-6xl mb-4">🌍</div>
                <h3 className="text-2xl font-semibold mb-2">No destinations found</h3>
                <p className="text-muted-foreground mb-4">
                  Try adjusting your search or filter criteria
                </p>
                <Button onClick={() => { setSearchTerm(""); setSelectedCountry(""); }}>
                  Clear Filters
                </Button>
              </div>
            )}
          </TabsContent>
          
          <TabsContent value="featured" className="mt-0">
            {filteredDestinations.filter(dest => dest.featured).length > 0 ? (
              viewMode === "grid" ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredDestinations.filter(dest => dest.featured).map((destination, index) => (
                    <div 
                      key={destination.id}
                      className="animate-slide-up"
                      style={{ animationDelay: `${index * 0.1}s` }}
                    >
                      <DestinationCard
                        {...destination}
                        onExplore={handleExplore}
                      />
                    </div>
                  ))}
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredDestinations.filter(dest => dest.featured).map((destination, index) => (
                    <Card key={destination.id} className="overflow-hidden animate-slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
                      <div className="flex flex-col md:flex-row">
                        <div className="md:w-1/3 h-48 md:h-auto relative">
                          <img 
                            src={destination.image} 
                            alt={destination.name}
                            className="w-full h-full object-cover"
                          />
                          <Badge className="absolute top-2 right-2 bg-primary/90">{destination.rating} ★</Badge>
                        </div>
                        <div className="p-6 md:w-2/3 flex flex-col justify-between">
                          <div>
                            <div className="flex justify-between items-start mb-2">
                              <div>
                                <h3 className="text-xl font-bold">{destination.name}</h3>
                                <p className="text-muted-foreground flex items-center">
                                  <MapPin className="h-4 w-4 mr-1" />
                                  {destination.country}
                                </p>
                              </div>
                              <Badge variant="outline">{destination.price}</Badge>
                            </div>
                            <p className="line-clamp-2 mb-4">{destination.description}</p>
                            <div className="flex flex-wrap gap-2 mb-4">
                              {destination.attractions.slice(0, 3).map(attraction => (
                                <Badge key={attraction.id} variant="secondary">{attraction.name}</Badge>
                              ))}
                              {destination.attractions.length > 3 && (
                                <Badge variant="outline">+{destination.attractions.length - 3} more</Badge>
                              )}
                            </div>
                          </div>
                          <Button onClick={() => handleExplore(destination.id)}>
                            Explore Destination
                          </Button>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              )
            ) : (
              <div className="text-center py-16 animate-fade-in">
                <div className="text-6xl mb-4">🌍</div>
                <h3 className="text-2xl font-semibold mb-2">No featured destinations found</h3>
                <p className="text-muted-foreground mb-4">
                  Try adjusting your search or filter criteria
                </p>
                <Button onClick={() => { setSearchTerm(""); setSelectedCountry(""); }}>
                  Clear Filters
                </Button>
              </div>
            )}
          </TabsContent>
          
          <TabsContent value="trending" className="mt-0">
            {filteredDestinations.filter(d => d.rating >= 4.5).length > 0 ? (
              viewMode === "grid" ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredDestinations.filter(d => d.rating >= 4.5).map((destination, index) => (
                    <div 
                      key={destination.id}
                      className="animate-slide-up"
                      style={{ animationDelay: `${index * 0.1}s` }}
                    >
                      <DestinationCard
                        {...destination}
                        onExplore={handleExplore}
                      />
                    </div>
                  ))}
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredDestinations.filter(d => d.rating >= 4.5).map((destination, index) => (
                    <Card key={destination.id} className="overflow-hidden animate-slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
                      <div className="flex flex-col md:flex-row">
                        <div className="md:w-1/3 h-48 md:h-auto relative">
                          <img 
                            src={destination.image} 
                            alt={destination.name}
                            className="w-full h-full object-cover"
                          />
                          <Badge className="absolute top-2 right-2 bg-primary/90">{destination.rating} ★</Badge>
                        </div>
                        <div className="p-6 md:w-2/3 flex flex-col justify-between">
                          <div>
                            <div className="flex justify-between items-start mb-2">
                              <div>
                                <h3 className="text-xl font-bold">{destination.name}</h3>
                                <p className="text-muted-foreground flex items-center">
                                  <MapPin className="h-4 w-4 mr-1" />
                                  {destination.country}
                                </p>
                              </div>
                              <Badge variant="outline">{destination.price}</Badge>
                            </div>
                            <p className="line-clamp-2 mb-4">{destination.description}</p>
                            <div className="flex flex-wrap gap-2 mb-4">
                              {destination.attractions.slice(0, 3).map(attraction => (
                                <Badge key={attraction.id} variant="secondary">{attraction.name}</Badge>
                              ))}
                              {destination.attractions.length > 3 && (
                                <Badge variant="outline">+{destination.attractions.length - 3} more</Badge>
                              )}
                            </div>
                          </div>
                          <Button onClick={() => handleExplore(destination.id)}>
                            Explore Destination
                          </Button>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              )
            ) : (
              <div className="text-center py-16 animate-fade-in">
                <div className="text-6xl mb-4">🌍</div>
                <h3 className="text-2xl font-semibold mb-2">No trending destinations found</h3>
                <p className="text-muted-foreground mb-4">
                  Try adjusting your search or filter criteria
                </p>
                <Button onClick={() => { setSearchTerm(""); setSelectedCountry(""); }}>
                  Clear Filters
                </Button>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Destinations;