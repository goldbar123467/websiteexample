"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
  PieChart,
  Pie,
} from "recharts";
import {
  TrendingUp,
  DollarSign,
  Home,
  Zap,
  Calculator,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useTranslation } from "@/hooks";
import { fadeInUp, staggerContainer } from "@/lib/animations";

// ROI Data
const energySavingsData = [
  { month: "Jan", before: 280, after: 180 },
  { month: "Feb", before: 260, after: 165 },
  { month: "Mar", before: 220, after: 145 },
  { month: "Apr", before: 180, after: 120 },
  { month: "May", before: 140, after: 95 },
  { month: "Jun", before: 200, after: 130 },
  { month: "Jul", before: 240, after: 155 },
  { month: "Aug", before: 250, after: 160 },
  { month: "Sep", before: 200, after: 130 },
  { month: "Oct", before: 180, after: 115 },
  { month: "Nov", before: 240, after: 155 },
  { month: "Dec", before: 290, after: 185 },
];

const roiTimelineData = [
  { year: 0, value: -15000, label: "Investment" },
  { year: 1, value: -13200, label: "Year 1" },
  { year: 2, value: -11400, label: "Year 2" },
  { year: 3, value: -9600, label: "Year 3" },
  { year: 4, value: -7800, label: "Year 4" },
  { year: 5, value: -6000, label: "Year 5" },
  { year: 6, value: -4200, label: "Year 6" },
  { year: 7, value: -2400, label: "Year 7" },
  { year: 8, value: -600, label: "Year 8" },
  { year: 9, value: 1200, label: "Break Even" },
  { year: 10, value: 3000, label: "Year 10" },
];

const materialComparisonData = [
  {
    material: "Vinyl",
    lifespan: 40,
    cost: 8,
    maintenance: 2,
    roi: 85,
    color: "#FF6B00",
  },
  {
    material: "Fiber Cement",
    lifespan: 50,
    cost: 12,
    maintenance: 4,
    roi: 78,
    color: "#1E3A5F",
  },
  {
    material: "Wood",
    lifespan: 20,
    cost: 10,
    maintenance: 8,
    roi: 65,
    color: "#8B4513",
  },
  {
    material: "Metal",
    lifespan: 60,
    cost: 15,
    maintenance: 1,
    roi: 72,
    color: "#4A5568",
  },
];

const homeValueData = [
  { name: "Siding", value: 76, fill: "#FF6B00" },
  { name: "Windows", value: 68, fill: "#1E3A5F" },
  { name: "Roof", value: 65, fill: "#2D5A27" },
  { name: "Kitchen", value: 54, fill: "#D4AF37" },
];

