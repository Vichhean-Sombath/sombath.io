"use client";

import { ReactNode } from "react";
import CornerDecorations from "./CornerDecorations";

export default function FrameScreen({ children }: { children: ReactNode }) {
  return (
    <div className="frameScreen">
      <CornerDecorations />
      {children}
    </div>
  );
}
