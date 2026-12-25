import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {prismSurfaces8Deck} from "@/lib/public-s8-calculating-the-surface-area-of-triangular-prisms-and-pyramids-deck";

export const metadata:Metadata={
  title:prismSurfaces8Deck.name+" · Stage 8 Mathematics 0862 | Maths4U Arena",
  description:"Turn a prism or pyramid, identify matching faces in a net and calculate surface areas and missing dimensions.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={prismSurfaces8Deck}/>;
}
