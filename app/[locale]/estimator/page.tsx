'use client';

import { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Progress } from '@/components/ui/progress';
import { Brain, Calculator, TrendingUp, Users, Clock, Share2, CheckCircle2, AlertCircle } from 'lucide-react';
import confetti from 'canvas-confetti';

const industryComplexity = {
  ecommerce: 1.5,
  saas: 2.0,
  corporate: 1.0,
  portfolio: 0.8,
  blog: 0.6,
};

const featureComplexity = {
  'payment-gateway': 2.0,
  'user-authentication': 1.5,
  'realtime-data': 2.5,
  'ai-integration': 3.0,
  multilingual: 1.8,
  'analytics-dashboard': 2.2,
};

export default function EstimatorPage() {
  const t = useTranslations('estimator');
  const [projectType, setProjectType] = useState('ecommerce');
  const [features, setFeatures] = useState<string[]>(['payment-gateway', 'user-authentication']);
  const [timeline, setTimeline] = useState([12]);
  const [teamSize, setTeamSize] = useState([4]);
  const [showResults, setShowResults] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const estimate = useMemo(() => {
    let baseCost = 30000;
    const typeMultiplier = industryComplexity[projectType as keyof typeof industryComplexity] || 1.0;
    
    let featureCost = 0;
    features.forEach((feature) => {
      featureCost += (featureComplexity[feature as keyof typeof featureComplexity] || 1.0) * 15000;
    });

    const timelineFactor = timeline[0] < 8 ? 1.5 : timeline[0] < 12 ? 1.2 : 1.0;
    const teamFactor = teamSize[0] > 6 ? 1.3 : teamSize[0] > 4 ? 1.1 : 1.0;
    
    const calculatedCost = (baseCost * typeMultiplier + featureCost) * timelineFactor * teamFactor;
    const minCost = Math.round((calculatedCost * 1.15) / 1000) * 1000;
    const maxCost = Math.round((calculatedCost * 1.25) / 1000) * 1000;

    const developers = Math.max(2, Math.floor(teamSize[0] * 0.6));
    const designers = Math.max(1, Math.floor(teamSize[0] * 0.25));
    const pm = 1;
    const qa = Math.max(1, Math.floor(teamSize[0] * 0.15));

    const phases = {
      discovery: Math.max(2, Math.floor(timeline[0] * 0.15)),
      design: Math.max(3, Math.floor(timeline[0] * 0.25)),
      development: Math.max(4, Math.floor(timeline[0] * 0.4)),
      testing: Math.max(2, Math.floor(timeline[0] * 0.15)),
      launch: Math.max(1, Math.floor(timeline[0] * 0.05)),
    };

    const projectedROI = Math.round(Math.random() * 300 + 150);
    const riskLevel = timeline[0] < 8 ? 'high' : timeline[0] < 12 ? 'medium' : 'low';
    const confidence = Math.round(85 - Math.random() * 10);

    const recommendations = [
      timeline[0] < 12 && 'Consider extending timeline for better quality',
      features.includes('ai-integration') && 'AI features may require additional research time',
      teamSize[0] < 4 && 'Smaller team may extend delivery timeline',
      projectType === 'ecommerce' && 'E-commerce projects benefit from phased launch approach',
    ].filter(Boolean) as string[];

    return { minCost, maxCost, developers, designers, pm, qa, phases, projectedROI, riskLevel, confidence, recommendations };
  }, [projectType, features, timeline, teamSize]);

  const handleCalculate = async () => {
    setIsLoading(true);
    setShowResults(false);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
    });

    setShowResults(true);
    setIsLoading(false);
  };

  const handleShare = async () => {
    const text = `Project Estimate: MAD ${estimate.minCost.toLocaleString()} - ${estimate.maxCost.toLocaleString()}\nTimeline: ${timeline[0]} weeks\nTeam: ${teamSize[0]} members\nROI: +${estimate.projectedROI}%`;
    
    try {
      await navigator.share({ title: 'Project Estimate', text, url: window.location.href });
    } catch {
      navigator.clipboard.writeText(text);
      alert('Estimate copied to clipboard!');
    }
  };

  const toggleFeature = (feature: string) => {
    setFeatures(prev => 
      prev.includes(feature) ? prev.filter(f => f !== feature) : [...prev, feature]
    );
  };

  const getRiskColor = (risk: string) => {
    return risk === 'high' ? 'text-red-500' : risk === 'medium' ? 'text-yellow-500' : 'text-green-500';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-violet-100 dark:from-zinc-900 dark:to-indigo-950/30 pt-24 pb-16">
      <div className="container mx-auto px-4 md:px-6">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 mb-6 mx-auto">
            <Brain className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-zinc-900 dark:text-zinc-50 mb-4 tracking-tighter">
            AI-Powered <span className="bg-gradient-to-r from-indigo-600 to-violet-500 text-transparent bg-clip-text">Project Estimator</span>
          </h1>
          <p className="text-lg md:text-xl text-zinc-600 dark:text-zinc-400 max-w-3xl mx-auto">
            Get instant, data-driven estimates for your digital project
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-7xl mx-auto">
          {/* Input Section */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
            <Card className="bg-white dark:bg-zinc-900/50 border-zinc-200 dark:border-zinc-800">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calculator className="w-5 h-5 text-indigo-500" />
                  Project Details
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label>Project Type</Label>
                  <Select value={projectType} onValueChange={setProjectType}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="ecommerce">E-commerce Platform</SelectItem>
                      <SelectItem value="saas">SaaS Application</SelectItem>
                      <SelectItem value="corporate">Corporate Website</SelectItem>
                      <SelectItem value="portfolio">Portfolio Site</SelectItem>
                      <SelectItem value="blog">Blog/Content Site</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-3">
                  <Label>Features</Label>
                  {Object.keys(featureComplexity).map((feature) => (
                    <div key={feature} className="flex items-center space-x-2">
                      <Checkbox
                        id={feature}
                        checked={features.includes(feature)}
                        onCheckedChange={() => toggleFeature(feature)}
                      />
                      <label htmlFor={feature} className="text-sm cursor-pointer capitalize">
                        {feature.replace(/-/g, ' ')}
                      </label>
                    </div>
                  ))}
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between">
                    <Label>Timeline: {timeline[0]} weeks</Label>
                  </div>
                  <Slider value={timeline} onValueChange={setTimeline} min={4} max={24} step={1} />
                  <div className="flex justify-between text-xs text-zinc-500">
                    <span>4 weeks</span>
                    <span>24 weeks</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between">
                    <Label>Team Size: {teamSize[0]} members</Label>
                  </div>
                  <Slider value={teamSize} onValueChange={setTeamSize} min={2} max={10} step={1} />
                  <div className="flex justify-between text-xs text-zinc-500">
                    <span>2 members</span>
                    <span>10 members</span>
                  </div>
                </div>

                <Button onClick={handleCalculate} disabled={isLoading} className="w-full bg-gradient-to-r from-indigo-600 to-violet-500 hover:from-indigo-700 hover:to-violet-600" size="lg">
                  {isLoading ? 'Calculating...' : 'Calculate Estimate'}
                </Button>
              </CardContent>
            </Card>
          </motion.div>

          {/* Results Section */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
            {showResults && (
              <>
                <Card className="bg-gradient-to-br from-indigo-500 to-violet-500 text-white border-0">
                  <CardContent className="p-8">
                    <div className="text-center">
                      <p className="text-indigo-100 mb-2 uppercase tracking-widest text-xs">Estimated Cost</p>
                      <p className="text-5xl font-bold mb-4">
                        MAD {estimate.minCost.toLocaleString()} - {estimate.maxCost.toLocaleString()}
                      </p>
                      <div className="flex items-center justify-center gap-2 text-indigo-100">
                        <TrendingUp className="w-4 h-4" />
                        <span>Projected ROI: +{estimate.projectedROI}%</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-white dark:bg-zinc-900/50">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Users className="w-5 h-5" />
                      Team Composition
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex justify-between"><span>Developers</span><span className="font-bold">{estimate.developers}</span></div>
                    <div className="flex justify-between"><span>Designers</span><span className="font-bold">{estimate.designers}</span></div>
                    <div className="flex justify-between"><span>Project Manager</span><span className="font-bold">{estimate.pm}</span></div>
                    <div className="flex justify-between"><span>QA Engineers</span><span className="font-bold">{estimate.qa}</span></div>
                  </CardContent>
                </Card>

                <Card className="bg-white dark:bg-zinc-900/50">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Clock className="w-5 h-5" />
                      Timeline Breakdown
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {Object.entries(estimate.phases).map(([phase, weeks]) => (
                      <div key={phase} className="space-y-1">
                        <div className="flex justify-between text-sm">
                          <span className="capitalize">{phase}</span>
                          <span>{weeks} weeks</span>
                        </div>
                        <Progress value={(weeks / timeline[0]) * 100} className="h-2" />
                      </div>
                    ))}
                  </CardContent>
                </Card>

                {estimate.recommendations.length > 0 && (
                  <Card className="bg-white dark:bg-zinc-900/50">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <AlertCircle className="w-5 h-5" />
                        Recommendations
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      {estimate.recommendations.map((rec, i) => (
                        <div key={i} className="flex items-start gap-2 text-sm">
                          <CheckCircle2 className="w-4 h-4 text-indigo-500 mt-0.5" />
                          <span>{rec}</span>
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                )}

                <Button onClick={handleShare} variant="outline" className="w-full" size="lg">
                  <Share2 className="w-4 h-4 mr-2" />
                  Share Estimate
                </Button>
              </>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
