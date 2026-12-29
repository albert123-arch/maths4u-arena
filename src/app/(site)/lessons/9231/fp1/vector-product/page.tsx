import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp1VectorProductDeck} from "@/lib/public-fp1-vector-product-deck";

export const metadata:Metadata={
  title:fp1VectorProductDeck.name+" · 9231 Further Pure Mathematics 1 | Maths4U Arena",
  description:"Turn a vector product in space, check its components and use a normal to measure triangle and parallelogram areas.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp1VectorProductDeck}/>;
}
