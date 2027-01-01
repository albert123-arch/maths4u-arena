import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fmTrackContactDeck} from "@/lib/public-fm-loss-of-contact-and-joined-circular-tracks-deck";

export const metadata:Metadata={
  title:fmTrackContactDeck.name+" · 9231 Further Mechanics | Maths4U Arena",
  description:"Find release from a convex surface, test whether an edge comes first and intersect the speed conditions on two smoothly joined arcs.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fmTrackContactDeck}/>;
}
