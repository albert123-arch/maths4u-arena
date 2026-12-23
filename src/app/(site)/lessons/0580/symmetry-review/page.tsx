import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {symmetryReviewDeck} from "@/lib/public-symmetry-review-deck";

export const metadata:Metadata={
  title:symmetryReviewDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Review 0580 symmetry and circle theorems. Test eight original square stamps, rotate solids and give reasons for angles and lengths.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={symmetryReviewDeck}/>;
}
