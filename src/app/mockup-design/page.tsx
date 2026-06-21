import type { Metadata } from "next";
import MockupDesignContent from "./MockupDesignContent";

export const metadata: Metadata = {
  title: "Mockup Design | Sombath",
  description: "A curated gallery of completed on-spot mockup designs and gaming jersey designs by Sombath.",
};

export default function MockupDesignPage() {
  return <MockupDesignContent />;
}
