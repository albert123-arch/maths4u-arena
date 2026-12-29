import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {m1PiecewiseMotionDeck} from "@/lib/public-m1-piecewise-motion-deck";

export const metadata:Metadata={
  title:m1PiecewiseMotionDeck.name+" · 9709 Mechanics | Maths4U Arena",
  description:"Join successive stages of motion, compare two particles on one clock and test meeting times against a delayed start.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={m1PiecewiseMotionDeck}/>;
}
