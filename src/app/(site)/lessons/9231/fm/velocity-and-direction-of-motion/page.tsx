import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fmTangentFlightDeck} from "@/lib/public-fm-velocity-and-direction-of-motion-deck";

export const metadata:Metadata={
  title:fmTangentFlightDeck.name+" · 9231 Further Mechanics | Maths4U Arena",
  description:"Read the signed tangent direction, locate parallel and perpendicular velocities and reconstruct a flight from a point and a slope.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fmTangentFlightDeck}/>;
}
