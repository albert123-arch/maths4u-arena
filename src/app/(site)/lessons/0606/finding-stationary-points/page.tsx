import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {amStationaryPointsDeck} from "@/lib/public-am-stationary-points-deck";

export const metadata:Metadata={
  title:amStationaryPointsDeck.name+" · Additional Mathematics 0606 | Maths4U Arena",
  description:"Find every zero of the gradient, check the original domain and use two linked graphs to recover complete stationary points.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={amStationaryPointsDeck}/>;
}
