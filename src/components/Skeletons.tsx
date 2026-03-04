"use client";

import { motion } from "framer-motion";

const shimmer = {
  initial: { x: "-100%" },
  animate: { x: "100%" },
  transition: { repeat: Infinity, duration: 1.5, ease: "linear" as const },
};

function Shimmer() {
  return (
    <motion.div
      {...shimmer}
      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent"
    />
  );
}

export function SkeletonCard() {
  return (
    <div className="bg-[#FFF5E6] rounded-2xl overflow-hidden">
      <div className="relative aspect-square bg-[#FFEDCC] overflow-hidden">
        <Shimmer />
      </div>
      <div className="p-4 space-y-3">
        <div className="relative h-4 w-3/4 bg-[#FFEDCC] rounded-full overflow-hidden">
          <Shimmer />
        </div>
        <div className="relative h-6 w-1/3 bg-[#FFEDCC] rounded-full overflow-hidden">
          <Shimmer />
        </div>
        <div className="relative h-10 w-full bg-[#FFEDCC] rounded-full overflow-hidden">
          <Shimmer />
        </div>
      </div>
    </div>
  );
}

export function SkeletonGrid({ count = 8 }: { count?: number }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-5">
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  );
}

export function SkeletonProductPage() {
  return (
    <div className="min-h-screen bg-candy-bg">
      <div className="container-custom pt-24 pb-12">
        <div className="flex flex-col md:flex-row gap-8 md:gap-14 max-w-5xl mx-auto">
          {/* Image */}
          <div className="md:w-[45%]">
            <div className="relative aspect-square bg-[#FFEDCC] rounded-2xl overflow-hidden">
              <Shimmer />
            </div>
          </div>
          {/* Info */}
          <div className="flex-1 space-y-4 pt-4">
            <div className="relative h-6 w-1/3 bg-[#FFEDCC] rounded-full overflow-hidden">
              <Shimmer />
            </div>
            <div className="relative h-8 w-3/4 bg-[#FFEDCC] rounded-full overflow-hidden">
              <Shimmer />
            </div>
            <div className="relative h-12 w-1/3 bg-[#FFEDCC] rounded-full overflow-hidden">
              <Shimmer />
            </div>
            <div className="space-y-2 pt-4">
              <div className="relative h-4 w-full bg-[#FFEDCC] rounded-full overflow-hidden"><Shimmer /></div>
              <div className="relative h-4 w-5/6 bg-[#FFEDCC] rounded-full overflow-hidden"><Shimmer /></div>
            </div>
            <div className="pt-6 space-y-3">
              <div className="relative h-12 w-full bg-[#FFEDCC] rounded-full overflow-hidden"><Shimmer /></div>
              <div className="relative h-12 w-full bg-[#FFEDCC] rounded-full overflow-hidden"><Shimmer /></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
