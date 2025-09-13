import React, { useState } from 'react';
import { useAppContext, Product, CartItem } from '../App';
import { Card, CardContent, CardFooter } from './ui/card';
import { Button } from './ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { ShoppingCart, Heart } from 'lucide-react';
import { toast } from 'sonner';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { cart, setCart, setCurrentView, setSelectedProduct, wishlist, setWishlist } = useAppContext();
  const [selectedSize, setSelectedSize] = useState<number | null>(null);
  const [selectedColor, setSelectedColor] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleViewProduct = () => {
    setSelectedProduct(product);
    setCurrentView('product-detail');
  };

  const isInWishlist = wishlist.includes(product.id);

  const handleToggleWishlist = () => {
    if (isInWishlist) {
      setWishlist(wishlist.filter(id => id !== product.id));
      toast.success('Removed from wishlist');
    } else {
      setWishlist([...wishlist, product.id]);
      toast.success('Added to wishlist');
    }
  };

  const handleAddToCart = async () => {
    if (!selectedSize || !selectedColor) {
      toast.error('Please select size and color');
      return;
    }

    setIsLoading(true);

    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 500));

    const existingItem = cart.find(
      item => 
        item.id === product.id && 
        item.selectedSize === selectedSize && 
        item.selectedColor === selectedColor
    );

    if (existingItem) {
      // Update quantity of existing item
      setCart(cart.map(item => 
        item.id === product.id && 
        item.selectedSize === selectedSize && 
        item.selectedColor === selectedColor
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      // Add new item to cart
      const newCartItem: CartItem = {
        ...product,
        quantity: 1,
        selectedSize,
        selectedColor
      };
      setCart([...cart, newCartItem]);
    }

    setIsLoading(false);
    toast.success('Added to cart!');
  };

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <div 
        className="aspect-square overflow-hidden bg-gray-50 cursor-pointer"
        onClick={handleViewProduct}
      >
        <ImageWithFallback
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
        />
      </div>

      <CardContent className="p-4">
        <div className="flex justify-between items-start mb-2">
          <Badge variant="secondary" className="text-xs">
            {product.category}
          </Badge>
          <Button 
            variant="ghost" 
            size="icon" 
            className="h-8 w-8"
            onClick={handleToggleWishlist}
          >
            <Heart 
              className={`h-4 w-4 transition-colors ${
                isInWishlist ? 'fill-red-500 text-red-500' : 'text-gray-400 hover:text-red-500'
              }`} 
            />
          </Button>
        </div>

        <h3 
          className="font-medium mb-1 cursor-pointer hover:text-primary transition-colors"
          onClick={handleViewProduct}
        >
          {product.name}
        </h3>
        <p className="text-sm text-muted-foreground mb-2">{product.brand}</p>
        <p className="text-lg font-semibold mb-4">${product.price}</p>

        {/* Size Selection */}
        <div className="mb-3">
          <label className="block text-sm mb-2">Size</label>
          <Select value={selectedSize?.toString() || ''} onValueChange={(value) => setSelectedSize(Number(value))}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select size" />
            </SelectTrigger>
            <SelectContent>
              {product.sizes.map(size => (
                <SelectItem key={size} value={size.toString()}>
                  {size}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Color Selection */}
        <div className="mb-4">
          <label className="block text-sm mb-2">Color</label>
          <Select value={selectedColor || ''} onValueChange={setSelectedColor}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select color" />
            </SelectTrigger>
            <SelectContent>
              {product.colors.map(color => (
                <SelectItem key={color} value={color}>
                  {color}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </CardContent>

      <CardFooter className="p-4 pt-0 space-y-2">
        <Button 
          onClick={handleAddToCart}
          disabled={!selectedSize || !selectedColor || isLoading}
          className="w-full"
        >
          <ShoppingCart className="h-4 w-4 mr-2" />
          {isLoading ? 'Adding...' : 'Add to Cart'}
        </Button>
        
        <Button 
          variant="outline"
          onClick={handleViewProduct}
          className="w-full"
        >
          View Details
        </Button>
      </CardFooter>
    </Card>
  );
}