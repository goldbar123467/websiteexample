"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Quote, Star, ChevronLeft, ChevronRight, MapPin } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useTranslation } from "@/hooks";
import { cn } from "@/lib/utils";
import { fadeInUp } from "@/lib/animations";

interface Testimonial {
  id: number;
  name: string;
  location: string;
  rating: number;
  text: string;
  textEs: string;
  projectType: string;
  image?: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "The Martinez Family",
    location: "Carmel, IN",
    rating: 5,
    text: "From the first meeting, we felt like family. Gerardo and his son took the time to really understand what we wanted. When they said 'your handshake is our contract,' they meant it. Our home looks incredible, and they treated it with as much care as if it were their own.",
    textEs: "Desde la primera reunión, nos sentimos como familia. Gerardo y su hijo se tomaron el tiempo para realmente entender lo que queríamos. Cuando dijeron 'su apretón de manos es nuestro contrato', lo decían en serio. Nuestra casa se ve increíble.",
    projectType: "Complete Siding",
  },
  {
    id: 2,
    name: "Robert & Linda Thompson",
    location: "Fishers, IN",
    rating: 5,
    text: "We had three other contractors look at our complex roofline for siding. Two said they couldn't do it, one quoted an outrageous price. Gerardo's team not only did it beautifully, but came in under budget. You can tell they take real pride in their work.",
    textEs: "Tres contratistas vieron nuestra línea de techo compleja para el revestimiento. Dos dijeron que no podían hacerlo, uno cotizó un precio escandaloso. El equipo de Gerardo no solo lo hizo bellamente, sino que quedó por debajo del presupuesto.",
    projectType: "Complex Vinyl Siding",
  },
  {
    id: 3,
    name: "La Familia Hernández",
    location: "Indianapolis, IN",
    rating: 5,
    text: "Being able to communicate in Spanish made everything easier, but it was their work ethic that really impressed us. They arrived early every day, cleaned up perfectly, and the quality speaks for itself. They don't just do the job—they care about doing it right.",
    textEs: "Poder comunicarnos en español hizo todo más fácil, pero fue su ética de trabajo lo que realmente nos impresionó. Llegaban temprano todos los días, limpiaban perfectamente, y la calidad habla por sí misma. No solo hacen el trabajo—les importa hacerlo bien.",
    projectType: "Kitchen Remodel",
  },
  {
    id: 4,
    name: "Jennifer Walsh",
    location: "Westfield, IN",
    rating: 5,
    text: "After a storm damaged our siding, Gerardo's team was there the next morning to assess and start repairs. In a stressful time, they handled everything with professionalism and genuine kindness. I recommend them to everyone in my neighborhood now.",
    textEs: "Después de que una tormenta dañó nuestro revestimiento, el equipo de Gerardo estaba allí a la mañana siguiente para evaluar y comenzar las reparaciones. En un momento estresante, manejaron todo con profesionalismo y genuina amabilidad.",
    projectType: "Storm Damage Repair",
  },
  {
    id: 5,
    name: "The Patel Family",
    location: "Noblesville, IN",
    rating: 5,
    text: "What stood out was their honesty. They actually talked us out of more expensive options that we didn't need and recommended what would work best for our home and budget. That kind of integrity is rare. The finished work exceeded our expectations.",
    textEs: "Lo que destacó fue su honestidad. Realmente nos disuadieron de opciones más caras que no necesitábamos y recomendaron lo que funcionaría mejor para nuestra casa y presupuesto. Ese tipo de integridad es raro.",
    projectType: "New Siding Installation",
  },
];

