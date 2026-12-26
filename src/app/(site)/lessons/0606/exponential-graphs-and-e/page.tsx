import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {amExponentialDeck} from "@/lib/public-am-exponential-deck";

export const metadata:Metadata={
  title:amExponentialDeck.name+" · Additional Mathematics 0606 | Maths4U Arena",
  description:"Compare powers, estimate gradients near (0, 1) and explore how the graph of an exponential function changes under reflections, stretches and translations.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={amExponentialDeck}/>;
}
