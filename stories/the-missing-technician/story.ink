At Kestrel Mining Base, a supervisor is visibly frustrated.
Ordan: “Have you encountered a Sethari technician named Sela?”
You indicate that you have not.
Ordan: “Sela was supposed to inspect a processing assembly this morning. Nobody has seen her since.”
Several workers believe Sela has left the assignment unfinished.
Ordan asks whether you would help establish what happened.
* [Accept the investigation] -> evidence
* [Decline] 
    You decline the investigation. Sela's eventual outcome remains unconfirmed. # outcome:declined
    -> END
=== evidence ===
A worker remembers seeing Sela carrying maintenance equipment toward a secondary industrial compartment.
Another recalls a brief interruption in the local communications network.
Worker: “It happens occasionally. Usually comes back before anyone has time to complain.”
You ask Ordan about the compartment.
Ordan: “It’s an auxiliary equipment area. Nobody should be working there today.”
A review of the maintenance assignment reveals that Sela had been asked to inspect an unusual reading before beginning her scheduled work.
She never reached the main processing assembly.
* [Accompany Ordan to the auxiliary compartment] -> door
=== door ===
You accompany Ordan to the auxiliary compartment.
The access mechanism is unresponsive.
From inside comes a faint metallic knocking.
Ordan: “Sela?”
Sela: “If that’s somebody asking whether I’ve completed my inspection, the answer is going to disappoint you.”
A mechanical failure has jammed the compartment’s access mechanism. The communications interruption prevented Sela from requesting assistance.
Ordan contacts the base’s maintenance personnel.
* [Help identify the mechanical obstruction] -> assisted
* [Allow the responding specialists to handle the release] -> specialists
=== assisted ===
The access mechanism is restored and the compartment opens.
Sela emerges, tired but uninjured.
Sela: “I had almost finished reorganizing the entire compartment out of boredom.”
Ordan explains that several workers had misunderstood Sela’s absence.
Ordan: “I should have checked your assignment before drawing conclusions.”
Sela: “That would have been nice.”
* [Emphasize the importance of checking facts before assigning blame] -> assisted_facts
* [Keep the conversation light and focus on Sela’s safe return] -> assisted_light
=== specialists ===
The access mechanism is restored and the compartment opens.
Sela emerges, tired but uninjured.
Sela: “I had almost finished reorganizing the entire compartment out of boredom.”
Ordan explains that several workers had misunderstood Sela’s absence.
Ordan: “I should have checked your assignment before drawing conclusions.”
Sela: “That would have been nice.”
* [Emphasize the importance of checking facts before assigning blame] -> specialists_facts
* [Keep the conversation light and focus on Sela’s safe return] -> specialists_light
=== assisted_facts ===
Ordan agrees to correct the misunderstanding and report the equipment failure.
Sela: “Thank you, Captain. It’s surprisingly pleasant to be somewhere with a working door.” # outcome:assisted-facts
-> END
=== assisted_light ===
Ordan agrees to correct the misunderstanding and report the equipment failure.
Sela: “Thank you, Captain. It’s surprisingly pleasant to be somewhere with a working door.” # outcome:assisted-light
-> END
=== specialists_facts ===
Ordan agrees to correct the misunderstanding and report the equipment failure.
Sela: “Thank you, Captain. It’s surprisingly pleasant to be somewhere with a working door.” # outcome:specialists-facts
-> END
=== specialists_light ===
Ordan agrees to correct the misunderstanding and report the equipment failure.
Sela: “Thank you, Captain. It’s surprisingly pleasant to be somewhere with a working door.” # outcome:specialists-light
-> END
