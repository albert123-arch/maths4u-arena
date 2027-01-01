import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fmElasticTurnsDeck} from "@/lib/public-fm-motion-maximum-speed-and-turning-points-deck";

export const metadata:Metadata={
  title:fmElasticTurnsDeck.name+" · 9231 Further Mechanics | Maths4U Arena",
  description:"Track the first turn and peak speed of loads on smooth tracks with time playback and speed-squared graphs.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fmElasticTurnsDeck}/>;
}
