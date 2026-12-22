import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {averagesDeck} from "@/lib/public-averages-deck";

export const metadata:Metadata={
  title:averagesDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Choose and compare the mean, median and mode. Test an unusual reading, recover a missing value and combine groups in this interactive 0580 lesson.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={averagesDeck}/>;
}
