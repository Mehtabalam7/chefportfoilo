import type { Testimonial, BlogPost } from './types';

export const testimonials: Testimonial[] = [
  {
    quote: "The menu created for our wedding was nothing short of spectacular. Every dish was a work of art, and our guests are still raving about the food. Truly an unforgettable culinary experience!",
    name: "Emily & Johnathan Doe",
    title: "Wedding Clients"
  },
  {
    quote: "Hiring this chef for our corporate gala was the best decision we made. The professionalism, creativity, and of course, the exquisite food, elevated our event to a whole new level.",
    name: "Sarah Jenkins",
    title: "Event-Manager, TechCorp"
  },
  {
    quote: "An absolute master of flavors. The private dining experience was intimate and exceptional. It felt like having a Michelin-star restaurant in our own home. We can't wait for the next occasion.",
    name: "Michael Chen",
    title: "Private Dining Client"
  }
];

export const blogPosts: BlogPost[] = [
  {
    slug: "the-art-of-plating",
    title: "The Art of Plating: Turning a Dish into a Masterpiece",
    date: "October 26, 2023",
    excerpt: "Plating is more than just putting food on a plate. It's about telling a story, creating an experience, and delighting the senses before the first bite. Discover the secrets behind beautiful presentation.",
    content: "<p>In the culinary world, we often say that the first bite is with the eyes. This couldn't be more true. The art of plating is a crucial skill for any chef, transforming a simple dish into an inviting masterpiece. It involves a careful consideration of color, texture, balance, and composition.</p><p>One fundamental principle is the 'rule of thirds.' Imagine your plate is divided into a nine-square grid. Placing key elements along these lines or at their intersections creates a more dynamic and visually appealing arrangement than centering everything. Another technique is to use the natural shapes and colors of the ingredients to create flow and movement on the plate. A swirl of sauce, a sprinkle of microgreens, or the strategic placement of a protein can guide the diner's eye and build anticipation.</p><p>Ultimately, great plating enhances the dining experience, showing the care and intention behind every dish. It’s a testament to the chef's philosophy that food should be a feast for all the senses.</p>",
    image: "blog-1"
  },
  {
    slug: "secrets-of-seasonal-cooking",
    title: "Secrets of Seasonal Cooking: Why Fresh and Local Matters",
    date: "September 15, 2023",
    excerpt: "Cooking with the seasons is the cornerstone of my culinary philosophy. It's a commitment to flavor, freshness, and sustainability that you can taste in every bite. Here's why it matters.",
    content: "<p>There's an unparalleled vibrancy to ingredients that are picked at their peak. A sun-ripened tomato in August, a crisp apple in October, tender asparagus in April—these are flavors that simply cannot be replicated out of season. Cooking seasonally means you're getting the best possible version of every ingredient.</p><p>Beyond taste, it's a more sustainable way to cook. Sourcing locally and seasonally reduces the environmental impact of long-distance transportation and supports local farmers and communities. It also encourages creativity in the kitchen, pushing chefs to adapt their menus to what the earth is providing at that moment.</p><p>Embracing seasonal cooking connects us to the rhythm of nature and results in food that is not only more delicious but also more meaningful.</p>",
    image: "blog-2"
  },
  {
    slug: "a-decade-in-the-kitchen",
    title: "A Decade in the Kitchen: Reflections on a Culinary Journey",
    date: "August 01, 2023",
    excerpt: "Ten years in the hotel industry has been a whirlwind of heat, pressure, and incredible creativity. I've learned that cooking is about so much more than just recipes; it's about people, passion, and perseverance.",
    content: "<p>Looking back on my ten years in professional kitchens, I'm struck by the lessons learned beyond the chopping block. The hotel industry is a demanding teacher. It taught me discipline, the importance of a strong team (a 'brigade de cuisine'), and how to perform under immense pressure.</p><p>But the most important lesson has been about connection. Food is a universal language. It's been my privilege to cook for people from all walks of life, to be a part of their celebrations, their important business deals, and their quiet moments of indulgence. Every plate I send out is a piece of my story, my passion, and my dedication to this craft.</p><p>This journey has been challenging, rewarding, and deeply fulfilling. I'm grateful for every moment and excited for what the next chapter holds.</p>",
    image: "blog-3"
  }
];
