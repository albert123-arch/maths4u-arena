import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {amLogGraphsDeck} from "@/lib/public-am-log-graphs-deck";

export const metadata:Metadata={
  title:amLogGraphsDeck.name+" · Additional Mathematics 0606 | Maths4U Arena",
  description:"Move a logarithmic curve, test its domain, trace a point and use intercepts, an asymptote and direction to identify its equation.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={amLogGraphsDeck}/>;
}
