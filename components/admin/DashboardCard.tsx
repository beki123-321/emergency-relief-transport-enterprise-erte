"use client";

import { ReactNode } from "react";

interface Props {
  title: string;
  value: number;
  icon: ReactNode;
  color: string;
}

export default function DashboardCard({
  title,
  value,
  icon,
  color,
}: Props) {
  return (
    <div
      className="
      bg-white
      rounded-3xl
      shadow-lg
      p-6
      hover:-translate-y-2
      transition
      duration-300
      border
      border-slate-100
      "
    >
      <div className="flex justify-between items-center">
        <div>
          <p className="text-gray-500 text-sm">
            {title}
          </p>

          <h2 className="text-4xl font-bold mt-2">
            {value}
          </h2>
        </div>

        <div
          className={`w-16 h-16 rounded-2xl flex items-center justify-center text-white text-3xl ${color}`}
        >
          {icon}
        </div>
      </div>
    </div>
  );
}