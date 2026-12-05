VAR stage = "offer"
Inside the engineering facility, a Draketh engineer examines a refurbished industrial assembly.
Varek: “Captain! Excellent timing. I need someone who understands machinery and isn’t related to the person who rebuilt this.”
Varek gestures toward the assembly.
Varek: “That would be me.”
The equipment is intended for industrial operations. Varek wants an independent observer during a field demonstration aboard a utility test vessel.
Your practical maintenance experience makes you a suitable participant.
* [Accept the demonstration assignment.]
    ~ stage = "test"
    Aboard the test vessel, Varek activates the equipment.
    Initially, everything operates normally.
    Then a faint vibration develops.
    Varek: “Interesting.”
    The vibration becomes more noticeable.
    Varek: “Less interesting.”
    You examine the accessible equipment while Varek reviews the operating readings.
    The assembly itself appears to be functioning correctly. One of its supporting mounts, however, is worn and allowing excessive movement.
    Captain: “The problem may not be inside the equipment.”
    Varek examines the mount.
    Varek: “Oh.”
    A long silence follows.
    Varek: “I spent three weeks rebuilding this assembly and apparently five seconds inspecting what it was attached to.”
    Varek explains that a reduced-load demonstration remains within safe operating limits, but the full test cannot responsibly continue.
    ** [Suspend the demonstration.]
        Captain: “Replace the mount and test the equipment properly.”
        Varek shuts down the assembly.
        Varek: “Agreed. Better to lose an afternoon than lose the equipment.”
        The test is postponed pending repairs.
        -> report_suspended
    ** [Complete the reduced-load demonstration.]
        The equipment is operated within the safe reduced-load conditions identified by Varek.
        The resulting observations confirm basic functionality but do not establish full operating performance.
        Varek: “Useful information. Not the information I originally wanted, but useful.”
        The equipment is shut down.
        -> report_reduced
* [Decline.]
    You decline the demonstration assignment. # outcome:declined
    -> END
=== report_suspended ===
-> report ->
Your agreed payment of 100 credits is completed. # outcome:suspended
-> END
=== report_reduced ===
-> report ->
Your agreed payment of 100 credits is completed. # outcome:reduced
-> END
=== report ===
Back at Halden Works, Varek completes the demonstration report.
Varek: “You know what the worst part is?”
Captain: “What?”
Varek: “I’m going to have to tell my colleagues that the independent observer found the problem.”
Varek laughs.
Varek: “Good work, Captain. That’s why we test things.”
->->
