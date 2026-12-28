import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {p3PartsDeck} from "@/lib/public-p3-integration-by-parts-deck";

export const metadata:Metadata={
  title:p3PartsDeck.name+" · 9709 Pure Mathematics 3 | Maths4U Arena",
  description:"Explore integration by parts with signed bars, compare alternative methods and check 30 original problems with worked solutions.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={p3PartsDeck}/>;
}
