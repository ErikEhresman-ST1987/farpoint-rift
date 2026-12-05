VAR stage = "signal"
An automated assistance signal interrupts your journey.
Automated transmission: “Utility vessel requesting assistance. Manual response unavailable.”
A small utility spacecraft appears on the viewscreen. Its exterior shows no obvious damage.
You attempt to establish communications.
For several moments, there is no response.
Then a strained voice answers.
Kellan: “Hello? Is someone out there?”
Captain: “I’ve received your assistance signal. What’s your situation?”
Kellan: “I’m in the engineering compartment. A maintenance assembly came loose. My leg appears to have lost an argument with it.”
Kellan explains that the spacecraft is stable, but reaching the bridge is presently impossible.
* [Rendezvous and board the spacecraft.]
    ~ stage = "boarding"
    You bring your spacecraft alongside the disabled vessel.
    Kellan provides permission to board and confirms that the airlock is accessible.
    Inside, the vessel is unusually quiet.
    You locate Kellan in the engineering compartment, sitting beside a partially dismantled assembly.
    Kellan: “I’d stand up to greet you, but that would be a rather ambitious undertaking.”
    ** [Stabilize the injury and transport Kellan.]
        You help stabilize the injury and arrange transportation to Halden Works, where further care can be coordinated.
        Kellan: “I’ve repaired this assembly half a dozen times. Apparently, today it decided to repair me.”
        With Kellan safely aboard your vessel, you depart for Halden Works.
        ~ stage = "rescue"
        *** [Transfer Kellan to Halden personnel.]
            At Halden Works, personnel take responsibility for Kellan’s care.
            Kellan: “I suppose my next investment should be a better maintenance procedure.”
            Kellan pauses.
            Kellan: “Thank you, Captain. Space feels considerably less empty when someone answers.” # outcome:rescued
            -> END
* [Contact Halden Works to arrange assistance.]
    You relay Kellan’s circumstances to Halden Works.
    Personnel acknowledge the request and begin arranging assistance.
    Kellan: “Good. I was beginning to think I’d have to spend the evening talking to the coolant pump.”
    You confirm that Kellan has access to essential supplies and can communicate with the responding personnel.
    The eventual rescue remains unconfirmed. # outcome:coordinated
    -> END
* [Decline further involvement.]
    Captain: “I’m unable to assist directly.”
    Kellan: “Understood. I’ll keep the signal active.”
    The encounter ends without confirmation of further assistance. # outcome:declined
    -> END
