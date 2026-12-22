import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {conversionsDeck} from "@/lib/public-conversions-deck";

export const metadata:Metadata={
  title:conversionsDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Read scales, build and test conversion graphs, compare rates and find the limits of a model.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={conversionsDeck}/>;
}
