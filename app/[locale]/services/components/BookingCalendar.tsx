'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { toast } from 'sonner';
import { format } from 'date-fns';
import { fr, enUS } from 'date-fns/locale';
import { useTranslations, useLocale } from 'next-intl';

interface BookingCalendarProps {
  trigger?: React.ReactNode;
}

const TIME_SLOTS = [
  "09:00", "10:00", "11:00", "13:00", "14:00", "15:00", "16:00", "17:00"
];

export function BookingCalendar({ trigger }: BookingCalendarProps) {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const t = useTranslations('servicesPage.bookingCalendar');
  const locale = useLocale();
  const dateLocale = locale === 'fr' ? fr : enUS;

  const handleBooking = () => {
    if (!date || !selectedTime) {
      toast.error(t('error'));
      return;
    }
    
    // In a real app, you would send this to your API
    console.log({ date, time: selectedTime });
    
    toast.success(t('success', { 
      date: format(date, 'd MMMM yyyy', { locale: dateLocale }), 
      time: selectedTime 
    }));
    setOpen(false);
    setSelectedTime(null);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {trigger || <Button>{t('trigger')}</Button>}
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px] bg-white dark:bg-zinc-950 border-zinc-200 dark:border-zinc-800">
        <DialogHeader>
          <DialogTitle>{t('title')}</DialogTitle>
          <DialogDescription>
            {t('description')}
          </DialogDescription>
        </DialogHeader>
        <div className="flex flex-col items-center gap-4 py-4">
          <Calendar
            mode="single"
            selected={date}
            onSelect={setDate}
            className="rounded-md border dark:border-zinc-800"
            disabled={(date) => date < new Date() || date.getDay() === 0 || date.getDay() === 6}
            locale={dateLocale}
          />
          
          <div className="w-full">
            <h4 className="mb-2 text-sm font-medium">{t('availableTimes')}</h4>
            <div className="grid grid-cols-4 gap-2">
              {TIME_SLOTS.map((time) => (
                <Button
                  key={time}
                  variant={selectedTime === time ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedTime(time)}
                  className={selectedTime === time ? "bg-indigo-600 hover:bg-indigo-700" : ""}
                >
                  {time}
                </Button>
              ))}
            </div>
          </div>

          <Button onClick={handleBooking} className="w-full bg-indigo-600 hover:bg-indigo-700 mt-2">
            {t('confirm')}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
