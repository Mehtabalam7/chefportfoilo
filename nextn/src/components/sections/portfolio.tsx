'use client';

import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { motion } from 'framer-motion';

export default function Portfolio() {
  const portfolioImages = PlaceHolderImages.filter((img) =>
    img.id.startsWith('portfolio-')
  );

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
      },
    },
  };

  return (
    <section id="portfolio" className="w-9/10 mx-auto py-12 md:py-20 overflow-hidden scroll-mt-24">
      <div className="text-center">
        <h2 className="font-headline text-3xl md:text-4xl font-bold">My Culinary Creations</h2>
        <p className="mt-2 text-lg text-muted-foreground">
          A selection of signature dishes from my work in Indian, Tandoor, Chinese, and Dessert departments.
        </p>
      </div>
      <motion.div
        className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        {portfolioImages.map((item) => (
          <motion.div key={item.id} variants={itemVariants}>
            <Card className="overflow-hidden group h-full">
              <CardHeader className="p-0">
                <div className="relative aspect-video w-full overflow-hidden">
                  <Image
                    src={item.imageUrl}
                    alt={item.description}
                    fill
                    className="object-cover transition-transform duration-300 ease-in-out group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    data-ai-hint={item.imageHint}
                  />
                </div>
              </CardHeader>
              <CardContent className="p-4">
                <CardTitle className="text-lg font-semibold">{item.description}</CardTitle>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