export function ROICalculator() {
  const { t } = useTranslation();
  const [currentBill, setCurrentBill] = useState("200");
  const [sqft, setSqft] = useState("2000");
  const [materialType, setMaterialType] = useState("vinyl");
  const [showResults, setShowResults] = useState(false);

  const calculateSavings = () => {
    const bill = parseFloat(currentBill) || 200;
    const sqftNum = parseFloat(sqft) || 2000;
    const savingsPercent = materialType === "vinyl" ? 0.35 : materialType === "fiber_cement" ? 0.30 : 0.25;

    const monthlySavings = bill * savingsPercent;
    const yearlySavings = monthlySavings * 12;
    const tenYearSavings = yearlySavings * 10;

    return {
      monthly: monthlySavings.toFixed(0),
      yearly: yearlySavings.toFixed(0),
      tenYear: tenYearSavings.toFixed(0),
    };
  };

  const savings = calculateSavings();

  return (
    <section id="roi" className="py-20 md:py-32 bg-gradient-to-b from-slate-50 to-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-construction-orange/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-0 w-96 h-96 bg-deep-blue/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          className="text-center mb-12 md:mb-16"
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <Badge className="mb-4 bg-forest-green/10 text-forest-green border-forest-green/20">
            Smart Investment
          </Badge>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary-text mb-4">
            {t.roi.title}
          </h2>
          <p className="text-lg text-secondary-text max-w-3xl mx-auto">
            {t.roi.subtitle}. New siding isn't just an expense—it's an investment that pays dividends
            in energy savings, home value, and curb appeal.
          </p>
        </motion.div>

        {/* Key Stats Cards */}
        <motion.div
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <StatCard
            icon={<TrendingUp className="w-6 h-6" />}
            value="76%"
            label="Cost Recovery at Sale"
            color="construction-orange"
          />
          <StatCard
            icon={<Zap className="w-6 h-6" />}
            value="35%"
            label="Energy Bill Reduction"
            color="forest-green"
          />
          <StatCard
            icon={<Home className="w-6 h-6" />}
            value="$15K+"
            label="Avg. Home Value Increase"
            color="deep-blue"
          />
          <StatCard
            icon={<DollarSign className="w-6 h-6" />}
            value="8-10 yrs"
            label="Typical ROI Timeline"
            color="amber-600"
          />
        </motion.div>

        {/* Charts Tabs */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <Tabs defaultValue="energy" className="w-full">
            <TabsList className="grid w-full max-w-2xl mx-auto grid-cols-3 mb-8">
              <TabsTrigger value="energy">{t.roi.energySavings.title}</TabsTrigger>
              <TabsTrigger value="comparison">{t.roi.comparison.title}</TabsTrigger>
              <TabsTrigger value="value">{t.roi.homeValue.title}</TabsTrigger>
            </TabsList>

            {/* Energy Savings Chart */}
            <TabsContent value="energy">
              <Card className="shadow-xl">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Zap className="w-5 h-5 text-forest-green" />
                    Monthly Energy Bill Comparison
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={energySavingsData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                        <XAxis dataKey="month" stroke="#6B7280" fontSize={12} />
                        <YAxis stroke="#6B7280" fontSize={12} tickFormatter={(v) => `$${v}`} />
                        <Tooltip
                          formatter={(value) => [`$${value}`, ""]}
                          contentStyle={{
                            backgroundColor: "white",
                            border: "1px solid #E5E7EB",
                            borderRadius: "8px",
                          }}
                        />
                        <Area
                          type="monotone"
                          dataKey="before"
                          name="Before New Siding"
                          stroke="#DC2626"
                          fill="#FEE2E2"
                          strokeWidth={2}
                        />
                        <Area
                          type="monotone"
                          dataKey="after"
                          name="After New Siding"
                          stroke="#16A34A"
                          fill="#DCFCE7"
                          strokeWidth={2}
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="flex justify-center gap-8 mt-4">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-red-500" />
                      <span className="text-sm text-secondary-text">Before New Siding</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-green-500" />
                      <span className="text-sm text-secondary-text">After New Siding</span>
                    </div>
                  </div>
                  <div className="mt-6 p-4 bg-green-50 rounded-lg border border-green-200">
                    <p className="text-center text-green-800 font-medium">
                      Average Annual Savings: <span className="text-2xl font-bold">$1,800</span>
                    </p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Material Comparison Chart */}
            <TabsContent value="comparison">
              <Card className="shadow-xl">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-deep-blue" />
                    Siding Material Comparison
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={materialComparisonData} layout="vertical">
                        <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                        <XAxis type="number" stroke="#6B7280" fontSize={12} />
                        <YAxis dataKey="material" type="category" stroke="#6B7280" fontSize={12} width={100} />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: "white",
                            border: "1px solid #E5E7EB",
                            borderRadius: "8px",
                          }}
                        />
                        <Bar dataKey="roi" name="ROI Score" radius={[0, 4, 4, 0]}>
                          {materialComparisonData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
                    {materialComparisonData.map((material) => (
                      <div
                        key={material.material}
                        className="p-3 rounded-lg border"
                        style={{ borderColor: material.color }}
                      >
                        <p className="font-semibold text-sm" style={{ color: material.color }}>
                          {material.material}
                        </p>
                        <p className="text-xs text-secondary-text mt-1">
                          Lifespan: {material.lifespan} years
                        </p>
                        <p className="text-xs text-secondary-text">
                          Cost: ${material.cost}/sqft
                        </p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Home Value Chart */}
            <TabsContent value="value">
              <Card className="shadow-xl">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Home className="w-5 h-5 text-construction-orange" />
                    Cost Recovery by Project Type
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-8 items-center">
                    <div className="h-64">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={homeValueData}
                            dataKey="value"
                            nameKey="name"
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={100}
                            paddingAngle={2}
                            label={({ name, value }) => `${name}: ${value}%`}
                          >
                            {homeValueData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.fill} />
                            ))}
                          </Pie>
                          <Tooltip
                            formatter={(value) => [`${value}% cost recovery`, ""]}
                            contentStyle={{
                              backgroundColor: "white",
                              border: "1px solid #E5E7EB",
                              borderRadius: "8px",
                            }}
                          />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                    <div className="space-y-4">
                      <h4 className="font-semibold text-lg text-primary-text">
                        Siding Leads in ROI
                      </h4>
                      <p className="text-secondary-text">
                        According to the 2024 Cost vs. Value Report, new siding provides
                        one of the highest returns on investment for exterior improvements.
                      </p>
                      <ul className="space-y-2">
                        {homeValueData.map((item) => (
                          <li key={item.name} className="flex items-center gap-2">
                            <CheckCircle2
                              className="w-4 h-4"
                              style={{ color: item.fill }}
                            />
                            <span className="text-sm">
                              {item.name}: <strong>{item.value}%</strong> cost recovery
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </motion.div>

        {/* ROI Calculator */}
        <motion.div
          className="mt-16"
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <Card className="shadow-xl border-2 border-construction-orange/20 overflow-hidden">
            <div className="bg-gradient-to-r from-construction-orange to-construction-orange/80 p-6 text-white">
              <div className="flex items-center gap-3">
                <Calculator className="w-8 h-8" />
                <div>
                  <h3 className="text-2xl font-bold">{t.roi.calculator.title}</h3>
                  <p className="text-white/80">See your potential savings with new siding</p>
                </div>
              </div>
            </div>
            <CardContent className="p-6 md:p-8">
              <div className="grid md:grid-cols-2 gap-8">
                {/* Calculator Inputs */}
                <div className="space-y-6">
                  <div>
                    <Label htmlFor="currentBill">{t.roi.calculator.currentBill}</Label>
                    <div className="relative mt-1">
                      <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <Input
                        id="currentBill"
                        type="number"
                        value={currentBill}
                        onChange={(e) => setCurrentBill(e.target.value)}
                        className="pl-9"
                        placeholder="200"
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="sqft">{t.roi.calculator.sqft}</Label>
                    <Input
                      id="sqft"
                      type="number"
                      value={sqft}
                      onChange={(e) => setSqft(e.target.value)}
                      className="mt-1"
                      placeholder="2000"
                    />
                  </div>

                  <div>
                    <Label>Siding Material</Label>
                    <Select value={materialType} onValueChange={setMaterialType}>
                      <SelectTrigger className="mt-1">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="vinyl">Vinyl (Best Value)</SelectItem>
                        <SelectItem value="fiber_cement">Fiber Cement</SelectItem>
                        <SelectItem value="wood">Wood</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <Button
                    onClick={() => setShowResults(true)}
                    className="w-full bg-construction-orange hover:bg-construction-orange/90"
                  >
                    {t.roi.calculator.calculate}
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>

                {/* Results */}
                <div className="bg-slate-50 rounded-xl p-6">
                  <h4 className="font-semibold text-lg text-primary-text mb-4">
                    {t.roi.calculator.result}
                  </h4>

                  <motion.div
                    className="space-y-4"
                    initial={false}
                    animate={showResults ? { opacity: 1, y: 0 } : { opacity: 0.5, y: 0 }}
                  >
                    <div className="bg-white rounded-lg p-4 border border-gray-200">
                      <p className="text-sm text-secondary-text">Monthly Savings</p>
                      <p className="text-3xl font-bold text-forest-green">
                        ${savings.monthly}
                      </p>
                    </div>

                    <div className="bg-white rounded-lg p-4 border border-gray-200">
                      <p className="text-sm text-secondary-text">Yearly Savings</p>
                      <p className="text-3xl font-bold text-deep-blue">
                        ${savings.yearly}
                      </p>
                    </div>

                    <div className="bg-gradient-to-r from-construction-orange to-construction-orange/80 rounded-lg p-4 text-white">
                      <p className="text-sm text-white/80">10-Year Savings</p>
                      <p className="text-4xl font-bold">
                        ${savings.tenYear}
                      </p>
                    </div>

                    <p className="text-xs text-secondary-text text-center">
                      *Estimates based on average Indianapolis energy costs and typical efficiency improvements
                    </p>
                  </motion.div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}

function StatCard({
  icon,
  value,
  label,
  color,
}: {
  icon: React.ReactNode;
  value: string;
  label: string;
  color: string;
}) {
  return (
    <motion.div variants={fadeInUp}>
      <Card className="h-full hover:shadow-lg transition-shadow">
        <CardContent className="p-6 text-center">
          <div
            className={`w-12 h-12 mx-auto mb-4 rounded-full bg-${color}/10 flex items-center justify-center text-${color}`}
          >
            {icon}
          </div>
          <p className={`text-3xl font-bold text-${color}`}>{value}</p>
          <p className="text-sm text-secondary-text mt-1">{label}</p>
        </CardContent>
      </Card>
    </motion.div>
  );
}
