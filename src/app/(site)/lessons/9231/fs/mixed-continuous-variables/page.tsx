import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fsMixedContinuousDeck} from "@/lib/public-fs-mixed-continuous-variables-deck";

export const metadata:Metadata={
  title:fsMixedContinuousDeck.name+" · 9231 Further Probability and Statistics | Maths4U Arena",
  description:"Solve linked problems about calibration, time allowances, prices and scores. Test each density, moment and transformed CDF against the original event.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fsMixedContinuousDeck}/>;
}
