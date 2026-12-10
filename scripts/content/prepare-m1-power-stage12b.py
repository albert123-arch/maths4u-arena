"""Author the Power supplement in the existing 9709 Mechanics lesson."""
from fractions import Fraction
import json

from m1_stage12b_source import CONTENT, markup, normal_stem, paragraphs

PREFIX = "arena9709m1-ch09-"
TOPIC = "orig_9709_m1_energy_power"
VERIFY = "Original Maths4U Power supplement. Exact arithmetic and independent model checks."


def scalar(key, label, unit, value):
    exact = str(Fraction(value))
    return {"key": key, "type": "number", "label": f"{label} ({unit})", "expected": exact,
            "mechanics": {"kind": "scalar", "unit": unit, "precision": "3sf", "expected": exact}}


def mark(code, description, dependency=None):
    return {"code": code, "marks": 1, "description_html": paragraphs(description),
            **({"guidance_html": paragraphs(dependency)} if dependency else {})}


def accuracy(description):
    return mark("A1", description, "Requires the method in this part.")


def item(uid, title, prompt, answer, hint, solution, fields, parts, difficulty):
    return {"id": uid, "family_uid": uid, "lesson": "power", "title": title, "collection": "short" if fields else "exam",
            "prompt_html": prompt, "answer_html": answer, "hint_html": hint, "solution_html": solution, "fields": fields,
            "marks": sum(m["marks"] for p in parts for m in p["marking_criteria"]), "parts": parts,
            "difficulty": difficulty, "verification": VERIFY}


def quick(index, title, prompt, answer, hint, solution, *fields):
    return item(PREFIX + f"short-{index:03}", title, paragraphs(prompt), paragraphs(answer), paragraphs(hint),
                paragraphs(solution), list(fields), [{"label": chr(97 + i), "marking_criteria": [mark("B1", f"Give the correct {f['label']}.")]}
                                                    for i, f in enumerate(fields)], 2)


def choice(index, title, prompt, options, correct, hint, explanation):
    letters = {chr(65 + i): markup(option) for i, option in enumerate(options)}
    return item(PREFIX + f"mcq-{index:03}", title, paragraphs(prompt), paragraphs(options[ord(correct) - 65]), paragraphs(hint),
                paragraphs(explanation), [{"key": "answer", "type": "choice", "label": "Answer", "expected": correct, "options": letters}],
                [{"label": "a", "marking_criteria": [mark("B1", "Select the correct option.")]}], 1)


def written(index, title, prompt, parts):
    def list_of(key):
        return '<ol class="parts" type="a">' + "".join("<li>" + paragraphs(p[key]) + "</li>" for p in parts) + "</ol>"
    criteria = [{"label": chr(97 + i), "marking_criteria": p["marks"]} for i, p in enumerate(parts)]
    return item(PREFIX + f"written-{index:03}", title, paragraphs(prompt) + list_of("question"), list_of("answer"),
                list_of("hint"), list_of("solution"), [], criteria, 3)


def part(question, answer, hint, solution, *marks):
    return {"question": question, "answer": answer, "hint": hint, "solution": solution, "marks": marks}


