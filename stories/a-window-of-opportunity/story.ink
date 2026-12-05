VAR stage = "offer"
At Talora Observatory, a researcher greets you enthusiastically.
Kesrin: “Captain, have you ever been in exactly the wrong place at exactly the right time?”
Kesrin explains that a passing comet offers an opportunity to study material released as it approaches the warmer region of Avelis.
Unfortunately, the observatory’s position limits its view of the most interesting portion of the event.
Kesrin: “The universe has neglected to arrange itself conveniently around our instruments.”
A spacecraft could obtain observations from a more suitable position.
You are offered payment for a short scientific observation assignment.
* [Accept the assignment.]
    ~ stage = "observe"
    You depart and travel through space.
    The comet becomes visible against the starfield.
    Its illuminated material stretches away into space.
    Kesrin: “Beautiful, isn’t it? And considerably older than anything either of us has ever owned.”
    You collect preliminary observations from a safe position.
    The readings are promising, but Kesrin identifies a second observation opportunity.
    A region of dispersed material makes the proposed closer approach less predictable.
    Kesrin: “A second observation would be valuable. But I don’t want a scientific report that begins with an explanation of why we damaged your spacecraft.”
    ** [Remain at a safe distance and collect additional observations.]
        You adjust your observation position without entering the uncertain region.
        The new observations provide useful comparative data, although some desired details remain unavailable.
        Kesrin: “Excellent. That’s a good result without an unnecessary adventure in ship repairs.”
        -> review ->
        Compensation: 150 credits. # outcome:additional
        -> END
    ** [Return with the preliminary observations.]
        You transmit the available readings and withdraw.
        Kesrin: “Understood. We have something useful, and your spacecraft remains in one piece.”
        -> review ->
        Compensation: 100 credits. # outcome:preliminary
        -> END
    ** [Discontinue observations because of changing conditions.]
        You leave the area without attempting further measurements.
        Kesrin acknowledges the decision and preserves whatever preliminary information was successfully obtained.
        Back at Talora Observatory, Kesrin reviews the available information.
        Compensation: 50 credits. # outcome:discontinued
        -> END
* [Decline.]
    You decline the observation assignment. # outcome:declined
    -> END
=== review ===
Back at Talora Observatory, Kesrin reviews the available information.
Kesrin: “There’s something wonderful about studying an object that has been traveling through space for longer than our settlements have existed.”
Kesrin looks back at the readings.
Kesrin: “For a little while, we happened to be in the right place.”
->->
