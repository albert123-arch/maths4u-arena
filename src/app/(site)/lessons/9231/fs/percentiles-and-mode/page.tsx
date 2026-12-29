import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fsQuantilesDeck} from "@/lib/public-fs-percentiles-and-mode-deck";

export const metadata:Metadata={
  title:fsQuantilesDeck.name+" · 9231 Further Probability and Statistics | Maths4U Arena",
  description:"Choose a branch before finding quartiles and percentiles. Explore exponential tails, certify rounded cuts and compare mode, median and mean in changing distributions.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fsQuantilesDeck}/>;
}
