import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {amSegmentRatiosDeck} from "@/lib/public-am-segment-ratios-deck";

export const metadata:Metadata={
  title:amSegmentRatiosDeck.name+" · Additional Mathematics 0606 | Maths4U Arena",
  description:"Use position vectors to divide a route, reconstruct a missing endpoint, extend a segment and prove the midpoint theorem.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={amSegmentRatiosDeck}/>;
}
