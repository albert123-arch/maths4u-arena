import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp1InverseMatricesDeck} from "@/lib/public-fp1-inverse-matrices-deck";

export const metadata:Metadata={
  title:fp1InverseMatricesDeck.name+" · 9231 Further Pure Mathematics 1 | Maths4U Arena",
  description:"Obtain and verify inverses of order two and three. Track a cofactor, reduce both halves of an augmented array and detect a sign error.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp1InverseMatricesDeck}/>;
}
