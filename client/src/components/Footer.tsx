import { Link } from "wouter";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t bg-card">
      <div className="max-w-7xl mx-auto px-6 md:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="h-8 w-8 bg-primary rounded-md flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-sm">ME</span>
              </div>
              <span className="font-bold text-lg">Micro Engineering</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Precision manufacturing and tool room services for over 25 years.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <div className="flex flex-col gap-2">
              <Link href="/">
                <a className="text-sm text-muted-foreground hover:text-foreground" data-testid="link-footer-home">
                  Home
                </a>
              </Link>
              <Link href="/about">
                <a className="text-sm text-muted-foreground hover:text-foreground" data-testid="link-footer-about">
                  About
                </a>
              </Link>
              <Link href="/gallery">
                <a className="text-sm text-muted-foreground hover:text-foreground" data-testid="link-footer-gallery">
                  Gallery
                </a>
              </Link>
              <Link href="/contact">
                <a className="text-sm text-muted-foreground hover:text-foreground" data-testid="link-footer-contact">
                  Contact
                </a>
              </Link>
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Services</h3>
            <div className="flex flex-col gap-2">
              <Link href="/products">
                <a className="text-sm text-muted-foreground hover:text-foreground" data-testid="link-footer-products">
                  Products
                </a>
              </Link>
              <Link href="/solutions">
                <a className="text-sm text-muted-foreground hover:text-foreground" data-testid="link-footer-solutions">
                  Solutions
                </a>
              </Link>
              <Link href="/services">
                <a className="text-sm text-muted-foreground hover:text-foreground" data-testid="link-footer-services">
                  Services
                </a>
              </Link>
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Contact Info</h3>
            <div className="flex flex-col gap-3">
              <div className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-muted-foreground mt-0.5" />
                <span className="text-sm text-muted-foreground" data-testid="text-footer-address">
                  123 Industrial Park, Manufacturing District
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-muted-foreground" />
                <a href="tel:+1234567890" className="text-sm text-muted-foreground hover:text-foreground" data-testid="link-footer-phone">
                  +1 (234) 567-890
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-muted-foreground" />
                <a href="mailto:info@microengineering.com" className="text-sm text-muted-foreground hover:text-foreground" data-testid="link-footer-email">
                  info@microengineering.com
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © 2024 Micro Engineering. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-sm text-muted-foreground hover:text-foreground" data-testid="link-footer-privacy">
              Privacy Policy
            </a>
            <a href="#" className="text-sm text-muted-foreground hover:text-foreground" data-testid="link-footer-terms">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
