"use client";
import React, { useState, useEffect } from "react";

const CountDown = () => {
  const calculateTimeLeft = () => {
    const difference = +new Date("2026-12-31T23:59:59") - +new Date();

    let timeLeft = {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
    };

    if (difference > 0) {
      timeLeft = {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    }

    return timeLeft;
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex gap-4 text-[#1A5632] font-bold text-3xl md:text-5xl">
      <div className="text-center">
        <div>{timeLeft.days}</div>
        <span className="text-xs md:text-sm font-medium">Days</span>
      </div>

      <div>:</div>

      <div className="text-center">
        <div>{timeLeft.hours}</div>
        <span className="text-xs md:text-sm font-medium">Hours</span>
      </div>

      <div>:</div>

      <div className="text-center">
        <div>{timeLeft.minutes}</div>
        <span className="text-xs md:text-sm font-medium">Min</span>
      </div>

      <div>:</div>

      <div className="text-center">
        <div>{timeLeft.seconds}</div>
        <span className="text-xs md:text-sm font-medium">Sec</span>
      </div>
    </div>
  );
};

export default CountDown;