import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {m1CollisionDataDeck} from "@/lib/public-m1-collision-data-deck";

export const metadata:Metadata={
  title:m1CollisionDataDeck.name+" · 9709 Mechanics | Maths4U Arena",
  description:"Test approaching and separating motion, audit collision reports and recover two signed velocities from momentum and a second condition.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={m1CollisionDataDeck}/>;
}
