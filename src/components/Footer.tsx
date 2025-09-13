import React from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Separator } from './ui/separator';
import { Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-gray-50 border-t mt-auto">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="font-semibold mb-4">Nike</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Your trusted destination for premium footwear. We offer the latest styles and highest quality shoes for every occasion.
            </p>
            <div className="flex space-x-2">
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <Facebook className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <Twitter className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <Instagram className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <Youtube className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <div className="space-y-2">
              <Button variant="link" className="p-0 h-auto justify-start text-sm">
                About Us
              </Button>
              <Button variant="link" className="p-0 h-auto justify-start text-sm">
                Size Guide
              </Button>
              <Button variant="link" className="p-0 h-auto justify-start text-sm">
                Shipping Info
              </Button>
              <Button variant="link" className="p-0 h-auto justify-start text-sm">
                Returns & Exchanges
              </Button>
              <Button variant="link" className="p-0 h-auto justify-start text-sm">
                Track Your Order
              </Button>
            </div>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="font-semibold mb-4">Customer Service</h3>
            <div className="space-y-3">
              <div className="flex items-center text-sm">
                <Phone className="h-4 w-4 mr-2" />
                <span>123-456-789</span>
              </div>
              <div className="flex items-center text-sm">
                <Mail className="h-4 w-4 mr-2" />
                <span>support@nike.com</span>
              </div>
              <div className="flex items-start text-sm">
                <MapPin className="h-4 w-4 mr-2 mt-0.5" />
                <span>123 Fashion Ave<br />New York, NY 10001</span>
              </div>
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-semibold mb-4">Stay Updated</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Subscribe to our newsletter for exclusive offers and the latest shoe trends.
            </p>
            <div className="space-y-2">
              <Input placeholder="Enter your email" type="email" />
              <Button className="w-full">Subscribe</Button>
            </div>
          </div>
        </div>

        <Separator className="my-8" />

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="text-sm text-muted-foreground">
            © 2024 SoleShop. All rights reserved.
          </div>
          <div className="flex flex-wrap justify-center md:justify-end space-x-6 text-sm">
            <Button variant="link" className="p-0 h-auto text-sm">
              Privacy Policy
            </Button>
            <Button variant="link" className="p-0 h-auto text-sm">
              Terms of Service
            </Button>
            <Button variant="link" className="p-0 h-auto text-sm">
              Cookie Policy
            </Button>
            <Button variant="link" className="p-0 h-auto text-sm">
              Accessibility
            </Button>
          </div>
        </div>
      </div>
    </footer>
  );
}