'use client';

import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Mail, Phone, Video, MessageSquare, Clock, CheckCircle, Users } from 'lucide-react';
import { teamMembers } from '@/lib/contact';
import { useLocale, useTranslations } from 'next-intl';
import { useState } from 'react';
import { cn } from '@/lib/utils';

export default function TeamMembers() {
  const locale = useLocale();
  const t = useTranslations('Contact');
  const [activeMember, setActiveMember] = useState(0);

  const activeMemberData = teamMembers[activeMember];
  const activeName = activeMemberData.name[locale as keyof typeof activeMemberData.name];
  const activeRole = activeMemberData.role[locale as keyof typeof activeMemberData.role];
  const activeAvailability = activeMemberData.availability[locale as keyof typeof activeMemberData.availability];
  const isAvailable = activeAvailability.toLowerCase().includes('available');

  return (
    <div className="w-full">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-blue-600/10 text-blue-600 dark:text-blue-400 mb-6">
          <Users className="w-6 h-6" />
        </div>
        <h2 className="text-3xl md:text-4xl font-bold text-zinc-900 dark:text-zinc-50 mb-4 tracking-tight">
          {t('meetTheTeamTitle')}
        </h2>
        <p className="text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
          {t('meetTheTeamDescription')}
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Team List - Left Column */}
        <div className="lg:col-span-5 space-y-4">
          {teamMembers.map((member, index) => {
            const isSelected = activeMember === index;
            const memberName = member.name[locale as keyof typeof member.name];
            const memberRole = member.role[locale as keyof typeof member.role];
            const memberAvailable = member.availability[locale as keyof typeof member.availability].toLowerCase().includes('available');

            return (
              <motion.button
                key={member.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                onClick={() => setActiveMember(index)}
                className={cn(
                  "w-full text-left p-4 rounded-2xl border transition-all duration-300 group",
                  isSelected
                    ? "bg-white dark:bg-zinc-800/80 border-blue-500/50 dark:border-blue-500/50 shadow-lg shadow-blue-500/5 ring-1 ring-blue-500/20"
                    : "bg-white/50 dark:bg-zinc-900/50 border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 hover:bg-white dark:hover:bg-zinc-800"
                )}
              >
                <div className="flex items-center gap-4">
                  <div className="relative shrink-0">
                    <div className={cn(
                      "w-12 h-12 rounded-full overflow-hidden border-2 transition-colors",
                      isSelected ? "border-blue-500" : "border-transparent"
                    )}>
                      <img
                        src={member.photo}
                        alt={memberName}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className={cn(
                      "absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full border-2 border-white dark:border-zinc-900 flex items-center justify-center",
                      memberAvailable ? "bg-emerald-500" : "bg-amber-500"
                    )}>
                      {memberAvailable && <div className="w-1 h-1 bg-white rounded-full opacity-50" />}
                    </div>
                  </div>

                  <div className="flex-1 min-w-0">
                    <h3 className={cn(
                      "font-semibold text-sm transition-colors truncate",
                      isSelected ? "text-zinc-900 dark:text-white" : "text-zinc-700 dark:text-zinc-300"
                    )}>
                      {memberName}
                    </h3>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 truncate">
                      {memberRole}
                    </p>
                  </div>
                  
                  {isSelected && (
                    <div className="shrink-0 text-blue-500">
                       <div className="w-1.5 h-1.5 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.5)]" />
                    </div>
                  )}
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Selected Member Details - Right Column */}
        <div className="lg:col-span-7">
          <motion.div
            key={activeMember}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, type: "spring", stiffness: 200, damping: 25 }}
            className="h-full"
          >
            <Card className="h-full overflow-hidden border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-xl shadow-zinc-200/50 dark:shadow-black/20">
              {/* Cover / Header Gradient */}
              <div className="h-32 bg-gradient-to-r from-blue-600/10 via-indigo-600/10 to-purple-600/10 dark:from-blue-600/20 dark:via-indigo-600/20 dark:to-purple-600/20 relative">
                <div className="absolute inset-0 bg-grid-zinc-900/[0.05] dark:bg-grid-white/[0.05] bg-[bottom_1px]" />
              </div>

              <div className="px-8 pb-8 -mt-12 relative">
                {/* Profile Header */}
                <div className="flex flex-col sm:flex-row gap-6 items-end sm:items-start mb-8">
                  <div className="relative shrink-0">
                    <div className="w-24 h-24 rounded-2xl overflow-hidden border-4 border-white dark:border-zinc-900 shadow-xl">
                      <img
                        src={activeMemberData.photo}
                        alt={activeName}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>

                  <div className="flex-1 pt-2 sm:pt-14 space-y-2">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                      <div>
                        <h3 className="text-2xl font-bold text-zinc-900 dark:text-white leading-tight">
                          {activeName}
                        </h3>
                        <p className="text-blue-600 dark:text-blue-400 font-medium text-base">
                          {activeRole}
                        </p>
                      </div>
                      
                      <div className={cn(
                        "inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium border self-start",
                        isAvailable 
                          ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/20" 
                          : "bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/20"
                      )}>
                        <div className={cn(
                          "w-2 h-2 rounded-full animate-pulse",
                          isAvailable ? "bg-emerald-500" : "bg-amber-500"
                        )} />
                        {activeAvailability}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Content Body */}
                <div className="space-y-8">
                  {/* Specialties */}
                  <div className="space-y-3">
                    <h4 className="text-xs font-semibold text-zinc-400 uppercase tracking-widest">
                      {t('expertiseAreas')}
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {activeMemberData.specialties.map((specialty, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-700 rounded-md text-sm font-medium transition-colors hover:bg-zinc-200 dark:hover:bg-zinc-700"
                        >
                          {specialty[locale as keyof typeof specialty]}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Response Time */}
                    <div className="flex items-start gap-4 p-4 rounded-xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-100 dark:border-zinc-800">
                      <div className="p-2 rounded-lg bg-blue-100/50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400">
                        <Clock className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-xs text-zinc-500 dark:text-zinc-400 font-medium mb-1">
                          {t('responseTime')}
                        </p>
                        <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-200">
                          {t('responseTimeDirect')}
                        </p>
                      </div>
                    </div>

                    {/* Languages */}
                    <div className="flex items-start gap-4 p-4 rounded-xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-100 dark:border-zinc-800">
                      <div className="p-2 rounded-lg bg-indigo-100/50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
                         <MessageSquare className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-xs text-zinc-500 dark:text-zinc-400 font-medium mb-1">
                          {t('languages')}
                        </p>
                        <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-200">
                          {locale === 'ar' ? 'العربية، الفرنسية، الإنجليزية' : 'Arabic, French, English'}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="pt-6 border-t border-zinc-100 dark:border-zinc-800 flex flex-col sm:flex-row gap-3">
                    <Button
                      className="flex-1 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 hover:bg-zinc-800 dark:hover:bg-zinc-100 shadow-lg shadow-zinc-500/10"
                      onClick={() => window.open(`mailto:${activeMemberData.email}`)}
                    >
                      <Mail className="w-4 h-4 mr-2" />
                      {t('emailDirect')}
                    </Button>
                    <Button
                      variant="outline"
                      className="flex-1 border-zinc-200 dark:border-zinc-700 hover:bg-zinc-50 dark:hover:bg-zinc-800 text-zinc-900 dark:text-white"
                      onClick={() => {
                         alert(t('bookingComingSoon'));
                      }}
                    >
                      <Video className="w-4 h-4 mr-2" />
                      {t('scheduleVideoCall')}
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
