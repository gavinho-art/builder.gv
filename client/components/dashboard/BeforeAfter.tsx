import { useState } from "react";

export default function BeforeAfter({
  before,
  after,
}: {
  before: string;
  after: string;
}) {
  const [pos, setPos] = useState(50);
  return (
    <div className="relative w-full overflow-hidden rounded-md border">
      <img src={before} alt="Versão anterior" className="block w-full" />
      <img
        src={after}
        alt="Nova versão"
        className="absolute inset-0 h-full w-full"
        style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
      />
      <input
        type="range"
        min={0}
        max={100}
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        className="absolute left-0 right-0 bottom-2 mx-auto w-1/2"
      />
    </div>
  );
}
