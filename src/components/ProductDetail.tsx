import React, { useState } from 'react';
import { useAppContext, CartItem } from '../App';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { 
  ArrowLeft, 
  ShoppingCart, 
  Heart, 
  Star, 
  Truck, 
  RotateCcw, 
  Shield,
  ChevronRight
} from 'lucide-react';
import { toast } from 'sonner';

export function ProductDetail() {
  const { selectedProduct, setCurrentView, cart, setCart, wishlist, setWishlist } = useAppContext();
  const [selectedSize, setSelectedSize] = useState<number | null>(null);
  const [selectedColor, setSelectedColor] = useState<string | null>(null);
  const [selectedImage, setSelectedImage] = useState(0);
  const [isLoading, setIsLoading] = useState(false);

  if (!selectedProduct) {
    return null;
  }

  const product = selectedProduct;

  // Mock additional images for the product
  const productImages = [
    product.image,
    product.image, // In a real app, these would be different images
    product.image,
    product.image
  ];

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
    <div className="container mx-auto px-4 py-8">
      {/* Breadcrumb Navigation */}
      <div className="flex items-center space-x-2 mb-8">
        <Button 
          variant="ghost" 
          onClick={() => setCurrentView('catalog')}
          className="p-0 h-auto"
        >
          <ArrowLeft className="h-4 w-4 mr-1" />
          Back to Catalog
        </Button>
        <ChevronRight className="h-4 w-4 text-muted-foreground" />
        <span className="text-muted-foreground">{product.category}</span>
        <ChevronRight className="h-4 w-4 text-muted-foreground" />
        <span>{product.name}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Product Images */}
        <div className="space-y-4">
          {/* Main Image */}
          <div className="aspect-square overflow-hidden rounded-lg bg-gray-50">
            <ImageWithFallback
              src={productImages[selectedImage]}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>
          
          {/* Image Thumbnails */}
          <div className="grid grid-cols-4 gap-2">
            {productImages.map((image, index) => (
              <button
                key={index}
                onClick={() => setSelectedImage(index)}
                className={`aspect-square overflow-hidden rounded-md border-2 transition-all ${
                  selectedImage === index 
                    ? 'border-primary' 
                    : 'border-transparent hover:border-gray-300'
                }`}
              >
                <ImageWithFallback
                  src={image}
                  alt={`${product.name} ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div className="space-y-6">
          <div>
            <div className="flex items-center justify-between mb-2">
              <Badge variant="secondary">{product.category}</Badge>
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
            
            <h1 className="text-3xl font-semibold mb-2">{product.name}</h1>
            <p className="text-lg text-muted-foreground mb-4">{product.brand}</p>
            
            {/* Rating */}
            <div className="flex items-center space-x-2 mb-4">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    className="h-4 w-4 fill-yellow-400 text-yellow-400" 
                  />
                ))}
              </div>
              <span className="text-sm text-muted-foreground">(4.8) • 127 reviews</span>
            </div>
            
            <p className="text-3xl font-semibold mb-6">${product.price}</p>
          </div>

          {/* Product Options */}
          <div className="space-y-4">
            {/* Size Selection */}
            <div>
              <label className="block mb-3">Size</label>
              <Select value={selectedSize?.toString() || ''} onValueChange={(value) => setSelectedSize(Number(value))}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select size" />
                </SelectTrigger>
                <SelectContent>
                  {product.sizes.map(size => (
                    <SelectItem key={size} value={size.toString()}>
                      US {size}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Color Selection */}
            <div>
              <label className="block mb-3">Color</label>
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
          </div>

          {/* Add to Cart */}
          <div className="space-y-3">
            <Button 
              onClick={handleAddToCart}
              disabled={!selectedSize || !selectedColor || isLoading}
              className="w-full"
              size="lg"
            >
              <ShoppingCart className="h-4 w-4 mr-2" />
              {isLoading ? 'Adding...' : 'Add to Cart'}
            </Button>
            
            <Button 
              variant="outline" 
              className="w-full" 
              size="lg"
              onClick={handleToggleWishlist}
            >
              <Heart 
                className={`h-4 w-4 mr-2 ${
                  isInWishlist ? 'fill-red-500 text-red-500' : ''
                }`} 
              />
              {isInWishlist ? 'Remove from Wishlist' : 'Add to Wishlist'}
            </Button>
          </div>

          {/* Product Features */}
          <Card>
            <CardContent className="p-6">
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Truck className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="font-medium">Free Shipping</p>
                    <p className="text-sm text-muted-foreground">On orders over $100</p>
                  </div>
                </div>
                
                <Separator />
                
                <div className="flex items-center space-x-3">
                  <RotateCcw className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="font-medium">Easy Returns</p>
                    <p className="text-sm text-muted-foreground">30-day return policy</p>
                  </div>
                </div>
                
                <Separator />
                
                <div className="flex items-center space-x-3">
                  <Shield className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="font-medium">1 Year Warranty</p>
                    <p className="text-sm text-muted-foreground">Manufacturer warranty included</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Product Description */}
          <div className="space-y-4">
            <h3>Description</h3>
            <p className="text-muted-foreground leading-relaxed">
              Experience ultimate comfort and style with the {product.name} from {product.brand}. 
              These premium shoes feature advanced cushioning technology, breathable materials, 
              and a contemporary design that seamlessly transitions from casual wear to active pursuits. 
              Crafted with attention to detail and built to last, they're the perfect addition to your footwear collection.
            </p>
            
            <div className="space-y-2">
              <h4 className="font-medium">Key Features:</h4>
              <ul className="text-sm text-muted-foreground space-y-1 ml-4">
                <li>• Advanced cushioning for all-day comfort</li>
                <li>• Breathable mesh upper for temperature regulation</li>
                <li>• Durable rubber outsole with superior grip</li>
                <li>• Lightweight construction for reduced fatigue</li>
                <li>• Available in multiple colors and sizes</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}