import { moments } from "@/data/moments";
import type { Moment } from "@/data/moments";
import MomentCard from "@/components/MomentCard";

export default function MomentGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {moments.map((moment: Moment) => (
        <MomentCard key={moment.id} moment={moment} />
      ))}
    </div>
  );
}

