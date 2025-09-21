'use client';

import Link from 'next/link';
import { ChefHat, Mail, Phone } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Footer() {

  return (
    <footer id="contact" className="w-full bg-secondary text-secondary-foreground pt-12 pb-8 overflow-hidden scroll-mt-24">
      <motion.div
        className="w-9/10 mx-auto"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8 }}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <h2 className="font-headline text-3xl font-bold">Contact Me</h2>
            <p className="mt-2 text-muted-foreground">
              I'm always open to discussing new projects, creative ideas, or opportunities to be part of an amazing team.
            </p>
            <div className="mt-6 space-y-4">
               <div className="flex items-center gap-4">
                  <Mail className="h-5 w-5 text-primary" />
                  <a href="mailto:chefataullah786@gmail.com" className="text-muted-foreground hover:text-primary transition-colors">
                  chefataullah786@gmail.com
                  </a>
                </div>
                <div className="flex items-center gap-4">
                  <Phone className="h-5 w-5 text-primary" />
                   <a href="tel:+918240856057" className="text-muted-foreground hover:text-primary transition-colors">
                  +91 82408 56057
                  </a>
                </div>
            </div>
          </div>
          <div className="flex flex-col items-start md:items-end md:text-right">
            <Link href="/" className="flex items-center space-x-2">
              <ChefHat className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold font-headline">Chef Ataullah</span>
            </Link>
            <p className="mt-4 max-w-sm text-muted-foreground">
              A chef's portfolio celebrating over a decade of experience in the hotel industry, crafting unforgettable culinary experiences.
            </p>
          </div>
        </div>
        <div className="border-t mt-12 pt-8 text-center text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} Chef Ataullah. All Rights Reserved. This portfolio is created by <a href="https://www.linkedin.com/in/mehtab-alam-234010254" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">Alam</a>.
        </div>
      </motion.div>
    </footer>
  );
}
