'use client';

import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import {
  CookingPot,
  Soup,
  Flame,
  CakeSlice,
  Users,
  ClipboardList,
} from 'lucide-react';
import { motion } from 'framer-motion';

const expertiseAreas = [
  {
    icon: <CookingPot className="h-10 w-10 text-primary" />,
    title: 'Indian Cuisine',
    description:
      'Mastery of complex spice blends and traditional cooking methods.',
  },
  {
    icon: <Soup className="h-10 w-10 text-primary" />,
    title: 'Chinese Cuisine',
    description:
      'Expertise in wok cooking, and balancing sweet, sour, and savory flavors.',
  },
  {
    icon: <Flame className="h-10 w-10 text-primary" />,
    title: 'Tandoor',
    description:
      'Skilled in high-heat clay oven cooking for succulent meats and breads.',
  },
  {
    icon: <CakeSlice className="h-10 w-10 text-primary" />,
    title: 'Desserts',
    description:
      'Creating delightful pastries, cakes, and sweets to complete the dining experience.',
  },
  {
    icon: <Users className="h-10 w-10 text-primary" />,
    title: 'Kitchen Leadership',
    description:
      'Leading and mentoring kitchen staff to maintain high standards of quality.',
  },
  {
    icon: <ClipboardList className="h-10 w-10 text-primary" />,
    title: 'Menu Creation',
    description:
      'Designing innovative and balanced menus for restaurants and events.',
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.8,
    },
  },
};

export default function Expertise() {
  return (
    <section id="expertise" className="bg-secondary text-secondary-foreground py-12 md:py-20 overflow-hidden scroll-mt-24">
      <div className="w-9/10 mx-auto">
        <motion.div
            className="text-center"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
        >
          <h2 className="font-headline text-3xl md:text-4xl font-bold">
            Culinary Expertise
          </h2>
          <p className="mt-2 text-lg text-muted-foreground">
            A versatile skill set honed over a decade of dedicated practice.
          </p>
        </motion.div>
        <motion.div
          className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {expertiseAreas.map((item, index) => (
            <motion.div key={index} variants={itemVariants}>
              <Card className="text-center h-full bg-card text-card-foreground">
                <CardHeader>
                  <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-secondary">
                    {item.icon}
                  </div>
                  <CardTitle className="pt-4">{item.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{item.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
