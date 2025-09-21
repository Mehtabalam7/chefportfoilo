'use client';

import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Briefcase } from 'lucide-react';
import { motion } from 'framer-motion';

const experiences = [
  {
    role: "Sous Chef",
    company: "Al hafa multicuisin restaurant",
    location: "Ashok Nagar, Chennai",
    duration: "Oct 2022 - Present",
    department: "Indian and Tandoor"
  },
  {
    role: "Demi Chef de Partie",
    company: "The Residency Hotel",
    location: "GN Chetty Road, Chennai",
    duration: "Mar 2021 - Jul 2022",
    department: "Indian and Tandoor"
  },
  {
    role: "Commi I",
    company: "96 multicusine restaurant",
    location: "Kattupakkam, Chennai",
    duration: "Aug 2020 - Feb 2021",
    department: "Indian and Tandoor"
  },
  {
    role: "Commi I",
    company: "Madras house VR Mall",
    location: "Anna Nagar, Chennai",
    duration: "Jan 2020 - May 2020",
    department: "Indian and Tandoor"
  },
  {
    role: "Commi II",
    company: "Salt Restaurant blue planet",
    location: "Vadapalani, Chennai",
    duration: "Jan 2016 - Jan 2020",
    department: "Indian and Tandoor"
  },
  {
    role: "Commi III",
    company: "Fisher men's fare Restaurants",
    location: "Egmore, Chennai",
    duration: "Mar 2015 - Dec 2015",
    department: "Indian and Tandoor"
  }
];

export default function Experience() {
  return (
    <section id="experience" className="w-9/10 mx-auto py-12 md:py-20 scroll-mt-24">
      <div className="text-center">
        <h2 className="font-headline text-3xl md:text-4xl font-bold">Work Experience</h2>
        <p className="mt-2 text-lg text-muted-foreground">
          A journey through the kitchens that shaped my craft.
        </p>
      </div>
      <div className="mt-12 relative">
        {/* The timeline bar */}
        <div className="absolute left-1/2 top-0 h-full w-0.5 -translate-x-1/2 bg-border"></div>
        
        {experiences.map((exp, index) => (
          <motion.div
            key={index}
            className="relative mb-12"
            initial={{ opacity: 0, x: index % 2 === 0 ? 50 : -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
          >
            <div className="absolute left-1/2 top-5 -translate-x-1/2 rounded-full bg-primary p-2 text-primary-foreground">
              <Briefcase className="h-5 w-5" />
            </div>
            <Card className={`w-[calc(50%-2rem)] ${index % 2 === 0 ? 'ml-auto mr-[2rem]' : 'ml-[2rem]'}`}>
              <CardHeader>
                <CardTitle>{exp.role}</CardTitle>
                <CardDescription>{exp.company} - {exp.location}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{exp.department}</p>
                <p className="text-sm font-semibold text-primary">{exp.duration}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
