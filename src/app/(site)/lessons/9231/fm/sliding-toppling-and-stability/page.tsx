import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fmStabilityDeck} from "@/lib/public-fm-sliding-toppling-and-stability-deck";

export const metadata:Metadata={
  title:fmStabilityDeck.name+" · 9231 Further Mechanics | Maths4U Arena",
  description:"Move the contact force across a base, tilt a block, test angled loads and compare the thresholds for sliding and toppling.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fmStabilityDeck}/>;
}
