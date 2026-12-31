import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp2HarmonicPowersDeck} from "@/lib/public-fp2-powers-of-sine-and-cosine-deck";

export const metadata:Metadata={
  title:fp2HarmonicPowersDeck.name+" · 9231 Further Pure Mathematics 2 | Maths4U Arena",
  description:"Pair opposite powers, rebuild a curve from harmonics and integrate the resulting sums.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp2HarmonicPowersDeck}/>;
}
