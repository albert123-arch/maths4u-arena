import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {s1HistogramsDeck} from "@/lib/public-s1-histograms-deck";

export const metadata:Metadata={
  title:s1HistogramsDeck.name+" · 9709 Probability & Statistics 1 | Maths4U Arena",
  description:"Convert recorded limits to boundaries, calibrate histogram areas and explore what grouped data can tell you about a sample.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={s1HistogramsDeck}/>;
}
