import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {p1CompositesDeck} from "@/lib/public-p1-composites-deck";

export const metadata:Metadata={
  title:p1CompositesDeck.name+" · 9709 Pure Mathematics 1 | Maths4U Arena",
  description:"Trace exposed edges, combine annular sectors and circular segments and model a taut loop around a group of posts.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={p1CompositesDeck}/>;
}
