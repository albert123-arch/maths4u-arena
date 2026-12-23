import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {likeTermsDeck} from "@/lib/public-s7-like-terms-deck";

export const metadata:Metadata={
  title:likeTermsDeck.name+" · Stage 7 Mathematics 0862 | Maths4U Arena",
  description:"Collect signed terms, compare reordered products, repair an algebra pyramid and combine fractional coefficients with visual strips.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={likeTermsDeck}/>;
}