def bank():
    return [
        choice(1, "Average across unequal intervals", "A motor delivers constant power in each of two intervals of different lengths. Which procedure gives the average power for the whole run?",
               ["Add the two power readings.", "Divide the total work by the total time.", "Take the simple mean of the two power readings.", "Use the greater power reading."],
               "B", "Work is the product of power and duration in each interval.", "Each interval contributes work in proportion to its duration. The whole-run average is the total work divided by the total duration."),
        choice(2, "Force at a given speed", "A small vehicle maintains the same positive engine power while its speed doubles. What happens to the driving force along the motion?",
               ["It halves.", "It doubles.", "It stays constant.", "It becomes zero."], "A",
               "Rearrange $P=Fv$ for the driving force.", "For a fixed power with $v>0$, the driving force is inversely proportional to speed."),
        choice(3, "Driving force at steady speed", "A cart moves steadily on a level track against a constant resistance of $180$ N. What is the driving force?",
               ["$0$ N", "$90$ N", "$180$ N", "$360$ N"], "C",
               "Apply Newton’s second law along the track.", "The resultant force is zero at steady speed. The engine’s driving force balances the resistance, so it is $180$ N."),
        choice(4, "Instantaneous power at rest", "A model specifies a positive engine power in forward motion. The vehicle is currently at rest. What can be obtained from $F=P/v$ at that instant?",
               ["A zero force.", "A finite force equal to the engine power.", "A finite force equal to the resistance.", "A finite driving force requires a separate starting model."],
               "D", "Check the denominator in $P/v$.", "The expression $P/v$ is undefined at zero speed. A finite initial acceleration needs a specified driving force or starting model."),
        choice(5, "Signed GPE rate", "A vehicle travels steadily downhill while its engine does positive work. Which statement describes the rate of change of gravitational potential energy?",
               ["It is negative.", "It equals the positive engine power.", "It is zero because the speed is constant.", "It is always positive when the engine is on."],
               "A", "The height decreases as the vehicle moves.", "Height decreases, so the signed GPE rate is negative. Steady speed means that the rate of change of kinetic energy is zero."),
        choice(6, "Engine force in Newton’s law", "At a particular instant a vehicle on a level road has driving force $600$ N and opposing resistance $750$ N. What is the signed resultant, taking the direction of travel as positive?",
               ["$+150$ N", "$+600$ N", "$-150$ N", "$-750$ N"], "C", "Subtract the resistance from the driving force.",
               "The resultant is $600-750=-150$ N. The force in the engine power equation is still $600$ N."),
        choice(7, "Area on a power–time graph", "What does the area beneath a power–time graph represent when power is measured in watts and time in seconds?",
               ["Average power in watts", "Work done in joules", "Driving force in newtons", "Speed in metres per second"],
               "B", "Combine the two units.", "A watt is a joule per second. Multiplying by seconds gives joules, so the area represents work."),
        choice(8, "Need for braking", "On a descent the component of weight along the road exceeds the given resistance. The engine can only drive forwards. Which change could allow steady travel?",
               ["Increase engine power.", "Retain positive engine power and simply divide it by the resistance.", "Turn off the engine and add sufficient braking.", "Increase the speed while both forces remain unchanged."],
               "C", "At steady speed the downhill and uphill forces balance.", "Even with the engine off, there is a net downhill force. An additional opposing brake force can balance the downhill weight component."),
        quick(1, "Average power including a pause", "A test rig delivers $4$ kW for $25$ s, then delivers zero power for $10$ s. Find its average power in kW across the whole $35$ s.",
              r"$\frac{20}{7}$ kW", "Include the zero-power interval in the elapsed time.",
              r"The total work is $4(25)+0(10)=100$ kJ. The average power is $100/35=\frac{20}{7}$ kW.", scalar("power", "Average power", "kW", Fraction(20, 7))),
        quick(2, "Work from kilowatts and minutes", r"A winch delivers $19$ kW for $\tfrac34$ min. Find its work in kJ.",
              "$855$ kJ", "Convert the duration to seconds.", r"$\tfrac34$ min is $45$ s, so $W=19(45)=855$ kJ.",
              scalar("work", "Work", "kJ", 855)),
        quick(3, "Average hoist power", r"A hoist raises a crate of mass $180$ kg through $8$ m in $12$ s. The crate starts and ends at rest. The hoist does $6000$ J of work against resistance. Take $g=10$ $\mathrm{m\,s^{-2}}$. Find the average power of the hoist in W.",
              "$1700$ W", "The total work supplied covers the GPE gain and dissipation.",
              "The hoist supplies $180(10)(8)+6000=20400$ J, since the kinetic energy change is zero. The average power is $20400/12=1700$ W.",
              scalar("power", "Average hoist power", "W", 1700)),
        quick(4, "Speed when traction changes", "At one instant a bicycle motor does work at $480$ W and drives with a force of $80$ N. The motor later delivers the same power with a force of $48$ N. Find the later speed.",
              "$10$ m/s", "Use the later force with the stated unchanged power.", r"$480=48v$, so $v=10$ $\mathrm{m\,s^{-1}}$.",
              scalar("speed", "Later speed", "m/s", 10)),
        quick(5, "Driving and resultant forces", r"A $500$ kg cart on a level track is travelling at $18$ $\mathrm{m\,s^{-1}}$ when its motor delivers $9$ kW. The resistance is $640$ N. Find the driving force and signed acceleration, with forward taken as positive.",
              r"$500$ N and $-\frac7{25}$ $\mathrm{m\,s^{-2}}$", "Find the driving force from the motor power before subtracting resistance.",
              r"The motor force is $9000/18=500$ N. Newton’s second law gives $a=(500-640)/500=-\frac7{25}$ $\mathrm{m\,s^{-2}}$.",
              scalar("drive", "Driving force", "N", 500), scalar("acceleration", "Signed acceleration", "m/s²", Fraction(-7, 25))),
        quick(6, "Resistance inferred on a climb", r"A $720$ kg maintenance cart moves uphill on a track with sine of inclination $\tfrac1{18}$. When its speed is $13$ $\mathrm{m\,s^{-1}}$ its motor supplies $15.6$ kW and its acceleration uphill is $0.5$ $\mathrm{m\,s^{-2}}$. Take $g=10$ $\mathrm{m\,s^{-2}}$. Find the opposing resistance.",
              "$440$ N", "Use the slope component of weight in the along-track force equation.",
              "The drive is $15600/13=1200$ N and the downhill weight component is $720(10)/18=400$ N. Thus $1200-400-R=720(0.5)$, giving $R=440$ N.",
              scalar("resistance", "Opposing resistance", "N", 440)),
        quick(7, "Dissipation in a steady coast", r"A $900$ kg trolley coasts steadily downhill at $8$ $\mathrm{m\,s^{-1}}$ with its motor off. The sine of inclination is $\tfrac1{30}$. Take $g=10$ $\mathrm{m\,s^{-2}}$. Find the resistance and its rate of energy dissipation in W.",
              "$300$ N and $2400$ W", "Steady coasting means resistance balances the component of weight.",
              "The resistance is $900(10)/30=300$ N. The positive rate of dissipation is $300(8)=2400$ W.",
              scalar("resistance", "Resistance", "N", 300), scalar("loss", "Rate of dissipation", "W", 2400)),
        quick(8, "Assisted downhill acceleration", r"A $1000$ kg vehicle travels downhill at $8$ $\mathrm{m\,s^{-1}}$. The sine of inclination is $\tfrac1{25}$ and resistance is $400$ N. The motor supplies $3.2$ kW forwards. Take $g=10$ $\mathrm{m\,s^{-2}}$. Find the acceleration down the slope.",
              r"$\frac25$ $\mathrm{m\,s^{-2}}$", "Weight assists motion. The motor supplies an additional driving force.",
              r"Gravity contributes $1000(10)/25=400$ N downhill, balancing resistance. The motor adds $3200/8=400$ N, so $a=400/1000=\frac25$ $\mathrm{m\,s^{-2}}$.",
              scalar("acceleration", "Acceleration downhill", "m/s²", Fraction(2, 5))),
        quick(9, "Lifting at a stated mass rate", r"A pump lifts $750$ kg of water each minute through a vertical height of $24$ m. Find the mean rate of GPE gain in kW, using $g=10$ $\mathrm{m\,s^{-2}}$.",
              "$3$ kW", "Find the GPE transferred to one minute’s water.",
              "The GPE gain each minute is $750(10)(24)=180000$ J. The rate is $180000/60=3000$ W, or $3$ kW.",
              scalar("power", "Rate of GPE gain", "kW", 3)),
        quick(10, "Rate of gain of kinetic energy", r"A $600$ kg vehicle climbs a road whose sine of inclination is $\tfrac1{12}$. At a speed of $10$ $\mathrm{m\,s^{-1}}$, its engine delivers $19.2$ kW and resistance is $300$ N. Take $g=10$ $\mathrm{m\,s^{-2}}$. Find the rate of gain of KE in kW.",
              "$11.2$ kW", "Subtract dissipation and the rate of gain of GPE from the power supplied.",
              "The GPE rate is $600(10)(10)/12=5000$ W and the rate of dissipation is $300(10)=3000$ W. The rate of gain of KE is $19.2-5-3=11.2$ kW.",
              scalar("kinetic", "Rate of KE gain", "kW", Fraction(56, 5))),
        quick(11, "Separate braking power", r"A $1000$ kg vehicle descends steadily at $15$ $\mathrm{m\,s^{-1}}$ with its motor off. The sine of inclination is $\tfrac1{20}$ and there is already $180$ N of passive resistance. A brake provides the rest of the opposing force. Take $g=10$ $\mathrm{m\,s^{-2}}$. Find the power dissipated by the brake in W.",
              "$4800$ W", "First determine the extra force supplied by the brake.",
              "The downhill weight component is $500$ N. The brake supplies $500-180=320$ N opposing motion, so it dissipates $320(15)=4800$ W.",
              scalar("brakes", "Power dissipated by the brake", "W", 4800)),
        quick(12, "Steady speed from measured energy loss", r"On an uphill track, a $750$ kg shuttle dissipates $300$ kJ against constant resistance for every $600$ m travelled. The sine of inclination is $\tfrac1{25}$. Take $g=10$ $\mathrm{m\,s^{-2}}$. Find its steady speed with $13.6$ kW of forward engine power.",
              "$17$ m/s", "Find the resistance from work per metre, then balance the along-track forces.",
              r"The resistance is $300000/600=500$ N, and the weight component is $750(10)/25=300$ N. The steady drive is $800$ N, so $v=13600/800=17$ $\mathrm{m\,s^{-1}}$.",
              scalar("speed", "Steady speed", "m/s", 17)),
        written(1, "Three stages of a winch cycle", "A winch delivers $12$ kW for $15$ s, then $6$ kW for $45$ s. It then idles at zero power for $15$ s.",
                [part("Find the total work delivered in kJ.", "$450$ kJ", "Calculate the work in each interval.",
                      "$W=12(15)+6(45)+0(15)=450$ kJ.", mark("M1", "Add the products of power and duration for the three intervals."), accuracy("$450$ kJ.")),
                 part("Find its average power for the whole cycle in kW.", "$6$ kW", "Divide by the entire cycle time.",
                      "The cycle takes $75$ s. The mean is $450/75=6$ kW.", mark("M1", "Divide the cycle work by $75$ s."), accuracy("$6$ kW.")),
                 part("Explain how removing the idle interval changes the average power while the working phases stay the same.", "The average increases to $7.5$ kW.",
                      "Only one of the two quantities in the average changes.", "The work is still $450$ kJ. The time is now $60$ s, so the average increases to $7.5$ kW.",
                      mark("B1", "The total work is unchanged and the total time decreases."), mark("B1", "The new average is $7.5$ kW."))]),
        written(2, "Loaded lift from rest to rest", r"A $240$ kg platform rises $15$ m in $18$ s from rest to rest. A constant $120$ N guide resistance opposes the upward motion. Take $g=10$ $\mathrm{m\,s^{-2}}$.",
                [part("Find the total work supplied by the lifting motor.", "$37800$ J", "Add work against the guide to the change in mechanical energy.",
                      "The KE change is zero. The gain of GPE is $240(10)(15)=36000$ J and the guide dissipates $120(15)=1800$ J. The total is $37800$ J.",
                      mark("M1", "Use the rest-to-rest energy balance."), mark("M1", "Include both $mgh$ and the guide work."), accuracy("$37800$ J.")),
                 part("Find the average motor power in W.", "$2100$ W", "Use the total work, including guide resistance.",
                      "The average is $37800/18=2100$ W.", mark("M1", "Divide the total supplied work by $18$ s."), accuracy("$2100$ W."))]),
        written(3, "Estimate a motor rating from two readings", r"A $750$ kg tow tractor moves on a level apron. The motor power and the opposing resistance are constant. At $12$ $\mathrm{m\,s^{-1}}$ its acceleration is $0.8$ $\mathrm{m\,s^{-2}}$. At $20$ $\mathrm{m\,s^{-1}}$ its acceleration is $0.2$ $\mathrm{m\,s^{-2}}$.",
                [part("Find the motor power and the resistance.", "$13500$ W and $525$ N", "Write two force equations and eliminate the constant resistance.",
                      "The equations are $P/12-R=600$ and $P/20-R=150$. Subtracting gives $P(1/12-1/20)=450$, so $P=13500$ W. Substitution gives $R=525$ N.",
                      mark("M1", "Form both equations using the driving force $P/v$."), mark("M1", "Eliminate $R$ and back-substitute."),
                      accuracy("$13500$ W."), accuracy("$525$ N.")),
                 part("Find the steady speed in this model.", r"$\frac{180}{7}$ m/s", "At steady speed the driving force equals the resistance.",
                      r"$v=P/R=13500/525=\frac{180}{7}$ $\mathrm{m\,s^{-1}}$.", mark("M1", "Set the driving force equal to $R$."), accuracy(r"$\frac{180}{7}$ m/s."))]),
        written(4, "From accelerating to steady downhill travel", r"An $800$ kg delivery vehicle descends a road whose sine of inclination is $\tfrac1{20}$. It experiences resistance of $650$ N and the engine drives forwards at $9$ kW. Take $g=10$ $\mathrm{m\,s^{-2}}$ and downhill as positive.",
                [part("Find the signed acceleration when the speed is $18$ m/s.", r"$\frac5{16}$ $\mathrm{m\,s^{-2}}$",
                      "The downhill weight component assists the driving force.", r"The driving force is $9000/18=500$ N. The net downhill force is $500+400-650=250$ N. Thus $a=250/800=\frac5{16}$ $\mathrm{m\,s^{-2}}$.",
                      mark("M1", "Use $P/v$ for the engine force."), mark("M1", "Include the positive weight component and negative resistance."), accuracy(r"$\frac5{16}$ $\mathrm{m\,s^{-2}}$.")),
                 part("Find the steady speed for this model.", "$36$ m/s", "The engine only supplies the part of the resistance remaining after gravity.",
                      r"The required steady driving force is $650-400=250$ N. Therefore $v=9000/250=36$ $\mathrm{m\,s^{-1}}$.",
                      mark("M1", "Use $F=650-400$ from the steady-speed balance."), accuracy("$36$ m/s."))]),
        written(5, "A descent that needs braking", r"A $600$ kg cart descends a track whose sine of inclination is $\tfrac1{12}$. The constant passive resistance is $300$ N. Take $g=10$ $\mathrm{m\,s^{-2}}$.",
                [part("Explain why a forward-driving motor cannot produce steady downhill motion under these conditions.", "The downhill weight component is $500$ N, which already exceeds the passive resistance.",
                      "Compare weight along the track with resistance before adding the motor force.",
                      "Weight contributes $600(10)/12=500$ N downhill. Even with zero motor drive the resultant is $500-300=200$ N downhill. A forward-driving motor can only add to this.",
                      mark("M1", "Find the along-slope component of weight."), accuracy("$500$ N."), mark("B1", "The unpowered resultant is already downhill, so forward drive cannot make it zero.")),
                 part("The motor is switched off. Find the rate at which a brake must dissipate energy for steady travel at $12$ m/s.", "$2400$ W",
                      "Determine the additional opposing force, then multiply by speed.",
                      "The brake must provide $500-300=200$ N. Its rate of dissipation is $200(12)=2400$ W.",
                      mark("M1", "Use the residual opposition required at steady speed."), accuracy("$2400$ W."))]),
        written(6, "Power into energy stores during a climb", r"A $1400$ kg vehicle moves uphill on a slope whose sine is $\tfrac1{20}$, against resistance of $450$ N. At one instant its speed is $8$ m/s and its uphill acceleration is $0.75$ $\mathrm{m\,s^{-2}}$. Use $g=10$ $\mathrm{m\,s^{-2}}$.",
                [part("Find the rates of increase of KE and GPE at this instant.", "$8400$ W and $5600$ W",
                      "Use the resultant times speed for the KE rate and the vertical speed for the GPE rate.",
                      "The KE rate is $mav=1400(0.75)(8)=8400$ W. The vertical speed is $8/20$ m/s, so the GPE rate is $1400(10)(8/20)=5600$ W.",
                      mark("M1", "Use $mav$ for the KE rate."), accuracy("$8400$ W."),
                      mark("M1", r"Use $mgv\sin\alpha$ for the GPE rate."), accuracy("$5600$ W.")),
                 part("Find the engine power at that instant.", "$17600$ W", "Add the rate of energy dissipation.",
                      "Resistance dissipates $450(8)=3600$ W. The engine supplies $8400+5600+3600=17600$ W.",
                      mark("M1", "Add the two energy-store rates and $Rv$."), accuracy("$17600$ W.")),
                 part("The engine is then switched off. Find the signed KE rate immediately afterwards, before the speed has changed.", "$-9200$ W",
                      "The GPE and dissipation rates initially keep the same values.",
                      r"With no engine power, $\dot K=-5600-3600=-9200$ W. The vehicle is still moving uphill as its kinetic energy decreases.",
                      mark("M1", "Use zero engine power and subtract the two unchanged rates."), accuracy("$-9200$ W."))]),
    ]


