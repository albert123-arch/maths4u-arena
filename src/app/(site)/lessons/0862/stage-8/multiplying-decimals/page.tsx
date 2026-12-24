import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {scaledProductsDeck} from "@/lib/public-s8-multiplying-decimals-deck";

export const metadata:Metadata={
  title:scaledProductsDeck.name+" · Stage 8 Mathematics 0862 | Maths4U Arena",
  description:"Use a product grid, explore related pairs of factors, and check signed products against one-significant-figure estimates.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={scaledProductsDeck}/>;
}
