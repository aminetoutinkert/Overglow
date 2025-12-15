'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { Card } from '@/components/ui/card';
import { Slider } from '@/components/ui/slider';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

interface Feature {
  name: string;
  basePrice: number;
  range: [number, number];
  step: number;
}

export default function PricingCalculator() {
  const t = useTranslations('pricing');
  const [selectedFeatures, setSelectedFeatures] = useState<Record<string, number>>({});
  const [includeHosting, setIncludeHosting] = useState(true);
  const [includeSupport, setIncludeSupport] = useState(true);
  const [estimatedPrice, setEstimatedPrice] = useState(0);

  const features: Feature[] = [
    { name: 'pages', basePrice: 200, range: [1, 20], step: 1 },
    { name: 'features', basePrice: 500, range: [0, 10], step: 1 },
    { name: 'seo', basePrice: 300, range: [0, 3], step: 1 },
    { name: 'content', basePrice: 150, range: [0, 5], step: 1 }
  ];

  useEffect(() => {
    calculatePrice();
  }, [selectedFeatures, includeHosting, includeSupport]);

  const calculatePrice = () => {
    let total = 0;
    
    features.forEach(feature => {
      const quantity = selectedFeatures[feature.name] || 0;
      total += feature.basePrice * quantity;
    });

    if (includeHosting) total += 100;
    if (includeSupport) total += 150;

    setEstimatedPrice(total);
  };

  const handleFeatureChange = (featureName: string, value: number[]) => {
    setSelectedFeatures(prev => ({
      ...prev,
      [featureName]: value[0]
    }));
  };

  return (
    <section id="pricing" className="py-24 bg-zinc-50 dark:bg-zinc-950">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-zinc-900 dark:text-zinc-50 mb-4 tracking-tighter">
            {t('title')} <span className="text-indigo-400">{t('titleAccent')}</span>
          </h2>
          <p className="text-lg md:text-xl text-zinc-600 dark:text-zinc-400 max-w-3xl mx-auto tracking-normal">
            {t('subtitle')}
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto bg-white dark:bg-zinc-900/50 backdrop-blur-sm rounded-2xl border border-zinc-200 dark:border-white/10 ring-1 ring-zinc-200 dark:ring-white/10 ring-inset overflow-hidden shadow-sm">
          <div className="p-6 md:p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Features Selection */}
              <div className="space-y-6">
                {features.map((feature) => (
                  <motion.div
                    key={feature.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="space-y-4"
                  >
                    <div className="flex justify-between items-center">
                      <Label className="font-medium text-zinc-700 dark:text-zinc-300 uppercase tracking-widest text-xs">
                        {t(`features.${feature.name}.name`)}
                      </Label>
                      <Badge className="bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300 border-indigo-200 dark:border-indigo-500/30">
                        ${feature.basePrice} {t('perUnit')}
                      </Badge>
                    </div>
                    
                    <div className="space-y-2">
                      <Slider
                        min={feature.range[0]}
                        max={feature.range[1]}
                        step={feature.step}
                        defaultValue={[0]}
                        onValueChange={(value) => handleFeatureChange(feature.name, value)}
                        className="cursor-pointer"
                      />
                      <div className="flex justify-between text-sm text-zinc-500 tracking-normal">
                        <span>{feature.range[0]}</span>
                        <span className="text-zinc-700 dark:text-zinc-400 font-medium">
                          {selectedFeatures[feature.name] || 0} {t(`features.${feature.name}.name`)}
                        </span>
                        <span>{feature.range[1]}</span>
                      </div>
                    </div>
                  </motion.div>
                ))}

                {/* Additional Services */}
                <div className="space-y-4 pt-6 border-t border-zinc-200 dark:border-white/10">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="font-medium text-zinc-700 dark:text-zinc-300 tracking-tight">
                        {t('hosting.name')}
                      </Label>
                      <p className="text-sm text-zinc-500 tracking-normal">
                        {t('hosting.description')}
                      </p>
                    </div>
                    <Switch
                      checked={includeHosting}
                      onCheckedChange={setIncludeHosting}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="font-medium text-zinc-300 tracking-tight">
                        {t('support.name')}
                      </Label>
                      <p className="text-sm text-zinc-500 tracking-normal">
                        {t('support.description')}
                      </p>
                    </div>
                    <Switch
                      checked={includeSupport}
                      onCheckedChange={setIncludeSupport}
                    />
                  </div>
                </div>
              </div>

              {/* Price Summary */}
              <div className="bg-indigo-50 dark:bg-indigo-500/10 rounded-xl p-6 border border-indigo-200 dark:border-indigo-500/20 ring-1 ring-indigo-200 dark:ring-indigo-500/20 ring-inset">
                <h3 className="text-xl font-bold text-zinc-900 dark:text-zinc-50 mb-4 tracking-tight">{t('summary')}</h3>
                
                <div className="space-y-4 mb-6">
                  {Object.entries(selectedFeatures).map(([feature, quantity]) => {
                    const featureConfig = features.find(f => f.name === feature);
                    if (!featureConfig || quantity === 0) return null;
                    
                    const price = featureConfig.basePrice * quantity;
                    return (
                      <div key={feature} className="flex justify-between text-zinc-700 dark:text-zinc-300 tracking-normal">
                        <span>{t(`features.${feature}.name`)} ({quantity})</span>
                        <span className="font-medium">${price.toLocaleString()}</span>
                      </div>
                    );
                  })}

                  {includeHosting && (
                    <div className="flex justify-between text-zinc-300 tracking-normal">
                      <span>{t('hosting.name')} ({t('monthly')})</span>
                      <span className="font-medium">$100</span>
                    </div>
                  )}

                  {includeSupport && (
                    <div className="flex justify-between text-zinc-300 tracking-normal">
                      <span>{t('support.name')} ({t('monthly')})</span>
                      <span className="font-medium">$150</span>
                    </div>
                  )}
                </div>

                <div className="border-t border-indigo-300 dark:border-indigo-500/30 pt-4 mb-6">
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-bold text-zinc-900 dark:text-zinc-50 tracking-tight">
                      {t('total')}
                    </span>
                    <span className="text-3xl font-bold text-indigo-400">
                      ${estimatedPrice.toLocaleString()}
                    </span>
                  </div>
                  <p className="text-sm text-indigo-300 mt-1 tracking-normal">
                    {t('note')}
                  </p>
                </div>

                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Button 
                    className="w-full bg-indigo-500 hover:bg-indigo-600 text-white py-6 rounded-xl font-medium transition-colors"
                  >
                    {t('cta')}
                  </Button>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
