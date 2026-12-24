import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {pointDistancesDeck} from "@/lib/public-s7-the-distance-between-two-points-deck";

export const metadata:Metadata={
  title:pointDistancesDeck.name+" · Stage 7 Mathematics 0862 | Maths4U Arena",
  description:"Calculate distances without a grid, recover missing endpoints and locate vertices on six congruent tiles.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={pointDistancesDeck}/>;
}
