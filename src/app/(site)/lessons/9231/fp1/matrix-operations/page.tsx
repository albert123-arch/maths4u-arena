import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp1MatrixOperationsDeck} from "@/lib/public-fp1-matrix-operations-deck";

export const metadata:Metadata={
  title:fp1MatrixOperationsDeck.name+" · 9231 Further Pure Mathematics 1 | Maths4U Arena",
  description:"Build compatible rectangular products, combine matrices by position and test the order and repetition of matrix powers.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp1MatrixOperationsDeck}/>;
}
