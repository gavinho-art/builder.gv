import { Star } from "lucide-react";

export default function Rating({ value }: { value: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {new Array(5).fill(0).map((_, i) => (
        <Star
          key={i}
          className={
            i < value
              ? "text-amber-500 fill-amber-500"
              : "text-muted-foreground"
          }
          size={14}
        />
      ))}
    </div>
  );
}
