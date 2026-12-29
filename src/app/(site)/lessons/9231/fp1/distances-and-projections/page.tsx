import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp1ProjectionFeetDeck} from "@/lib/public-fp1-distances-and-projections-deck";

export const metadata:Metadata={
  title:fp1ProjectionFeetDeck.name+" · 9231 Further Pure Mathematics 1 | Maths4U Arena",
  description:"Find perpendicular feet and distances in space, test a normal projection and use the midpoint to reflect a point in a plane.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp1ProjectionFeetDeck}/>;
}
