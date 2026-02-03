
import React, { useState, useEffect } from 'react';

interface CountdownProps {
  targetDate: string;
}

const Countdown: React.FC<CountdownProps> = ({ targetDate }) => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0, hours: 0, minutes: 0, seconds: 0
  });

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = new Date(targetDate).getTime() - now;

      if (distance < 0) {
        clearInterval(timer);
        return;
      }

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000)
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  const Item = ({ label, value }: { label: string, value: number }) => (
    <div className="flex flex-col items-center p-4 sm:p-6 bg-white/40 backdrop-blur-sm rounded-3xl border border-[#98C1D9]/20 shadow-xl min-w-[80px] sm:min-w-[110px] transform hover:scale-105 transition-transform">
      <span className="text-4xl sm:text-5xl font-serif text-[#3D5A80] font-bold drop-shadow-sm">{value}</span>
      <div className="w-8 h-px bg-[#3D5A80]/20 my-2" />
      <span className="text-[10px] uppercase tracking-[0.2em] text-[#4A6982] font-bold">{label}</span>
    </div>
  );

  return (
    <div className="flex gap-4 sm:gap-8 justify-center mt-12 mb-8 flex-wrap">
      <Item label="Hari" value={timeLeft.days} />
      <Item label="Jam" value={timeLeft.hours} />
      <Item label="Menit" value={timeLeft.minutes} />
      <Item label="Detik" value={timeLeft.seconds} />
    </div>
  );
};

export default Countdown;
