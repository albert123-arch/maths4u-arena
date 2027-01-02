import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {p2TrigonometricIntegralsDeck as deck} from "@/lib/public-p2-trigonometric-integrals-deck";

export const metadata:Metadata={
  title:deck.name+" · 9709 Pure Mathematics 2 | Maths4U Arena",
  description:"Explore squared waves, products and tangent identities. Find the curve from its gradient and compare net change with geometric area.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={deck}/>;
}
