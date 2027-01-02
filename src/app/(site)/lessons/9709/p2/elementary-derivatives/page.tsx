import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {p2ElementaryDerivativesDeck as deck} from "@/lib/public-p2-elementary-derivatives-deck";

export const metadata:Metadata={
  title:deck.name+" · 9709 Pure Mathematics 2 | Maths4U Arena",
  description:"Compare a tangent with a chord, explore inner rates and check derivatives of exponential, logarithmic and trigonometric functions in radians.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={deck}/>;
}
