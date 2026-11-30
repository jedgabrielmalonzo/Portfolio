import type { Metadata } from "next";
import { MotionConfig } from "framer-motion";
import { PrintableResume } from "@/components/cv/PrintableResume";
import { Footer } from "@/components/layout/Footer";
import { FloatingNav } from "@/components/layout/FloatingNav";

export const metadata: Metadata = {
  title: "CV — Jed Gabriel Malonzo",
  description:
    "Printable curriculum vitae of Jed Gabriel Malonzo — BS Information Technology, Software, Mobile & IoT Developer.",
};

export default function CvPage() {
  return (
    <MotionConfig reducedMotion="user">
      <FloatingNav activeRoute="/cv" />
      <main>
        <PrintableResume />
      </main>
      <Footer />
    </MotionConfig>
  );
}
