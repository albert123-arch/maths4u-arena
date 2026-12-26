import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {amRestrictedOrdersDeck} from "@/lib/public-am-restricted-orders-deck";

export const metadata:Metadata={
  title:amRestrictedOrdersDeck.name+" · Additional Mathematics 0606 | Maths4U Arena",
  description:"Count assignments with fixed, forbidden and required roles. Explore distinct digits, zero, parity and strict inequalities.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={amRestrictedOrdersDeck}/>;
}
