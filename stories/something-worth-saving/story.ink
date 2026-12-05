VAR stage = "signal"
During travel near Orenna, your instruments identify a small artificial object.
Closer examination reveals an old survey equipment module.
Its exterior is worn, and it appears to have been inactive for some time.
The equipment contains several potentially reusable components.
A preliminary inspection also identifies a surviving data storage assembly.
You examine the module’s identification markings.
They indicate that it belonged to a previous survey expedition.
You contact Talora Observatory and provide the available information.
A researcher named Arelis responds.
Arelis: “That appears to be an older survey design. We haven’t seen many of those recently.”
The module’s surviving records may contain observations that were never incorporated into the observatory’s collection.
Arelis: “The equipment itself isn’t particularly remarkable. What it remembers might be.”
Arelis explains that recovering and preserving the records could be useful, even if the information proves incomplete.
Before taking possession, you establish that the module has been abandoned and that no known ownership claim prevents recovery.
* [Recover the module for scientific use.]
    ~ stage = "donation"
    The module is secured aboard your vessel. Deliver it to Talora Observatory.
    ** [Transfer the module to Arelis.]
        Arelis examines the surviving records.
        Arelis: “There are gaps, but these observations cover an area for which we have very little older information.”
        The observatory accepts the module for preservation.
        Arelis: “Not every discovery has to be new. Sometimes it simply has to be found again.” # outcome:donated
        -> END
* [Negotiate a recovery payment.]
    Arelis authorizes reasonable compensation of 150 credits for the recovery and transportation work.
    ~ stage = "paid"
    The module is secured aboard your vessel. Deliver it to Talora Observatory.
    ** [Complete the recovery contract.]
        The records are preserved, and you receive the agreed payment.
        Arelis: “Science has always depended on people willing to carry awkward pieces of equipment from one place to another.” # outcome:paid
        -> END
* [Recover the equipment for commercial salvage.]
    You retain the module for its legitimate salvage value.
    The surviving records are not transferred to the observatory.
    Arelis accepts your decision.
    Arelis: “Understood. Thank you for letting us know what you found.” # outcome:salvage
    -> END
* [Leave the module undisturbed.]
    You record its position and continue your journey.
    No salvage is recovered, and no scientific information is obtained. # outcome:left
    -> END
