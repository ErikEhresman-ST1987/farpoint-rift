VAR stage = "offer"
At Halden Works, a young apprentice asks whether you are traveling toward Caldris Station.
Mira: “I need to arrange transportation. Preferably before somebody asks me to repair anything else.”
Mira recently began an engineering apprenticeship but is considering leaving.
Mira: “Everyone here seems to know exactly what they’re doing.”
A nearby worker drops a tool.
Mira glances toward the sound.
Mira: “Well, almost everyone.”
During the conversation, Mira explains that a recent maintenance assignment went poorly.
A component was installed incorrectly and had to be removed.
No damage occurred, but the mistake was embarrassing.
Mira: “My family was so pleased when I got this position. I don’t want them finding out that I’m terrible at it.”
You ask what the supervising engineer said.
Mira: “That we’d go through the procedure again tomorrow.”
Mira pauses.
Mira: “Which probably means I’m terrible at it.”
It becomes apparent that Mira is interpreting ordinary instruction as evidence of failure.
* [Encourage another attempt.]
    Captain: “People who know how to repair things usually learned by getting a few things wrong.”
    Mira considers this.
    Mira: “Did you?”
    You explain that practical maintenance experience comes through learning and repetition.
    Mira: “Maybe I could give it another day.”
    Mira decides to remain at Halden Works and attend the next training assignment.
    -> perspective ->
    # outcome:retry
    -> END
* [Arrange a conversation with the mentor.]
    With Mira’s permission, you contact Doran.
    Doran: “Leaving? Why?”
    Mira explains the concerns.
    Doran looks genuinely surprised.
    Doran: “You made a mistake. We corrected it. That’s called training.”
    Doran holds up a tool.
    Doran: “The first assembly I repaired independently had to be repaired independently by somebody else.”
    Mira laughs.
    They agree to continue the apprenticeship.
    -> perspective ->
    # outcome:mentor
    -> END
* [Support Mira’s decision to leave.]
    Captain: “You don’t have to spend your life doing something just because other people expect it.”
    Mira agrees to speak with Doran before departing.
    Mira intends to consider other occupations without treating the experience as a permanent failure.
    Mira speaks with Doran and confirms that she wishes to leave. You arrange transportation to Caldris Station.
    ~ stage = "transport"
    Mira boards your spacecraft. Travel to Caldris Station and meet her at the terminal.
    ** [Conclude the journey with Mira.]
        Mira reaches Caldris Station.
        -> perspective ->
        # outcome:departed
        -> END
=== perspective ===
Mira: “I thought I needed somebody to tell me what to do.”
Mira smiles.
Mira: “I think I mostly needed somebody to listen.”
->->
