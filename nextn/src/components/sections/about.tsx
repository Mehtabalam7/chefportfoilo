'use client';

import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { motion } from 'framer-motion';

export default function About() {
  const chefImage = PlaceHolderImages.find((img) => img.id === 'chef-portrait');

  return (
    <section id="about" className="w-9/10 mx-auto py-12 md:py-20 overflow-hidden scroll-mt-24">
      <div className="grid md:grid-cols-3 gap-8 md:gap-12 items-center">
        <motion.div
          className="md:col-span-1"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
        >
          {chefImage && (
            <div className="relative aspect-[3/4] rounded-lg overflow-hidden shadow-lg">
              <Image
                src={chefImage.imageUrl}
                alt={chefImage.description}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 33vw"
                data-ai-hint={chefImage.imageHint}
              />
            </div>
          )}
        </motion.div>
        <motion.div
          className="md:col-span-2"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h2 className="font-headline text-3xl md:text-4xl font-bold">About The Chef</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            From my beginnings as a Commi III to my current role as a Sous Chef, my decade-long journey has been fueled by a relentless passion for culinary excellence. I have cultivated my skills in the demanding kitchens of Chennai's finest restaurants and hotels, specializing in the rich traditions of Indian and Tandoor cuisine while also mastering the nuances of Chinese dishes and delicate desserts.
          </p>
          <p className="mt-4 text-muted-foreground">
            I believe that food is a universal language, capable of telling stories and creating lasting memories. My approach is rooted in honoring the integrity of fresh, high-quality ingredients and transforming them through both time-honored techniques and creative innovation. For me, every dish is an opportunity to craft an unforgettable experience, a feast for the senses that brings people together in moments of joy and celebration.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