export function Testimonials() {
  const { t, language } = useTranslation();
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const currentTestimonial = testimonials[currentIndex];

  return (
    <section id="testimonials" className="py-20 md:py-32 bg-cream-accent relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-primary-bg to-transparent" />
      <div className="absolute -top-20 -right-20 w-64 h-64 bg-construction-orange/5 rounded-full blur-3xl" />
      <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-deep-blue/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <Badge className="mb-4 bg-gold/10 text-gold border-gold/20">
            Customer Stories
          </Badge>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary-text mb-4">
            {t.testimonials.title}
          </h2>
          <p className="text-lg text-secondary-text max-w-2xl mx-auto">
            {t.testimonials.subtitle}
          </p>
        </motion.div>

        {/* Featured Testimonial */}
        <motion.div
          className="max-w-4xl mx-auto mb-16"
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <Card className="bg-white shadow-xl border-none overflow-hidden">
            <CardContent className="p-8 md:p-12">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentTestimonial.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Quote icon */}
                  <Quote className="w-12 h-12 text-construction-orange/20 mb-6" />

                  {/* Rating */}
                  <div className="flex gap-1 mb-6">
                    {[...Array(currentTestimonial.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-5 h-5 fill-gold text-gold"
                      />
                    ))}
                  </div>

                  {/* Testimonial text */}
                  <blockquote className="text-xl md:text-2xl text-primary-text font-medium leading-relaxed mb-8">
                    &ldquo;{language === "es" ? currentTestimonial.textEs : currentTestimonial.text}&rdquo;
                  </blockquote>

                  {/* Author info */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      {/* Avatar placeholder */}
                      <div className="w-14 h-14 rounded-full bg-gradient-to-br from-construction-orange to-deep-blue flex items-center justify-center text-white font-bold text-lg">
                        {currentTestimonial.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-bold text-primary-text">
                          {currentTestimonial.name}
                        </p>
                        <p className="text-sm text-secondary-text flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          {currentTestimonial.location}
                        </p>
                      </div>
                    </div>
                    <Badge variant="secondary">{currentTestimonial.projectType}</Badge>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Navigation */}
              <div className="flex items-center justify-between mt-8 pt-6 border-t">
                <div className="flex gap-2">
                  {testimonials.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentIndex(index)}
                      className={cn(
                        "w-2 h-2 rounded-full transition-all",
                        index === currentIndex
                          ? "w-8 bg-construction-orange"
                          : "bg-gray-300 hover:bg-gray-400"
                      )}
                    />
                  ))}
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={prevTestimonial}
                    className="rounded-full"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={nextTestimonial}
                    className="rounded-full"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Trust Indicators */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto"
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <TrustBadge
            icon={<Star className="w-6 h-6" />}
            value="5.0"
            label="Google Rating"
          />
          <TrustBadge
            icon={
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
              </svg>
            }
            value="100%"
            label="Satisfaction"
          />
          <TrustBadge
            icon={
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 6c1.4 0 2.8 1.1 2.8 2.5V11c.6.3 1 .9 1 1.5v3c0 1-.8 1.5-1.8 1.5h-4c-1 0-1.8-.7-1.8-1.5v-3c0-.6.4-1.2 1-1.5V9.5C9.2 8.1 10.6 7 12 7z"/>
              </svg>
            }
            value="Insured"
            label="Fully Licensed"
          />
          <TrustBadge
            icon={
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5s-3 1.34-3 3 1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/>
              </svg>
            }
            value="500+"
            label="Happy Families"
          />
        </motion.div>

        {/* CTA */}
        <motion.div
          className="text-center mt-12"
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <Button variant="outline" size="lg">
            {t.testimonials.readMore}
          </Button>
        </motion.div>
      </div>
    </section>
  );
}

function TrustBadge({
  icon,
  value,
  label,
}: {
  icon: React.ReactNode;
  value: string;
  label: string;
}) {
  return (
    <div className="text-center p-4 bg-white rounded-xl shadow-sm">
      <div className="w-12 h-12 mx-auto mb-2 rounded-full bg-construction-orange/10 text-construction-orange flex items-center justify-center">
        {icon}
      </div>
      <div className="font-bold text-xl text-primary-text">{value}</div>
      <div className="text-xs text-secondary-text">{label}</div>
    </div>
  );
}
