'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Hero() {
  const chefImage = PlaceHolderImages.find((img) => img.id === 'chef-portrait');
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
      },
    },
  };

  const imageVariants = {
    hidden: { scale: 0.8, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        duration: 0.8,
        delay: 0.4
      },
    },
  };

  return (
    <section className="relative w-full flex items-center bg-background py-20 md:py-28 overflow-hidden">
      <div className="w-9/10 mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <motion.div
          className="relative z-10 text-center md:text-left"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.h1
            className="font-headline text-4xl md:text-5xl lg:text-6xl font-bold !leading-tight tracking-tighter text-foreground"
            variants={itemVariants}
          >
            Ataullah: A Decade of Culinary Artistry
          </motion.h1>
          <motion.p
            className="mt-4 max-w-2xl mx-auto md:mx-0 text-lg md:text-xl text-muted-foreground"
            variants={itemVariants}
          >
            For over ten years, I've transformed the finest ingredients into unforgettable dining experiences. Welcome to my story, told through food.
          </motion.p>
          <motion.div
            className="mt-8 flex justify-center md:justify-start gap-4"
            variants={itemVariants}
          >
            <Button asChild size="lg">
              <Link href="/#portfolio">View My Work</Link>
            </Button>
            <Button asChild size="lg" variant="secondary">
              <Link
                href="https://drive.google.com/file/d/1lrtzEeNO5RBNHhjc1agqwfw82k9GNE4t/view?usp=sharing"
                target="_blank"
              >
                View Resume
              </Link>
            </Button>
          </motion.div>
        </motion.div>
        
        <motion.div
          className="relative flex justify-center items-center"
          variants={imageVariants}
          initial="hidden"
          animate="visible"
        >
          {chefImage && (
            <div className="animated-border-box p-1.5">
              <div className="animated-border-box-inner p-1">
                 <div className="relative aspect-square w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden shadow-2xl">
                    <Image
                      src={chefImage.imageUrl}
                      alt={chefImage.description}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 50vw, 33vw"
                      data-ai-hint={chefImage.imageHint}
                      priority
                    />
                  </div>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
