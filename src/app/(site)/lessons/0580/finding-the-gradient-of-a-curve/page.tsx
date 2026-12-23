import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {gradientDeck} from "@/lib/public-curve-gradient-deck";

export const metadata:Metadata={
  title:gradientDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Fit tangents, compare chord gradients and estimate rates of change on interactive graphs in an Extended 0580 lesson.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={gradientDeck}/>;
}
