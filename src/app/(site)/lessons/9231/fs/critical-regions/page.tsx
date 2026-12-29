import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fsCriticalRegionsDeck} from "@/lib/public-fs-critical-regions-deck";

export const metadata:Metadata={
  title:fsCriticalRegionsDeck.name+" · 9231 Further Probability and Statistics | Maths4U Arena",
  description:"Choose a test direction before inspecting results, compare critical regions with p-values and state what the evidence permits for a population mean.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fsCriticalRegionsDeck}/>;
}
