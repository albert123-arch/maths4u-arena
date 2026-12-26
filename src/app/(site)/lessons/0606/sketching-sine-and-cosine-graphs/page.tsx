import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {amScaledWavesDeck} from "@/lib/public-am-scaled-waves-deck";

export const metadata:Metadata={
  title:amScaledWavesDeck.name+" · Additional Mathematics 0606 | Maths4U Arena",
  description:"Place the five landmarks of a scaled wave, test fractional input factors, restrict an interval and recover a sine or cosine equation.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={amScaledWavesDeck}/>;
}