def check(uid, prompt, answer_field, hint, solution, title=None):
    return {"kind": "check", "id": PREFIX + uid, **({"title": title} if title else {}), "prompt": paragraphs(prompt),
            "fields": [answer_field], "hint": paragraphs(hint), "solution": paragraphs(solution)}


def study():
    examples = [
        {"title": "Average over a reduced-power phase", "question": paragraphs("A carrier’s motor delivers $9$ kW for $10$ s and $3$ kW for the next $30$ s. Find its mean power."),
         "solution": [paragraphs("Find the work for each interval: $W_1=9(10)=90$ kJ, $W_2=3(30)=90$ kJ."),
                      paragraphs("The two intervals together take $40$ s. The mean is $180/40=4.5$ kW.")]},
        {"title": "A downhill run below steady speed", "question": paragraphs(r"A $500$ kg service cart descends a slope with $\sin\alpha=\frac1{20}$ at $12$ m/s. Its motor supplies $6$ kW forwards and resistance is $550$ N. Take $g=10$ $\mathrm{m\,s^{-2}}$. Find the signed acceleration and the steady speed."),
         "solution": [paragraphs("Take downhill as positive. The engine force is $6000/12=500$ N. The component of weight is $500(10)/20=250$ N downhill."),
                      paragraphs(r"At $12$ m/s the resultant is $500+250-550=200$ N. Thus $a=200/500=0.4$ $\mathrm{m\,s^{-2}}$."),
                      paragraphs("At steady speed the engine supplies $550-250=300$ N, so $v=6000/300=20$ m/s.")]},
        {"title": "Power into motion, height and dissipation", "question": paragraphs(r"An $800$ kg trolley ascends a track whose sine of inclination is $\frac1{16}$. At $8$ m/s the motor supplies $14$ kW and resistance is $250$ N. Use $g=10$ $\mathrm{m\,s^{-2}}$. Find the rate of gain of kinetic energy."),
         "solution": [paragraphs("Its GPE rate is $800(10)(8/16)=4000$ W. Resistance dissipates $250(8)=2000$ W."),
                      paragraphs("The rate of gain of KE is $14000-4000-2000=8000$ W. At this instant, $ma=8000/8=1000$ N.")]}
    ]
    definitions = [
        ("Average power over several phases", "average", "Calculate the mean rate when power changes during the interval.",
         r"For constant power over a phase, $W=P\Delta t$. Add the work in each phase and divide by the whole duration. The area beneath a power–time graph is work.",
         "Include a pause in the elapsed time when the question asks for the average over the entire cycle.",
         check("check-001", "A motor supplies $10$ kW for $15$ s and $4$ kW for $25$ s. Find the average power in kW.",
               scalar("average", "Average power", "kW", Fraction(25, 4)), "Find the work delivered in each phase.",
               "The total work is $10(15)+4(25)=250$ kJ and the total time is $40$ s. The average is $6.25$ kW.")),
        ("Instantaneous power on a slope", "vehicle", "Use the current speed to find driving force, then test for steady travel.",
         r"Choose the direction of travel as positive. When $v>0$ the driving force is $P/v$. If $\alpha$ is positive uphill and negative downhill, $ma=P/v-R-mg\sin\alpha$. A steady speed with positive engine power is possible only if $R+mg\sin\alpha>0$.",
         "The resultant can be negative when the vehicle still moves forwards. The expression for driving force is undefined at rest.",
         check("check-002", r"A $750$ kg cart with engine power $9$ kW travels downhill on a track whose sine of inclination is $\frac1{30}$. The resistance is $700$ N and $g=10$ $\mathrm{m\,s^{-2}}$. Find the steady speed.",
               scalar("speed", "Steady speed", "m/s", 20), "Subtract the downhill component of weight from resistance.",
               "The weight component is $250$ N downhill. The steady engine force is $700-250=450$ N, so the speed is $9000/450=20$ m/s.")),
        ("Power balance while speed changes", "balance", "Relate engine power to the instantaneous rates of change of energy.",
         r"Along a fixed track, $P=\dot K+\dot U+Rv$, where $Rv$ is positive dissipation and $\dot U$ is signed. The rate of gain of kinetic energy is $\dot K=mav$. At steady speed $\dot K=0$.",
         "On a descent the GPE rate is negative. This energy release can sustain dissipation even when the motor is off.",
         check("check-003", r"At one instant a $600$ kg vehicle climbs at $9$ m/s on a track whose sine of inclination is $\frac1{15}$. The engine supplies $12$ kW and resistance is $400$ N. Use $g=10$ $\mathrm{m\,s^{-2}}$. Find the rate of gain of KE in kW.",
               scalar("energy-rate", "Rate of KE gain", "kW", Fraction(24, 5)), "Find the two rates to subtract from engine power.",
               "GPE gains $600(10)(9/15)=3600$ W and dissipation is $400(9)=3600$ W. KE increases at $12000-7200=4800$ W, or $4.8$ kW.")),
    ]
    sections = []
    for i, (title, lab, intro, explanation, warning, exercise) in enumerate(definitions):
        uid = PREFIX + f"module-{i+1:02}"
        sections.append({"id": uid, "title": title, "label": title, "minutes": 8, "level": "core",
                         "intro": paragraphs(intro), "blocks": [
                             {"kind": "key", "html": paragraphs(explanation)},
                             {"kind": "powerLab", "id": uid + "-explorer", "lab": lab},
                             {"kind": "example", "index": i}, exercise,
                             {"kind": "mistake", "html": paragraphs(warning)},
                         ]})
    diagnostics = [
        check("diagnostic-001", "Convert $2.75$ kW to watts.", scalar("w", "Power", "W", 2750),
              "One kilowatt is one thousand watts.", "$2.75(1000)=2750$ W.", "Prerequisite check"),
        check("diagnostic-002", "Convert $1.4$ minutes to seconds.", scalar("time", "Time", "s", 84),
              "Multiply minutes by $60$.", "$1.4(60)=84$ s.", "Prerequisite check"),
        check("diagnostic-003", r"Take $g=10$ $\mathrm{m\,s^{-2}}$. Find the component of the weight of a $540$ kg vehicle along a slope whose sine of inclination is $\frac1{18}$.",
              scalar("component", "Component of weight along the slope", "N", 300),
              "Multiply the weight by the sine of inclination.", "$540(10)/18=300$ N downhill.", "Prerequisite check"),
    ]
    revision = {
        "body": paragraphs(r"$$P_{\mathrm{avg}}=\frac{\text{total work}}{\text{elapsed time}},\qquad P=Fv$$") +
        '<table><thead><tr><th scope="col">Situation</th><th scope="col">Method</th></tr></thead><tbody>' +
        "".join(f'<tr><th scope="row">{name}</th><td>{markup(method)}</td></tr>' for name, method in [
            ("Changing power", r"Add $P_i\Delta t_i$ for the phases, including phases at zero power."),
            ("Driving force", r"At $v>0$, use the engine power to get $F=P/v$."),
            ("Signed acceleration", r"$ma=P/v-R-mg\sin\alpha$, with $\alpha$ positive uphill."),
            ("Steady speed", r"Use $P=(R+mg\sin\alpha)v$ when the required forward force is positive."),
            ("Energy rates", r"$P=\dot K+\dot U+Rv$. Here $\dot K=mav$ and $\dot U=mgv\sin\alpha$."),
        ]) + "</tbody></table>",
        "checks": "<ul><li>Convert kW to W if the force is in newtons and speed is in metres per second.</li>"
        "<li>Keep the time spent at zero power in a whole-cycle mean.</li><li>Take the downhill GPE rate as negative.</li></ul>",
        "examTip": paragraphs("At a known speed, obtain the driving force first. Check that the stated forces can balance before quoting a steady speed.")}
    return {TOPIC: {"sections": sections, "examples": examples, "extraPractice": diagnostics, "revision": revision}}


def write(name, data):
    (CONTENT / name).write_text(json.dumps(data, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")


def main():
    questions = bank()
    prior_paths = [p for p in CONTENT.glob("*.json") if p.name != "energy-work-power-stage12b-power.json"]
    known = [q for p in prior_paths if isinstance(data := json.loads(p.read_bytes()), dict) for q in data.get("questions", [])]
    known_ids = {q["id"] for q in known}
    known_stems = {normal_stem(q["prompt_html"]) for q in known}
    assert len(questions) == 26 and len({q["id"] for q in questions}) == 26
    assert len({normal_stem(q["prompt_html"]) for q in questions}) == 26
    assert all(q["id"] not in known_ids and normal_stem(q["prompt_html"]) not in known_stems for q in questions)
    write("energy-work-power-stage12b-power.json", {"version": "1.2.0", "preserveAllQuestions": True,
          "retiredQuestions": [], "practicePool": True, "questions": questions})
    write("power-stage12b-study.json", study())
    print("Power: 8 multiple choice, 12 short answer and 6 written problems; zero ID or stem matches.")


if __name__ == "__main__":
    main()
