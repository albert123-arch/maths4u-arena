import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {s2AreaQuantilesDeck as deck} from "@/lib/public-s2-percentiles-by-area-deck";

export const metadata:Metadata={
  title:deck.name+" · 9709 Probability & Statistics 2 | Maths4U Arena",
  description:"Locate the median, quartiles and other percentiles by direct area. Move a cut, invert a tail and refine a numerical bracket.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={deck}/>;
}
