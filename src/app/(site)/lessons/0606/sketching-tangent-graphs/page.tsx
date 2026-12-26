import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {amTangentGraphsDeck} from "@/lib/public-am-tangent-graphs-deck";

export const metadata:Metadata={
  title:amTangentGraphsDeck.name+" · Additional Mathematics 0606 | Maths4U Arena",
  description:"Locate and label vertical asymptotes, sketch individual branches of transformed tangent curves and count intersections on a specified interval.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={amTangentGraphsDeck}/>;
}
