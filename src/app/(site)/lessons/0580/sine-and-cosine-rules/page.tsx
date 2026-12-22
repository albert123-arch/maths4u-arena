import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {triangleRulesDeck} from "@/lib/public-triangle-rules-deck";

export const metadata:Metadata={
  title:triangleRulesDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Explore a swinging side, solve ambiguous triangles and plan a return voyage with the sine and cosine rules.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={triangleRulesDeck}/>;
}
