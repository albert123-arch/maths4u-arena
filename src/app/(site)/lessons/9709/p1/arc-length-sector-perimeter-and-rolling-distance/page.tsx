import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {p1ArcsDeck} from "@/lib/public-p1-arcs-deck";

export const metadata:Metadata={
  title:p1ArcsDeck.name+" · 9709 Pure Mathematics 1 | Maths4U Arena",
  description:"Unwrap a measured arc, compare angles, walk sector boundaries, switch between major and minor arcs and roll a wheel without slipping.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={p1ArcsDeck}/>;
}
