VAR branch = ""
VAR rename_ship = false
VAR checkpoint = 0
-> arrival
=== arrival ===
After years of maintaining equipment aboard Caldris Station, you stand before a machine that is finally yours to look after.
Beyond the multicultural commercial station lies Merath, the habitable planet around which Caldris orbits.
Your uncle, Elias, stands beside his spacecraft, the Wayward Star. He looks at the vessel with a mixture of pride and affection.
ELIAS: “She’s not the newest ship in the Rift, but she’s dependable. Keep her serviced, treat her well, and she’ll take you just about anywhere you want to go.”
~ checkpoint = 1
He hands you the ship’s ownership credentials.
ELIAS: “Congratulations, Captain.”
* [Captain. That’s going to take some getting used to.]
* [Are you sure you’re ready to give her up?]
* [Thank you. I’ll take good care of her.]
-
ELIAS: “I’ve spent enough years sleeping in a moving tin can. I’ve put aside enough credits to retire comfortably on a beautiful planet, and I intend to enjoy every minute of it.”
He smiles.
ELIAS: “Although, knowing me, I’ll probably find something interesting to get involved in before I’ve even unpacked.”
He looks back toward the spacecraft.
ELIAS: “One more thing. She’s been the Wayward Star for a long time, but she’s your ship now. Keep the name if you like, or give her one of your own.”
* [Retain the name Wayward Star.]
* [Choose a new spacecraft name.]
    ~ rename_ship = true
-
~ checkpoint = 2
ELIAS: “Well, it’s official now. She’s yours.”
He glances toward a nearby cargo container.
ELIAS: “Now, there is one little favor I’d like to ask.”
-> assignment
=== assignment ===
ELIAS: “An old friend of mine, Brannik, runs a repair workshop at Halden Works. It’s an engineering station near the Kestrel Belt. One of his workshop machines has broken down, and I promised to bring him some replacement parts.”
PLAYER: “You want me to deliver them?”
ELIAS: “Exactly. He’s already agreed to pay for the delivery. You might as well earn a few credits on your first trip.”
~ checkpoint = 3
He transfers Brannik’s contact information and the station’s location to your ship.
ELIAS: “I’ve left you enough credits to get started. But remember, owning a ship isn’t quite the same as earning a living with one. Fuel, repairs, docking fees — they all add up.”
* [I’ll make sure he gets the parts.]
* [Anything I should know about Brannik?]
* [Any advice before I leave?]
-
ELIAS: “Brannik’s a good man. A little particular about his machinery, but I suspect you two will get along.”
He gives the ship’s hull an affectionate pat.
ELIAS: “Check your cargo, make sure your ship is ready, and select Halden Works on your navigation display.”
He steps back toward the station entrance.
ELIAS: “And don’t forget to enjoy the view. You’re not working maintenance shifts anymore.”
* [Continue]
    -> journey
=== journey ===
~ checkpoint = 4
The docking clamps release, and your ship slowly moves away from Caldris Station.
For the first time, you are traveling as an independent captain.
Caldris Station and Merath recede into the distance as your ship accelerates toward Halden Works.
Partway through the journey, an incoming transmission interrupts the quiet of the bridge.
INCOMING TRANSMISSION: “This is the independent cargo vessel Silverwing. We’ve suffered a propulsion failure and are requesting assistance from any nearby vessel.”
A second transmission follows.
“We’re not in immediate danger, but we’re unable to restore our engines. Is anyone receiving this?”
* [Establish communication with the Silverwing.]
    -> distress
=== distress ===
A Sethari appears on your viewscreen. Their feathered features betray a mixture of frustration and relief.
CAPTAIN TARIS: “Oh, thank goodness. I’m Taris, captain of the Silverwing. Although I’m beginning to wonder whether I deserve the title.”
PLAYER: “What’s the problem?”
TARIS: “The propulsion system shut itself down. I’ve tried restarting it twice, but it refuses to cooperate. I’ve only had this ship for three weeks.”
The situation sounds familiar from your years of maintenance work aboard Caldris Station.
You have several ways to respond.
* [I have some maintenance experience. Let’s see if we can figure this out together.]
    -> assist
* [I can help you get in contact with someone who can assist.]
    -> relay
* [I’m sorry, Captain. I need to continue with my delivery.]
    -> decline
=== assist ===
~ branch = "assisted"
* [Can you send me your engine diagnostic report?]
* [Did you receive any warnings before the shutdown?]
* [Let’s start by looking at your diagnostic readings.]
-
Taris transmits the diagnostic information.
The readings are familiar. You have encountered similar equipment failures numerous times aboard Caldris Station. A worn coolant circulation regulator has caused the propulsion system to shut down as a protective measure.
PLAYER: “Your engine may be fine. It looks like you’ve lost a coolant regulator. Do you have a replacement aboard?”
TARIS: “I have an entire cabinet full of spare parts. Unfortunately, knowing what they all do wasn’t included in the purchase price.”
After a brief search, Taris locates the replacement.
TARIS: “Found it. Now what?”
* [Guide Taris through the repair.]
-
You talk Taris through the replacement procedure, helping them interpret the diagnostic readings and confirm that the coolant system is operating normally.
A few moments later, the Silverwing’s engines come back online.
TARIS: “It’s working! You actually fixed it!”
PLAYER: “You fixed it. I just told you where to look.”
Taris laughs.
TARIS: “Well, Captain, you’ve made a friend today. If our paths cross again, I owe you one.”
The Silverwing resumes its journey.
You return to your original course, with the satisfaction of knowing that your years aboard Caldris Station were not wasted.
-> delivery_gate
=== relay ===
~ branch = "relayed"
PLAYER: “I can help you get in contact with someone who can assist.”
TARIS: “I’d appreciate that. I’ve been trying to figure out what to do next.”
You help Taris relay the request for technical assistance to Halden Works.
After a short exchange, Taris receives confirmation that their request has been received and that assistance is being coordinated.
TARIS: “Well, that’s one less thing to worry about. At least someone knows where I am now.”
PLAYER: “Hopefully they’ll have you moving again soon.”
TARIS: “Thanks for taking the time to help. Safe travels, Captain.”
With assistance being arranged, you return to your original course.
-> delivery_gate
=== decline ===
~ branch = "declined"
PLAYER: “I’m sorry, Captain. I need to continue with my delivery.”
Taris looks disappointed but nods.
TARIS: “Understood. We’re not in immediate danger. I’ll keep broadcasting and see if someone else is nearby.”
PLAYER: “I hope you get moving again soon. Safe travels.”
TARIS: “Thank you, Captain.”
The transmission ends.
You resume your journey toward Halden Works while the Silverwing continues broadcasting its request for assistance.
-> delivery_gate
=== delivery_gate ===
~ checkpoint = 5
* [Continue to Halden Works]
    -> workshop
