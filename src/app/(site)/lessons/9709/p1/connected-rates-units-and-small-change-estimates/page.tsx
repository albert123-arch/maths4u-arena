import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {p1TimeRatesDeck} from "@/lib/public-p1-connected-rates-deck";

export const metadata:Metadata={
  title:p1TimeRatesDeck.name+" · 9709 Pure Mathematics 1 | Maths4U Arena",
  description:"Link signed rates using the chain rule, test a pivoting arm and estimate a short change from the tangent.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={p1TimeRatesDeck}/>;
}
