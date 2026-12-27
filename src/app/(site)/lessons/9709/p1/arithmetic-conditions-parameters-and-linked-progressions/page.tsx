import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {p1ApConditionsDeck} from "@/lib/public-p1-ap-conditions-deck";

export const metadata:Metadata={
  title:p1ApConditionsDeck.name+" · 9709 Pure Mathematics 1 | Maths4U Arena",
  description:"Test consecutive differences, retain valid constant sequences and solve trigonometric and linked progression conditions.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={p1ApConditionsDeck}/>;
}
