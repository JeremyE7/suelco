import React from 'react';

interface BentoGridProps {
  chart: React.ReactNode;
  form: React.ReactNode;
  analysis: React.ReactNode;
}

export const BentoGrid: React.FC<BentoGridProps> = ({ chart, form, analysis }) => {
  return (
    <div className="grid grid-cols-3 w-full h-full p-20 grid-rows-2 gap-4">
      <div className="col-span-2 row-span-1 bg-zinc-900/50 p-4 rounded-3xl shadow-2xl shadow-zinc-950">
        {chart}
      </div>

      <div className="row-span-2 bg-zinc-900/50 p-4 rounded-3xl shadow-2xl shadow-zinc-950">
        {form}
      </div>

      <div className="col-span-2 row-span-1 bg-zinc-900/50 p-4 rounded-3xl shadow-2xl shadow-zinc-950">
        {analysis}
      </div>
    </div>
  );
};
