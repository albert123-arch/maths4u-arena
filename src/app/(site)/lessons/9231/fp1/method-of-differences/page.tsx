import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp1SeriesDifferencesDeck} from "@/lib/public-fp1-method-of-differences-deck";

export const metadata:Metadata={
  title:fp1SeriesDifferencesDeck.name+" · 9231 Further Pure Mathematics 1 | Maths4U Arena",
  description:"Use partial fractions and the method of differences to find finite sums, identify cancelled entries and track the surviving terms at both ends.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp1SeriesDifferencesDeck}/>;
}
