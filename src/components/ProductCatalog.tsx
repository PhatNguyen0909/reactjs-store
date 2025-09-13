import React, { useState, useMemo } from 'react';
import { useAppContext, Product } from '../App';
import { ProductCard } from './ProductCard';
import { Button } from './ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { ChevronLeft, ChevronRight, Key } from 'lucide-react';

// Mock product data
const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Air Max Runner Pro',
    price: 129.99,
    image: 'https://images.unsplash.com/photo-1719523677291-a395426c1a87?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxydW5uaW5nJTIwc2hvZXMlMjBzbmVha2Vyc3xlbnwxfHx8fDE3NTY4NjExNjF8MA&ixlib=rb-4.1.0&q=80&w=1080',
    brand: 'SportMax',
    sizes: [7, 8, 9, 10, 11, 12],
    colors: ['Black', 'White', 'Red'],
    category: 'Running'
  },
  {
    id: '2',
    name: 'Classic White Sneaker',
    price: 89.99,
    image: 'https://images.unsplash.com/photo-1582231640349-6ea6881fabeb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXN1YWwlMjBzbmVha2VycyUyMHdoaXRlfGVufDF8fHx8MTc1NjkwODg5N3ww&ixlib=rb-4.1.0&q=80&w=1080',
    brand: 'UrbanStyle',
    sizes: [6, 7, 8, 9, 10, 11],
    colors: ['White', 'Black', 'Gray'],
    category: 'Casual'
  },
  {
    id: '3',
    name: 'Basketball Elite High',
    price: 159.99,
    image: 'https://images.unsplash.com/photo-1605348532760-6753d2c43329?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYXNrZXRiYWxsJTIwc2hvZXN8ZW58MXx8fHwxNzU2ODY3ODY4fDA&ixlib=rb-4.1.0&q=80&w=1080',
    brand: 'CourtKing',
    sizes: [8, 9, 10, 11, 12, 13],
    colors: ['Black', 'Red', 'Blue'],
    category: 'Basketball'
  },
  {
    id: '4',
    name: 'Premium Leather Oxford',
    price: 199.99,
    image: 'https://images.unsplash.com/photo-1598934530235-afa2662917d7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkcmVzcyUyMHNob2VzJTIwbGVhdGhlcnxlbnwxfHx8fDE3NTY5Njk0MTR8MA&ixlib=rb-4.1.0&q=80&w=1080',
    brand: 'ClassicCraft',
    sizes: [7, 8, 9, 10, 11, 12],
    colors: ['Brown', 'Black', 'Tan'],
    category: 'Dress'
  },
  {
    id: '5',
    name: 'Hiking Adventure Boot',
    price: 179.99,
    image: 'https://images.unsplash.com/photo-1607672200164-46a0f3b1f819?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxib290cyUyMGhpa2luZ3xlbnwxfHx8fDE3NTY5Njk0MTV8MA&ixlib=rb-4.1.0&q=80&w=1080',
    brand: 'TrailMaster',
    sizes: [7, 8, 9, 10, 11, 12],
    colors: ['Brown', 'Green', 'Black'],
    category: 'Boots'
  },
  {
    id: '6',
    name: 'Elegant High Heel',
    price: 139.99,
    image: 'https://images.unsplash.com/photo-1605733513549-de9b150bd70d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21lbiUyMGhlZWxzfGVufDF8fHx8MTc1Njk3MDI4M3ww&ixlib=rb-4.1.0&q=80&w=1080',
    brand: 'Elegance',
    sizes: [5, 6, 7, 8, 9, 10],
    colors: ['Black', 'Red', 'Navy'],
    category: 'Heels'
  },
  // Add more products for pagination demonstration
  {
    id: '7',
    name: 'Running Elite Pro',
    price: 149.99,
    image: 'https://images.unsplash.com/photo-1719523677291-a395426c1a87?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxydW5uaW5nJTIwc2hvZXMlMjBzbmVha2Vyc3xlbnwxfHx8fDE3NTY4NjExNjF8MA&ixlib=rb-4.1.0&q=80&w=1080',
    brand: 'SpeedForce',
    sizes: [7, 8, 9, 10, 11, 12],
    colors: ['Blue', 'White', 'Orange'],
    category: 'Running'
  },
  {
    id: '8',
    name: 'Casual Canvas Low',
    price: 69.99,
    image: 'https://images.unsplash.com/photo-1582231640349-6ea6881fabeb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXN1YWwlMjBzbmVha2VycyUyMHdoaXRlfGVufDF8fHx8MTc1NjkwODg5N3ww&ixlib=rb-4.1.0&q=80&w=1080',
    brand: 'Comfort',
    sizes: [6, 7, 8, 9, 10, 11],
    colors: ['White', 'Navy', 'Red'],
    category: 'Casual'
  }
];

const ITEMS_PER_PAGE = 6;

export function ProductCatalog() {
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('name');

  const categories = ['All', ...Array.from(new Set(mockProducts.map(p => p.category)))];

  const filteredAndSortedProducts = useMemo(() => {
    let filtered = mockProducts;
    
    if (selectedCategory !== 'All') {
      filtered = filtered.filter(product => product.category === selectedCategory);
    }

    // Sort products
    filtered = [...filtered].sort((a, b) => {
      switch (sortBy) {
        case 'price-low':
          return a.price - b.price;
        case 'price-high':
          return b.price - a.price;
        case 'name':
        default:
          return a.name.localeCompare(b.name);
      }
    });

    return filtered;
  }, [selectedCategory, sortBy]);

  const totalPages = Math.ceil(filteredAndSortedProducts.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentProducts = filteredAndSortedProducts.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Filters and Sorting */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 space-y-4 md:space-y-0">
        <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
          <div>
            <label className="block mb-2">Category</label>
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent>
                {categories.map(category => (
                  <SelectItem key={category} value={category}>
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          
          <div>
            <label className="block mb-2">Sort by</label>
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="name">Name A-Z</SelectItem>
                <SelectItem value="price-low">Price: Low to High</SelectItem>
                <SelectItem value="price-high">Price: High to Low</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="text-sm text-muted-foreground">
          Showing {startIndex + 1}-{Math.min(startIndex + ITEMS_PER_PAGE, filteredAndSortedProducts.length)} of {filteredAndSortedProducts.length} products
        </div>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {currentProducts.map(product => (
          <ProductCard 
          key = {product.id}
           product = {product} />
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center space-x-2">
          <Button
            variant="outline"
            size="icon"
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>

          {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
            <Button
              key={page}
              variant={currentPage === page ? "default" : "outline"}
              onClick={() => handlePageChange(page)}
              className="w-10 h-10"
            >
              {page}
            </Button>
          ))}

          <Button
            variant="outline"
            size="icon"
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      )}
    </div>
  );
}