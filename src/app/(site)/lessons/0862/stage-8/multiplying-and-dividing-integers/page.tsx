import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {signedOperationsDeck} from "@/lib/public-s8-multiplying-and-dividing-integers-deck";

export const metadata:Metadata={
  title:signedOperationsDeck.name+" · Stage 8 Mathematics 0862 | Maths4U Arena",
  description:"Follow products through zero, solve multiplication pyramids and estimate signed quotients.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={signedOperationsDeck}/>;
}
