VAR stage = "offer"
At Merath’s agricultural complex, a Velari specialist approaches you.
Neralis: “Captain, how do you feel about spending a little time somewhere that doesn’t have docking fees?”
Neralis explains that the agricultural settlement is investigating possible sources of freshwater for future expansion.
Existing surveys indicate a promising area beyond a nearby ridgeline.
Neralis: “We have enough water for our present needs. I’d prefer to investigate our options before that changes.”
You are offered payment for transportation and assistance with a preliminary survey.
* [Accept the assignment.]
    ~ stage = "survey"
    Beyond the developed agricultural area, the landscape becomes increasingly wild.
    A preliminary survey identifies a substantial freshwater source.
    Neralis: “Well, that’s encouraging.”
    Closer observations reveal a flourishing collection of native vegetation and small organisms concentrated around the water.
    Neralis examines the readings.
    Neralis: “That’s rather more life than our earlier survey suggested.”
    The water source appears to support a locally important habitat.
    Developing it could disturb the surrounding environment.
    Neralis identifies a second potential survey area nearby.
    Neralis: “We could investigate another location. It may be less convenient, but convenience isn’t everything.”
    ** [Investigate the alternative location.]
        Additional observations reveal a smaller freshwater source in an area with less concentrated biological activity.
        Neralis: “Not as impressive, but potentially much more suitable.”
        Both sites are documented for further study.
        -> review ->
        Your agreed survey payment of 150 credits is completed. # outcome:alternative
        -> END
    ** [Complete the original survey.]
        You document the freshwater source and its environmental characteristics.
        Captain: “We’ve found what we came looking for. The environmental concerns should be part of the report.”
        Neralis: “Agreed. Finding water doesn’t automatically mean we should use it.”
        -> review ->
        Your agreed survey payment of 150 credits is completed. # outcome:original
        -> END
* [Decline.]
    Neralis thanks you and continues seeking assistance. # outcome:declined
    -> END
=== review ===
Back at the agricultural complex, Neralis reviews the observations.
Neralis: “People sometimes imagine exploration ends when you find what you’re looking for.”
Neralis smiles.
Neralis: “Usually, that’s when the interesting questions begin.”
->->
