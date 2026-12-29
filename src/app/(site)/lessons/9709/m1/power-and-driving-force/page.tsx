import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {m1DrivingPowerDeck} from "@/lib/public-m1-power-and-driving-force-deck";

export const metadata:Metadata={
  title:m1DrivingPowerDeck.name+" · 9709 Mechanics | Maths4U Arena",
  description:"Compare average and instantaneous power, read a force–speed curve and investigate acceleration and braking on a slope.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={m1DrivingPowerDeck}/>;
}
