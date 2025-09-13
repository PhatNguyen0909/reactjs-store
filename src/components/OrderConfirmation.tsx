import React from 'react';
import { useAppContext } from '../App';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { 
  CheckCircle, 
  Package, 
  Truck, 
  Mail,
  Download,
  ArrowRight
} from 'lucide-react';

export function OrderConfirmation() {
  const { setCurrentView, user, orders } = useAppContext();
  
  // Get the most recent order (assuming it's the one just placed)
  const recentOrder = orders[orders.length - 1];

  if (!recentOrder) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <h1 className="text-2xl font-semibold mb-4">No order found</h1>
        <Button onClick={() => setCurrentView('catalog')}>
          Continue Shopping
        </Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-3xl">
      {/* Success Header */}
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <CheckCircle className="h-8 w-8 text-green-600" />
        </div>
        <h1 className="text-3xl font-semibold mb-2">Order Confirmed!</h1>
        <p className="text-muted-foreground">
          Thank you for your purchase. Your order has been received and is being processed.
        </p>
      </div>

      {/* Order Details */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span>Order Details</span>
            <Badge variant="outline" className="text-green-600 border-green-600">
              Confirmed
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-muted-foreground">Order Number</p>
              <p className="font-medium">#{recentOrder.id}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Order Date</p>
              <p className="font-medium">{recentOrder.date}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Email</p>
              <p className="font-medium">{user?.email}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total Amount</p>
              <p className="font-medium">${recentOrder.total.toFixed(2)}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Order Items */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Items Ordered</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {recentOrder.items.map((item, index) => (
            <div key={`${item.id}-${item.selectedSize}-${item.selectedColor}`} className="flex items-center space-x-4">
              <div className="w-16 h-16 bg-gray-100 rounded-lg overflow-hidden">
                <ImageWithFallback
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1">
                <h3 className="font-medium">{item.name}</h3>
                <p className="text-sm text-muted-foreground">{item.brand}</p>
                <div className="flex items-center space-x-2 mt-1">
                  <Badge variant="outline" className="text-xs">
                    Size {item.selectedSize}
                  </Badge>
                  <Badge variant="outline" className="text-xs">
                    {item.selectedColor}
                  </Badge>
                </div>
              </div>
              <div className="text-right">
                <p className="font-medium">${(item.price * item.quantity).toFixed(2)}</p>
                <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Shipping Information */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Shipping Information</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <p className="font-medium">
              {recentOrder.shippingAddress.firstName} {recentOrder.shippingAddress.lastName}
            </p>
            <p>{recentOrder.shippingAddress.address}</p>
            <p>
              {recentOrder.shippingAddress.city}, {recentOrder.shippingAddress.state} {recentOrder.shippingAddress.zipCode}
            </p>
            <p>{recentOrder.shippingAddress.country}</p>
          </div>
        </CardContent>
      </Card>

      {/* What's Next */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle>What's Next?</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                <Mail className="h-4 w-4 text-blue-600" />
              </div>
              <div>
                <p className="font-medium">Confirmation Email</p>
                <p className="text-sm text-muted-foreground">
                  We've sent a confirmation email to {user?.email} with your order details.
                </p>
              </div>
            </div>
            
            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0">
                <Package className="h-4 w-4 text-orange-600" />
              </div>
              <div>
                <p className="font-medium">Processing</p>
                <p className="text-sm text-muted-foreground">
                  Your order is being prepared for shipment. This usually takes 1-2 business days.
                </p>
              </div>
            </div>
            
            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                <Truck className="h-4 w-4 text-purple-600" />
              </div>
              <div>
                <p className="font-medium">Shipping</p>
                <p className="text-sm text-muted-foreground">
                  Once shipped, you'll receive tracking information via email.
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Button 
          variant="outline"
          onClick={() => setCurrentView('profile')}
          className="flex items-center justify-center"
        >
          <Package className="h-4 w-4 mr-2" />
          Track Order
        </Button>
        
        <Button 
          variant="outline"
          className="flex items-center justify-center"
        >
          <Download className="h-4 w-4 mr-2" />
          Download Receipt
        </Button>
        
        <Button 
          onClick={() => setCurrentView('catalog')}
          className="flex items-center justify-center"
        >
          Continue Shopping
          <ArrowRight className="h-4 w-4 ml-2" />
        </Button>
      </div>

      {/* Support */}
      <div className="text-center mt-8 p-6 bg-muted rounded-lg">
        <h3 className="font-medium mb-2">Need Help?</h3>
        <p className="text-sm text-muted-foreground mb-4">
          If you have any questions about your order, our customer support team is here to help.
        </p>
        <Button variant="outline">Contact Support</Button>
      </div>
    </div>
  );
}