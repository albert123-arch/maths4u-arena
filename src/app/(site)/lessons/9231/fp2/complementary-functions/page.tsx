import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp2ComplementaryFunctionsDeck} from "@/lib/public-fp2-complementary-functions-deck";

export const metadata:Metadata={
  title:fp2ComplementaryFunctionsDeck.name+" · 9231 Further Pure Mathematics 2 | Maths4U Arena",
  description:"Build the complementary function from the auxiliary equation and compare real, repeated and conjugate roots on interactive solution curves.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp2ComplementaryFunctionsDeck}/>;
}
