import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {amInfiniteSeriesDeck} from "@/lib/public-am-infinite-series-deck";

export const metadata:Metadata={
  title:amInfiniteSeriesDeck.name+" · Additional Mathematics 0606 | Maths4U Arena",
  description:"Explore partial sums, test the convergence condition, fill a disc with sectors and recover geometric progressions from a limit.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={amInfiniteSeriesDeck}/>;
}
