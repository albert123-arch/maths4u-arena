import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {p1SeriesModelsDeck} from "@/lib/public-p1-series-models-deck";

export const metadata:Metadata={
  title:p1SeriesModelsDeck.name+" · 9709 Pure Mathematics 1 | Maths4U Arena",
  description:"Compare competing progressions, place deposits on a timeline, count every leg of repeated motion and connect an AP to a GP.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={p1SeriesModelsDeck}/>;
}
