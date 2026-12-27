import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {amConnectedRatesDeck} from "@/lib/public-am-connected-rates-deck";

export const metadata:Metadata={
  title:amConnectedRatesDeck.name+" · Additional Mathematics 0606 | Maths4U Arena",
  description:"Link rates through a common variable, change a moving boundary, turn four solid models and track a sliding ladder.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={amConnectedRatesDeck}/>;
}
