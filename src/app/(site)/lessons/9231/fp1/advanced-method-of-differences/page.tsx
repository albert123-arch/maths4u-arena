import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp1SeriesAdvancedDifferencesDeck} from "@/lib/public-fp1-advanced-method-of-differences-deck";

export const metadata:Metadata={
  title:fp1SeriesAdvancedDifferencesDeck.name+" · 9231 Further Pure Mathematics 1 | Maths4U Arena",
  description:"Expose hidden differences in products, collect partial fractions by denominator and use conjugates to telescope a radical sum.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp1SeriesAdvancedDifferencesDeck}/>;
}