=== workshop ===
~ checkpoint = 6
Halden Works is an engineering station surrounded by equipment, spare machinery and spacecraft awaiting service.
Inside the repair workshop, a stocky, four-armed Draketh approaches you, wiping grease from his hands.
BRANNIK: “You must be Elias’s new captain. He told me you were taking over his ship.”
He examines the delivered components.
BRANNIK: “Excellent! I’ve been trying to keep that fabrication machine running with improvised parts for two weeks.”
He sets the container aside.
BRANNIK: “Your uncle once helped me rebuild an entire power distribution assembly using parts salvaged from three different ships. Took us two days. Neither of us could agree afterward whose idea it was.”
He chuckles.
BRANNIK: “So, how was your first voyage?”
{
- branch == "assisted":
    -> workshop_a
- branch == "relayed":
    -> workshop_b
- else:
    -> workshop_c
}
=== workshop_a ===
* [I helped a stranded cargo captain along the way.]
* [I ended up talking another captain through an engine repair.]
* [A little more eventful than I expected. My maintenance experience came in handy.]
-
BRANNIK: “Good to hear those years of maintenance work are already paying off.”
-> workshop_shared
=== workshop_b ===
* [I helped a stranded captain get in contact with Halden Works.]
* [There was a disabled cargo vessel along the way. I helped arrange assistance.]
* [A little more eventful than I expected.]
-
BRANNIK: “Sometimes knowing who to contact is just as useful as knowing how to fix something.”
-> workshop_shared
=== workshop_c ===
* [I received a distress call from a cargo vessel, but continued here.]
* [There was a stranded captain broadcasting for assistance.]
* [I’m still getting used to being out on my own.]
-
BRANNIK: “There’s always something happening out there. You’ll get used to it.”
-> workshop_shared
=== workshop_shared ===
BRANNIK: “That’s the Rift for you. You leave for one reason and come home with three stories.”
~ checkpoint = 7
He transfers the agreed payment to your account.
BRANNIK: “If you ever need repairs, replacement equipment or modifications, come see me. And if I hear of anyone needing a dependable captain, I’ll keep you in mind.”
He offers his hand.
BRANNIK: “Any family of Elias is welcome here.”
* [Contact Elias]
    -> farewell
=== farewell ===
You contact your uncle back on Caldris Station.
ELIAS: “Made it, did you? Good! How’s that old troublemaker Brannik?”
{
- branch == "assisted":
    PLAYER: “He’s doing well. I delivered the parts. I also helped a stranded captain repair their propulsion system along the way.”
    ELIAS: “Already making friends, are you?”
    He smiles.
    ELIAS: “That’s worth more than you might realize. Credits will keep your ship running, but good friends can keep you going when the credits run out.”
- branch == "relayed":
    PLAYER: “He’s doing well. I delivered the parts. I also helped a stranded captain get in contact with Halden Works.”
    ELIAS: “Good thinking. You don’t have to solve every problem yourself.”
    He smiles.
    ELIAS: “Knowing who can help is an important part of making your way out here.”
- else:
    PLAYER: “He’s doing well. I delivered the parts. There was a stranded cargo vessel along the way, but I continued with the delivery.”
    ELIAS: “You’ll encounter all sorts of situations out there. Part of being a captain is deciding what you can take on.”
    He smiles.
    ELIAS: “You’ll find your own way of doing things.”
}
Elias settles back in his chair.
ELIAS: “Well, that’s my last delivery taken care of. From here on, where you go and what you do is entirely up to you.”
ELIAS: “As for me, I’ve still got a few things to arrange before I head off to enjoy my retirement. Don’t think you’ve heard the last of me, though.”
* [I’ll see what work is available nearby.]
* [I think I’ll do a little exploring.]
* [I’ll come back and visit soon.]
-
ELIAS: “Whatever you decide, enjoy yourself. There’s a whole lot of space out here, and a whole lot of people worth meeting.”
He pauses.
ELIAS: “Safe travels, Captain.”
The transmission ends.
Your ship is ready. Your first assignment is complete. Beyond the station, the Rift awaits.
Where you go next is your decision.
{
- branch == "assisted":
    -> ending_a
- branch == "relayed":
    -> ending_b
- else:
    -> ending_c
}
-> END
=== ending_a ===
# outcome:assisted
-> END
=== ending_b ===
# outcome:relayed
-> END
=== ending_c ===
# outcome:declined
-> END
