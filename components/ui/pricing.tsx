"use client";

import { buttonVariants } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { useMediaQuery } from "@/hooks/use-media-query";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { Check, Star } from "lucide-react";
import { useState, useRef } from "react";
import confetti from "canvas-confetti";
import NumberFlow from "@number-flow/react";

export interface PricingPlan {
  name: string;
  price: string;
  yearlyPrice: string;
  period: string;
  features: string[];
  description: string;
  buttonText: string;
  href: string;
  isPopular: boolean;
  includesHeader?: string;
}

export interface PricingProps {
  plans: PricingPlan[];
  title?: string;
  description?: string;
  currencyPrefix?: string;
  currencyCode?: string;
  annualBillingText?: string;
  saveText?: string;
  billedMonthlyText?: string;
  billedAnnuallyText?: string;
  popularBadgeText?: string;
}

export function Pricing({
  plans,
  title = "Simple, Transparent Pricing",
  description = "Choose the plan that works for you\nAll plans include access to our platform, lead generation tools, and dedicated support.",
  currencyPrefix = "RM ",
  currencyCode = "MYR",
  annualBillingText = "Annual billing",
  saveText = "(Save 20%)",
  billedMonthlyText = "billed monthly",
  billedAnnuallyText = "billed annually",
  popularBadgeText = "Popular",
}: PricingProps) {
  const [isMonthly, setIsMonthly] = useState(true);
  const isDesktop = useMediaQuery("(min-width: 768px)");
  const switchRef = useRef<HTMLButtonElement>(null);

  const handleToggle = (checked: boolean) => {
    setIsMonthly(!checked);
    if (checked && switchRef.current) {
      const rect = switchRef.current.getBoundingClientRect();
      const x = rect.left + rect.width / 2;
      const y = rect.top + rect.height / 2;

      confetti({
        particleCount: 50,
        spread: 60,
        origin: {
          x: x / window.innerWidth,
          y: y / window.innerHeight,
        },
        colors: [
          "#25D366",
          "#10b981",
          "#fed100",
          "#0f172a",
        ],
        ticks: 200,
        gravity: 1.2,
        decay: 0.94,
        startVelocity: 30,
        shapes: ["circle"],
      });
    }
  };

  return (
    <div className="container mx-auto py-20 px-4 sm:px-6 lg:px-8">
      <div className="text-center space-y-4 mb-12">
        <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 break-keep">
          {title}
        </h2>
        <p className="text-muted-foreground text-lg whitespace-pre-line max-w-2xl mx-auto break-keep">
          {description}
        </p>
      </div>

      <div className="flex justify-center items-center mb-12">
        <label className="relative inline-flex items-center cursor-pointer">
          <Label className="cursor-pointer flex items-center">
            <Switch
              ref={switchRef as any}
              checked={!isMonthly}
              onCheckedChange={handleToggle}
              className="relative"
            />
          </Label>
        </label>
        <span className="ml-3 font-semibold text-slate-700">
          {annualBillingText} <span className="text-primary font-bold">{saveText}</span>
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto items-stretch">
        {plans.map((plan, index) => (
          <motion.div
            key={index}
            initial={{ y: 50, opacity: 1 }}
            whileInView={
              isDesktop
                ? {
                    y: plan.isPopular ? -20 : 0,
                    opacity: 1,
                    x: index === 2 ? -30 : index === 0 ? 30 : 0,
                    scale: index === 0 || index === 2 ? 0.94 : 1.0,
                  }
                : {}
            }
            viewport={{ once: true }}
            transition={{
              duration: 1.6,
              type: "spring",
              stiffness: 100,
              damping: 30,
              delay: 0.4,
              opacity: { duration: 0.5 },
            }}
            className={cn(
              `rounded-2xl border-[1px] p-8 bg-background text-center lg:flex lg:flex-col lg:justify-center relative shadow-sm hover:shadow-xl transition-shadow`,
              plan.isPopular ? "border-primary border-2 shadow-2xl" : "border-border",
              "flex flex-col",
              !plan.isPopular && "mt-5 md:mt-0",
              index === 0 || index === 2
                ? "z-0 transform translate-x-0 translate-y-0"
                : "z-10",
              index === 0 && "origin-right",
              index === 2 && "origin-left"
            )}
          >
            {plan.isPopular && (
              <div className="absolute top-0 right-0 bg-primary py-1 px-3 rounded-bl-xl rounded-tr-xl flex items-center shadow-sm">
                <Star className="text-primary-foreground h-4 w-4 fill-current" />
                <span className="text-primary-foreground ml-1 font-sans text-xs font-bold uppercase tracking-wide">
                  {popularBadgeText}
                </span>
              </div>
            )}
            <div className="flex-1 flex flex-col">
              <p className="text-lg font-bold text-muted-foreground uppercase tracking-wider">
                {plan.name}
              </p>
              <div className="mt-6 flex items-baseline justify-center gap-x-2">
                <span className="text-5xl font-extrabold tracking-tight text-foreground flex items-baseline">
                  <span className="text-2xl font-bold mr-1">{currencyPrefix}</span>
                  <NumberFlow
                    value={
                      isMonthly ? Number(plan.price) : Number(plan.yearlyPrice)
                    }
                    format={{
                      minimumFractionDigits: 0,
                      maximumFractionDigits: 0,
                    }}
                    transformTiming={{
                      duration: 500,
                      easing: "ease-out",
                    }}
                    willChange
                    className="font-variant-numeric: tabular-nums"
                  />
                </span>
                {plan.period !== "Next 3 months" && (
                  <span className="text-sm font-semibold leading-6 tracking-wide text-muted-foreground">
                    {plan.period.startsWith("/") ? plan.period : `/ ${plan.period}`}
                  </span>
                )}
              </div>

              <p className="text-xs leading-5 text-muted-foreground mt-1">
                {isMonthly ? billedMonthlyText : billedAnnuallyText}
              </p>

              {plan.includesHeader && (
                <div className="mt-5 text-xs font-bold text-emerald-800 bg-emerald-50 border border-emerald-200/60 py-1.5 px-3 rounded-lg text-left">
                  {plan.includesHeader}
                </div>
              )}

              <ul className="mt-5 gap-3 flex flex-col flex-1">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <Check className="h-4 w-4 text-primary mt-1 flex-shrink-0" />
                    <span className="text-left font-medium">{feature}</span>
                  </li>
                ))}
              </ul>

              <hr className="w-full my-6 border-slate-200" />

              <a
                href={plan.href}
                className={cn(
                  buttonVariants({
                    variant: "outline",
                  }),
                  "group relative w-full gap-2 overflow-hidden text-base font-bold tracking-tight py-6 rounded-xl",
                  "transform-gpu ring-offset-current transition-all duration-300 ease-out hover:ring-2 hover:ring-primary hover:ring-offset-1 hover:bg-primary hover:text-primary-foreground",
                  plan.isPopular
                    ? "bg-primary text-primary-foreground border-primary shadow-lg shadow-emerald-500/20"
                    : "bg-background text-foreground border-slate-200"
                )}
              >
                {plan.buttonText}
              </a>
              <p className="mt-5 text-xs leading-relaxed text-muted-foreground break-keep">
                {plan.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
