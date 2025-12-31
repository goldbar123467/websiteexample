"use client";

import { motion } from "framer-motion";
import {
  Shield,
  Users,
  MapPin,
  Languages,
  Award,
  Clock,
  ThumbsUp,
  Wrench,
  Heart,
  CheckCircle2,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useTranslation } from "@/hooks";
import { fadeInUp, staggerContainer } from "@/lib/animations";

const features = [
  {
    icon: Shield,
    titleKey: "fullyInsured",
    descriptionKey: "fullyInsuredDesc",
    color: "text-forest-green",
    bgColor: "bg-forest-green/10",
    borderColor: "border-forest-green/20",
  },
  {
    icon: Users,
    titleKey: "familyOwned",
    descriptionKey: "familyOwnedDesc",
    color: "text-deep-blue",
    bgColor: "bg-deep-blue/10",
    borderColor: "border-deep-blue/20",
  },
  {
    icon: MapPin,
    titleKey: "localExperts",
    descriptionKey: "localExpertsDesc",
    color: "text-construction-orange",
    bgColor: "bg-construction-orange/10",
    borderColor: "border-construction-orange/20",
  },
  {
    icon: Languages,
    titleKey: "bilingual",
    descriptionKey: "bilingualDesc",
    color: "text-red-600",
    bgColor: "bg-red-50",
    borderColor: "border-red-200",
  },
  {
    icon: Award,
    titleKey: "qualityGuarantee",
    descriptionKey: "qualityGuaranteeDesc",
    color: "text-amber-600",
    bgColor: "bg-amber-50",
    borderColor: "border-amber-200",
  },
  {
    icon: Clock,
    titleKey: "onTime",
    descriptionKey: "onTimeDesc",
    color: "text-purple-600",
    bgColor: "bg-purple-50",
    borderColor: "border-purple-200",
  },
];

const guarantees = [
  { icon: ThumbsUp, text: "100% Satisfaction Guarantee" },
  { icon: Wrench, text: "Workmanship Warranty" },
  { icon: Heart, text: "Treat Your Home Like Ours" },
];

export function WhyChooseUs() {
  const { t } = useTranslation();

  return (
    <section id="why-us" className="py-20 md:py-32 bg-slate-50 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <Badge className="mb-4 bg-construction-orange/10 text-construction-orange border-construction-orange/20">
            {t.whyUs.badge}
          </Badge>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary-text mb-4">
            {t.whyUs.title}
          </h2>
          <p className="text-lg text-secondary-text max-w-3xl mx-auto">
            {t.whyUs.subtitle}
          </p>
        </motion.div>

        {/* Heritage Banner */}
        <motion.div
          className="mb-16 bg-gradient-to-r from-deep-blue via-deep-blue to-construction-orange rounded-2xl p-8 md:p-12 text-white relative overflow-hidden"
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />

          <div className="relative z-10 max-w-4xl">
            <p className="text-construction-orange font-semibold mb-2">
              Desde Jalisco hasta Indianapolis
            </p>
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              {t.whyUs.heritage.title}
            </h3>
            <p className="text-white/90 text-lg leading-relaxed mb-6">
              {t.whyUs.heritage.description}
            </p>
            <div className="flex flex-wrap gap-3">
              <Badge className="bg-white/20 text-white border-white/30 text-sm py-1">
                Trabajo Honesto
              </Badge>
              <Badge className="bg-white/20 text-white border-white/30 text-sm py-1">
                Palabra de Honor
              </Badge>
              <Badge className="bg-white/20 text-white border-white/30 text-sm py-1">
                Orgullo en el Oficio
              </Badge>
            </div>
          </div>
        </motion.div>

        {/* Feature Cards Grid */}
        <motion.div
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {features.map((feature, index) => (
            <motion.div key={feature.titleKey} variants={fadeInUp}>
              <FeatureCard feature={feature} t={t} index={index} />
            </motion.div>
          ))}
        </motion.div>

        {/* Guarantees Bar */}
        <motion.div
          className="bg-white rounded-2xl shadow-lg p-8"
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-primary-text mb-2">
              {t.whyUs.guarantees.title}
            </h3>
            <p className="text-secondary-text">
              {t.whyUs.guarantees.subtitle}
            </p>
          </div>

          <div className="grid sm:grid-cols-3 gap-6">
            {guarantees.map((guarantee, index) => (
              <motion.div
                key={guarantee.text}
                className="flex flex-col items-center text-center p-4"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="w-16 h-16 rounded-full bg-forest-green/10 flex items-center justify-center mb-4">
                  <guarantee.icon className="w-8 h-8 text-forest-green" />
                </div>
                <p className="font-semibold text-primary-text">{guarantee.text}</p>
              </motion.div>
            ))}
          </div>

          {/* Trust Indicators */}
          <div className="mt-8 pt-8 border-t border-gray-100">
            <div className="flex flex-wrap justify-center items-center gap-6 text-sm text-secondary-text">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-forest-green" />
                <span>Licensed & Bonded</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-forest-green" />
                <span>BBB Accredited</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-forest-green" />
                <span>Free Estimates</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-forest-green" />
                <span>Financing Available</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function FeatureCard({
  feature,
  t,
  index,
}: {
  feature: (typeof features)[0];
  t: any;
  index: number;
}) {
  const Icon = feature.icon;

  return (
    <Card
      className={`h-full border-2 ${feature.borderColor} hover:shadow-lg transition-all duration-300 group`}
    >
      <CardContent className="p-6">
        <motion.div
          className={`w-14 h-14 rounded-xl ${feature.bgColor} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}
          whileHover={{ rotate: [0, -10, 10, 0] }}
          transition={{ duration: 0.5 }}
        >
          <Icon className={`w-7 h-7 ${feature.color}`} />
        </motion.div>

        <h3 className="text-xl font-bold text-primary-text mb-2">
          {t.whyUs.features[feature.titleKey]}
        </h3>
        <p className="text-secondary-text leading-relaxed">
          {t.whyUs.features[feature.descriptionKey]}
        </p>

        {/* Special badge for bilingual */}
        {feature.titleKey === "bilingual" && (
          <Badge className="mt-4 bg-red-100 text-red-700 border-red-200">
            Se Habla Español
          </Badge>
        )}

        {/* Special badge for family owned */}
        {feature.titleKey === "familyOwned" && (
          <div className="mt-4 flex items-center gap-2 text-sm text-deep-blue">
            <span className="font-medium">2 Generations Strong</span>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
