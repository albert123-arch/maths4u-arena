import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {s1CodedTotalsDeck} from "@/lib/public-s1-coded-totals-deck";

export const metadata:Metadata={
  title:s1CodedTotalsDeck.name+" · 9709 Probability & Statistics 1 | Maths4U Arena",
  description:"Restore a mean and standard deviation from coded observations, change the origin and test both directions of a calibration.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={s1CodedTotalsDeck}/>;
}
