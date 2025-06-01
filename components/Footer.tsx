'use client';

import React from 'react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-red-900 text-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="animate-fade-in-up">
            <div className="text-2xl font-bold mb-4">
              KORAKAGAZ<sup>®</sup>
            </div>
            <p className="text-red-200">Crafting timeless fashion for the modern woman.</p>
          </div>
          <div className="animate-fade-in-up animation-delay-100">
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-red-200">
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/shipping" className="hover:text-white transition-colors">
                  Shipping Info
                </Link>
              </li>
              <li>
                <Link href="/returns" className="hover:text-white transition-colors">
                  Returns
                </Link>
              </li>
            </ul>
          </div>
          <div className="animate-fade-in-up animation-delay-200">
            <h3 className="font-semibold mb-4">Categories</h3>
            <ul className="space-y-2 text-red-200">
              <li>
                <Link href="/products" className="hover:text-white transition-colors">
                  New Arrivals
                </Link>
              </li>
              <li>
                <Link href="/products?category=Co-ord Sets" className="hover:text-white transition-colors">
                  Co-ord Sets
                </Link>
              </li>
              <li>
                <Link href="/products?category=Kurta Sets" className="hover:text-white transition-colors">
                  Kurta Sets
                </Link>
              </li>
              <li>
                <Link href="/products?category=Loungewear" className="hover:text-white transition-colors">
                  Loungewear
                </Link>
              </li>
            </ul>
          </div>
          <div className="animate-fade-in-up animation-delay-300">
            <h3 className="font-semibold mb-4">Customer Care</h3>
            <ul className="space-y-2 text-red-200">
              <li>
                <Link href="/support" className="hover:text-white transition-colors">
                  Customer Support
                </Link>
              </li>
              <li>
                <Link href="/size-guide" className="hover:text-white transition-colors">
                  Size Guide
                </Link>
              </li>
              <li>
                <Link href="/care-instructions" className="hover:text-white transition-colors">
                  Care Instructions
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-white transition-colors">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-red-800 mt-8 pt-8 text-center text-red-200 animate-fade-in-up animation-delay-400">
          <p>&copy; 2024 Korakagaz Fashions. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
} 