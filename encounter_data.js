"use strict";

/*
  Random encounter tables.

  Every entry is [kind, time, activity, text]
    kind     hazard | object | event | sound | smell
    time     "d" = day only, "n" = night only, "dn" = day and night
    activity which activity levels it fits: d = deserted, s = standard, b = busy
             (e.g. "dsb" = always, "sb" = standard or busy, "d" = only deserted)
    text     **double asterisks** mark bold text
*/
(function () {
  const kinds = {
    hazard: "Hazard",
    object: "Object",
    event: "Event",
    sound: "Sound",
    smell: "Smell"
  };

  const environments = {
    arctic: {
      label: "Arctic",
      entries: [
        ["hazard", "dn", "dsb", "A **whiteout blizzard** rolls in within minutes. Visibility drops to a few feet, and the party needs shelter or risks exhaustion."],
        ["hazard", "dn", "dsb", "A **sheet of thin ice** covers a frozen lake. Anyone who falls through must fight the current to find the hole again."],
        ["hazard", "d", "ds", "A **crevasse field** hides beneath fresh snow. A scout's pole punches through the crust right in front of the group."],
        ["hazard", "dn", "dsb", "A **biting wind** drains warmth from the party. Without proper furs, everyone risks frostbite."],
        ["hazard", "d", "dsb", "**Snow blindness** from the glare strikes anyone without eye protection."],
        ["hazard", "dn", "ds", "A **cornice** of overhanging snow breaks away from a ridge above the path."],
        ["object", "dn", "d", "A **frozen traveler** sits upright in the ice, still clutching a satchel. Their journal is still legible."],
        ["object", "d", "ds", "A **ship's mast** juts from the ice. The vessel below is perfectly preserved."],
        ["object", "dn", "dsb", "A **cairn of stacked stones** marks a safe route. Someone has left a pouch of dried meat under the top stone."],
        ["object", "dn", "ds", "A **sled, abandoned and half-buried**, still holds a bundle of furs and a locked chest."],
        ["object", "dn", "sb", "A **fishing hole**, freshly cut, with a line still in the water and a warm lantern beside it."],
        ["object", "dn", "dsb", "A **mammoth tusk** sticks out of a snowdrift, carved with old runes."],
        ["event", "dn", "sb", "A **sled race** between rival clans thunders across the plain. Bystanders are taking bets."],
        ["event", "dn", "b", "A **seasonal market** has been built on the ice, with tents, fishing holes, and bonfires."],
        ["event", "d", "sb", "A **hunting party** drags a freshly killed elk on sleds and offers meat in exchange for news."],
        ["event", "dn", "d", "A **half-mad wanderer** stumbles toward the party, babbling about something moving in the ice."],
        ["event", "n", "dsb", "The **aurora** forms strange shapes in the sky, and for a moment they look like a map."],
        ["event", "dn", "ds", "The **ice groans and shifts** under the party, and a long crack races across the surface."],
        ["sound", "dn", "dsb", "A **low, rumbling groan** rolls across the glacier as the ice shifts."],
        ["sound", "dn", "dsb", "**Wind howls** across the snow, rising and falling like a voice."],
        ["sound", "dn", "ds", "**Wolves howl** far off, answered by a second pack closer by."],
        ["sound", "n", "dsb", "The **crackle of ice** settling in the cold, like distant gunfire."],
        ["sound", "d", "d", "**Absolute silence.** Even the party's footsteps seem swallowed by the snow."],
        ["sound", "dn", "sb", "**Sled bells** jingle somewhere beyond the next rise."],
        ["sound", "dn", "b", "**Distant singing and drumming** from a gathering of clans."],
        ["smell", "dn", "dsb", "**Clean, sharp cold** that stings the nose and makes it hard to smell anything else."],
        ["smell", "dn", "sb", "**Woodsmoke and roasting fat** drift in from a hidden camp."],
        ["smell", "dn", "ds", "A **whiff of rotting meat** from a carcass buried by the snow."],
        ["smell", "dn", "b", "**Wet fur and sweat** from a nearby team of sled dogs."],
        ["smell", "dn", "d", "A faint **smell of sulfur** rises from a vent beneath the ice."],
        ["smell", "dn", "dsb", "The **metallic tang of blood** on the wind, though there is no sign of its source."]
      ]
    },

    coast: {
      label: "Coast",
      entries: [
        ["hazard", "dn", "dsb", "The **tide comes in fast**, cutting off the path along the cliffs. The party must climb, swim, or find a cave to wait in."],
        ["hazard", "dn", "ds", "A **sea fog** rolls in, thick enough to hide the water and the cliff edge alike."],
        ["hazard", "dn", "dsb", "**Slippery, seaweed-covered rocks** make every step treacherous."],
        ["hazard", "dn", "dsb", "A **rogue wave** crashes over the rocks and drags at anyone close to the water."],
        ["hazard", "d", "sb", "A **rickety pier** gives way under the weight of the party and their gear."],
        ["hazard", "n", "dsb", "**Jagged rocks and strong currents** threaten any small boat that goes without a steady hand at the helm."],
        ["object", "dn", "d", "The **wreck of a ship** lies half-buried in the sand, its hold still locked."],
        ["object", "dn", "ds", "A **message in a bottle** washes up at the party's feet, written in a frantic hand."],
        ["object", "dn", "dsb", "A **barrel of salted fish**, washed ashore, with a strange mark burned into the lid."],
        ["object", "dn", "ds", "A **tide pool** holds a pearl the size of a thumbnail, guarded by a very large crab."],
        ["object", "dn", "sb", "A **fishing net** hangs to dry, mended with unusually fine thread."],
        ["object", "n", "ds", "An **abandoned lighthouse**, its lamp cold, with fresh candle wax on the stairs."],
        ["event", "d", "sb", "A **shipwreck survivor** waves from a rock while a rescue boat approaches."],
        ["event", "dn", "b", "A **harbor festival** fills the docks with music, drunken sailors, and food stalls."],
        ["event", "dn", "sb", "A **customs patrol** stops the party and asks for papers and cargo."],
        ["event", "n", "ds", "**Smugglers** unload crates from a rowboat in a hidden cove."],
        ["event", "dn", "sb", "A crew of **fisherfolk** hauls in the nets and shouts a cheerful greeting."],
        ["event", "n", "dsb", "**Glowing algae** light up the surf in blue and green, and a shape moves in the glow."],
        ["sound", "dn", "dsb", "**Waves crash** against the rocks in a steady, hypnotic rhythm."],
        ["sound", "d", "dsb", "**Seagulls cry** overhead as they circle and dive."],
        ["sound", "dn", "ds", "A **distant bell** tolls from a buoy or sunken church."],
        ["sound", "dn", "sb", "**Rigging creaks** and sailors shout over the slap of water against hulls."],
        ["sound", "n", "dsb", "A **low, mournful song** drifts over the water from somewhere out at sea."],
        ["sound", "dn", "b", "The **bustle of the docks**: hammering, hawkers, and creaking cranes."],
        ["sound", "n", "d", "**Wind whistles** through the hollow of a sea cave, almost like a voice."],
        ["smell", "dn", "dsb", "**Salt and brine** hang heavy in the air."],
        ["smell", "dn", "sb", "**Fish, tar, and wet rope** from a nearby harbor."],
        ["smell", "dn", "ds", "**Rotting seaweed** baking on the sand."],
        ["smell", "dn", "b", "**Frying fish and spiced wine** from the dockside stalls."],
        ["smell", "dn", "d", "A **sickly sweet stench** from a beached carcass."],
        ["smell", "n", "dsb", "**Woodsmoke and cold ash** from a driftwood fire that has just been put out."]
      ]
    },

    desert: {
      label: "Desert",
      entries: [
        ["hazard", "d", "dsb", "A **sandstorm** blots out the sun. Without shelter, the party suffers from heat and the abrasion of the wind."],
        ["hazard", "dn", "ds", "**Quicksand** hides in a dry riverbed. The first mount or pack animal to step on it starts to sink."],
        ["hazard", "d", "dsb", "A **mirage** shows an oasis that does not exist. Anyone who walks toward it burns precious water."],
        ["hazard", "n", "dsb", "The **night cold** is brutal after a scorching day. Without fires or warm clothes, everyone suffers."],
        ["hazard", "d", "dsb", "**Searing heat** saps the party's strength. Water runs low faster than expected."],
        ["hazard", "dn", "ds", "A **dune collapses** under the party, sliding them down a steep slope."],
        ["object", "dn", "d", "A **half-buried statue** of an unknown ruler stares from the dunes, with a staircase descending beneath it."],
        ["object", "d", "ds", "A **real oasis** appears, its pool clear and cool, surrounded by fresh tracks."],
        ["object", "dn", "dsb", "A **bleached skeleton** of a camel sits beside a pack, its straps still tied."],
        ["object", "dn", "ds", "A **waystone** carved with the symbols of a lost caravan route stands alone in the sand."],
        ["object", "dn", "sb", "A **well, recently dug**, with a rope, a bucket, and a small pile of coins left as payment."],
        ["object", "d", "d", "A **sun-baked chest** juts out of a dune, locked with an ancient mechanism."],
        ["event", "dn", "b", "A **desert market** has sprung up at a crossroads of caravan routes, with fortune tellers and thieves in equal measure."],
        ["event", "dn", "sb", "A **sand-skiff race** between rival tribes sweeps past in a cloud of dust."],
        ["event", "d", "sb", "**Nomads** invite the party to their tents for tea and a long conversation."],
        ["event", "dn", "d", "A **dying scout** crawls toward the party, carrying a scrap of map and a warning."],
        ["event", "dn", "sb", "A **caravan** stops to trade water at a steep price and warns of a storm to the east."],
        ["event", "n", "dsb", "A **shooting star** burns across the sky, and a distant glow marks where it landed."],
        ["sound", "d", "dsb", "**Wind hisses** across the dunes, shifting the sand in whispering waves."],
        ["sound", "n", "dsb", "**Jackals yip** far off, answered by others on the opposite side of the dune."],
        ["sound", "dn", "d", "A **deep, rhythmic hum** rises from beneath the sand, almost too low to hear."],
        ["sound", "dn", "sb", "**Camel bells** and creaking wagon wheels approach from over the horizon."],
        ["sound", "dn", "b", "**Haggling voices** in a dozen languages."],
        ["sound", "n", "dsb", "**Utter silence**, broken only by the faint tick of cooling rock."],
        ["sound", "d", "ds", "A **buzzing swarm** of flies or sand wasps near a carcass."],
        ["smell", "d", "dsb", "**Hot, dry dust** that parches the throat."],
        ["smell", "dn", "sb", "**Spiced tea and roasting meat** from a nearby camp."],
        ["smell", "dn", "b", "**Camels, incense, and leather** from a bustling caravanserai."],
        ["smell", "n", "dsb", "**Cold stone and the faint sweetness** of night-blooming flowers."],
        ["smell", "dn", "d", "A faint **smell of rain**, impossible in this place."],
        ["smell", "dn", "ds", "The **stench of decay** from a long-dead beast, carried on a shift in the wind."]
      ]
    },

    forest: {
      label: "Forest",
      entries: [
        ["hazard", "dn", "dsb", "A **thick mist** settles among the trunks, and every path begins to look the same."],
        ["hazard", "dn", "ds", "A **poisonous plant patch** covers the trail, its spores causing hallucinations."],
        ["hazard", "dn", "dsb", "A **rotten bridge** crosses a ravine. It looks safe, until someone puts weight on the middle."],
        ["hazard", "d", "ds", "A **giant spider's web** is strung nearly invisible between two trunks."],
        ["hazard", "dn", "ds", "A **hidden snare** pulls tight around a leg, hoisting its victim upside down."],
        ["hazard", "dn", "dsb", "A **thorn thicket** blocks the path and tears at clothing and skin."],
        ["object", "dn", "d", "A **ring of mushrooms** stands in a clearing, clearly not natural."],
        ["object", "dn", "ds", "An **abandoned campsite** with a half-eaten meal and a diary that stops mid-sentence."],
        ["object", "dn", "dsb", "A **lightning-struck oak**, split in two, with a hollow containing a small, waterproof pouch."],
        ["object", "d", "sb", "A **woodcutter's cart**, abandoned mid-load, with a fresh axe still in the stump."],
        ["object", "dn", "dsb", "A **hunter's marker** carved into a trunk, pointing toward fresh water."],
        ["object", "n", "ds", "An **ancient shrine**, overgrown with moss, its offering bowl recently filled."],
        ["event", "d", "sb", "A **hunting party** is tracking a dangerous animal and asks whether the party has seen any signs."],
        ["event", "d", "b", "**Woodcutters** work a stretch of forest with axes and carts, complaining about noises at night."],
        ["event", "n", "sb", "A **rival adventuring party** has made camp, friendly enough, but one of them eyes the party's gear."],
        ["event", "n", "b", "A **druid circle** celebrates a seasonal rite in a glade. Visitors are welcome if quiet and respectful."],
        ["event", "d", "sb", "A **forest fire** spreads from the east, and animals and travelers flee ahead of it."],
        ["event", "dn", "d", "A **lone hermit** steps out of a hut surrounded by wards, suspicious but knowing every path."],
        ["sound", "d", "dsb", "**Birdsong** fills the canopy, then falls abruptly silent."],
        ["sound", "n", "dsb", "An **owl hoots**, answered by another from the opposite side."],
        ["sound", "dn", "dsb", "**A branch snaps** somewhere close, but nothing is in sight."],
        ["sound", "n", "ds", "**Wolves howl** in the distance, a little closer each time."],
        ["sound", "dn", "sb", "A **steady chop of axes** and the creak of falling trees."],
        ["sound", "dn", "b", "**Voices and laughter** from a nearby road or camp."],
        ["sound", "n", "d", "A **long, wailing cry** that might be a fox, or something else."],
        ["smell", "dn", "dsb", "**Damp earth and rotting leaves**, rich and sweet."],
        ["smell", "d", "dsb", "**Pine sap and warm resin** in the sunlight."],
        ["smell", "dn", "sb", "**Woodsmoke and roasting game** from a nearby camp."],
        ["smell", "dn", "ds", "A sudden **whiff of rot** from a carcass hidden in the brush."],
        ["smell", "n", "dsb", "**Night-blooming flowers**, heavy and intoxicating."],
        ["smell", "dn", "d", "A **sharp, musky smell** that suggests a large predator has passed recently."]
      ]
    },

    grassland: {
      label: "Grassland",
      entries: [
        ["hazard", "d", "dsb", "A **grass fire**, started by lightning or a careless camper, moves fast with the wind."],
        ["hazard", "dn", "dsb", "A **violent thunderstorm** breaks over the flat land, with the party the tallest things for miles."],
        ["hazard", "dn", "ds", "A **sinkhole** opens beneath a cart or mount, revealing a dark cavity below."],
        ["hazard", "dn", "dsb", "**Tall grass** hides a drainage ditch, and a mount stumbles badly."],
        ["hazard", "d", "dsb", "**Hot, oppressive weather** wears down the party and their animals."],
        ["hazard", "n", "dsb", "A **thick ground mist** hides the road, and the party drifts off course."],
        ["object", "dn", "d", "An **ancient standing stone** rises from the grass, covered in worn runes, and hums faintly when touched."],
        ["object", "d", "ds", "The **ruins of a farmstead**, with a well full of something that does not look like water."],
        ["object", "dn", "dsb", "A **burial mound**, grassed over, with a few fresh flowers on top."],
        ["object", "dn", "sb", "A **wayside shrine** with a lantern and a small offering box."],
        ["object", "dn", "ds", "A **broken wagon**, its team gone, with a cargo of spilled grain."],
        ["object", "d", "ds", "A **scarecrow** in an overgrown field, wearing a surprisingly fine cloak."],
        ["event", "d", "sb", "A **travelling fair** has set up outside a village with jugglers and a fortune teller who knows the party's names."],
        ["event", "dn", "b", "A **wedding procession** winds along the road with music, dancing, and plenty of food."],
        ["event", "n", "d", "A **meteor shower** lights the sky, and one star falls closer than the rest."],
        ["event", "dn", "sb", "A **patrol of mounted riders** asks the party's business and warns of bandits ahead."],
        ["event", "d", "sb", "A **shepherd** guides a flock along the road and offers milk and cheese."],
        ["event", "dn", "b", "A **merchant caravan** stops for the night at a well-worn rest area."],
        ["sound", "d", "dsb", "**Wind rustles** through the long grass in endless waves."],
        ["sound", "d", "dsb", "**Insects hum** and chirp in the warm air."],
        ["sound", "n", "dsb", "**Crickets chirp** in the dark, and a night bird calls."],
        ["sound", "dn", "sb", "The **distant lowing of cattle** or bleating of sheep."],
        ["sound", "dn", "d", "**Thunder rolls** far off over the horizon."],
        ["sound", "dn", "b", "**Hooves, wheels, and shouted greetings** along the road."],
        ["sound", "n", "ds", "A **lone wolf howls** from a distant hill."],
        ["smell", "d", "dsb", "**Sun-warmed grass and wildflowers**, sweet and dry."],
        ["smell", "dn", "dsb", "**Rain on the wind**, still miles away."],
        ["smell", "dn", "sb", "**Cattle, hay, and woodsmoke** from a nearby farm."],
        ["smell", "dn", "b", "**Baking bread and roasting meat** from a roadside stall."],
        ["smell", "dn", "ds", "The **acrid smell of smoke**, though no fire is in sight."],
        ["smell", "n", "dsb", "**Cool, damp earth** and the sweet smell of dew."]
      ]
    },

    hill: {
      label: "Hills",
      entries: [
        ["hazard", "dn", "dsb", "A **landslide** rumbles down the slope as rain softens the soil."],
        ["hazard", "dn", "ds", "A **hidden pit** has been dug in the path and covered with branches."],
        ["hazard", "dn", "dsb", "A **cold fog** pools in the valleys, and the party loses the trail."],
        ["hazard", "dn", "ds", "A **steep, loose scree slope** forces the party to climb on hands and knees."],
        ["hazard", "d", "dsb", "A **sudden downpour** turns the path to slick mud."],
        ["hazard", "n", "dsb", "**Bogs hide among the hollows**, nearly invisible by moonlight."],
        ["object", "dn", "d", "A **barrow mound** stands atop a hill, its stone door recently disturbed from the inside."],
        ["object", "d", "ds", "A **hilltop watchtower**, long abandoned, with a cellar full of old crates."],
        ["object", "dn", "dsb", "A **stone circle** crowns the hill, and one stone is missing."],
        ["object", "dn", "sb", "A **shepherd's hut** with a fire still warm and a half-eaten stew."],
        ["object", "dn", "ds", "A **rusted helm** sticks out of the turf, bearing the crest of a forgotten house."],
        ["object", "dn", "dsb", "A **cairn** stands at the crest of a hill, with a name scratched into its top stone."],
        ["event", "d", "sb", "A **border dispute** between two villages is about to turn violent, and both sides want the party as witnesses."],
        ["event", "dn", "b", "A **shepherd's festival** fills a hillside village with torchlight, music, and roasting meat."],
        ["event", "d", "sb", "A **farmer** looks for his lost sheep and offers a modest reward and a place to rest."],
        ["event", "dn", "b", "A **dwarven mining crew** carries ore down a hillside path, glad of guards and generous with ale."],
        ["event", "n", "ds", "**Bandits** hold a small hill fort and demand a toll from anyone passing below."],
        ["event", "dn", "sb", "A **traveling priest** blesses wayside shrines and knows the history of every ruin."],
        ["sound", "d", "dsb", "**Wind whistles** over the crests and through the gorse."],
        ["sound", "dn", "sb", "A **shepherd's whistle** and the distant bark of a dog."],
        ["sound", "n", "dsb", "**An owl screeches** from a crag overhead."],
        ["sound", "dn", "ds", "A **low, rhythmic thumping** from deep inside a hill."],
        ["sound", "dn", "b", "**Mule bells and wagon creaks** along the ridge road."],
        ["sound", "dn", "dsb", "**Rocks tumble** somewhere on the slope above."],
        ["sound", "d", "d", "A **lone horn call** echoes between hills, answered by nothing."],
        ["smell", "d", "dsb", "**Heather and wild thyme** crushed underfoot."],
        ["smell", "dn", "sb", "**Peat smoke** from a hillside cottage."],
        ["smell", "dn", "ds", "**Wet sheep and damp wool**, the unmistakable smell of a flock."],
        ["smell", "dn", "b", "**Fresh bread and boiling stew** from a village on the slope."],
        ["smell", "dn", "d", "The **mineral tang** of freshly broken stone."],
        ["smell", "n", "dsb", "**Cold, damp earth** and the faintest hint of decay from an old burial."]
      ]
    },

    mountain: {
      label: "Mountains",
      entries: [
        ["hazard", "d", "dsb", "An **avalanche** begins above the party. A roar, a cloud of snow, and a few seconds to find cover."],
        ["hazard", "dn", "dsb", "A **narrow ledge** crumbles under the weight of the party's pack animals."],
        ["hazard", "n", "dsb", "A **bitter wind** screams through the pass, extinguishing torches and chilling bodies."],
        ["hazard", "dn", "ds", "**Thin air** at high altitude leaves everyone dizzy, and the pack animals refuse to climb."],
        ["hazard", "dn", "dsb", "**Loose rock** slides under the party's feet on a steep scramble."],
        ["hazard", "d", "sb", "A **rockslide** has blocked the road, stranding travelers on both sides."],
        ["object", "dn", "d", "A **sealed cave mouth** hides a long-lost dwarven vault bearing the old clan sigil."],
        ["object", "d", "ds", "A **frozen waterfall** hides a small shrine behind a curtain of ice."],
        ["object", "dn", "dsb", "A **rope bridge** spans a gorge, its planks gray with age."],
        ["object", "dn", "ds", "A **frozen climber**, still roped to a pitch, clutches a carved stone."],
        ["object", "dn", "sb", "A **waystation hut** stocked with firewood and dried meat, with a ledger of previous travelers."],
        ["object", "dn", "dsb", "A **cairn** marks the highest point of the pass, with a scatter of small offerings."],
        ["event", "dn", "b", "A **mountain festival** celebrates the opening of the pass with horns, goat races, and lots of beer."],
        ["event", "dn", "sb", "A **border patrol** guards a narrow pass, wanting to know where the party is headed and why."],
        ["event", "d", "sb", "A **dwarf prospector** with a mule offers to sell a treasure map and insists it is genuine."],
        ["event", "dn", "b", "A **merchant train** winds along a mountain road, with guards on every switchback."],
        ["event", "n", "ds", "A **lone monk** climbs toward a monastery in the dark and asks for an escort."],
        ["event", "dn", "dsb", "A **thunderstorm** gathers around the peaks, with lightning striking close."],
        ["sound", "dn", "dsb", "**Wind roars** through the passes and along the cliffs."],
        ["sound", "dn", "ds", "A **distant rumble** of falling rock or ice."],
        ["sound", "d", "dsb", "**An eagle's cry** echoes across the valley."],
        ["sound", "dn", "d", "**A shout from the heights** echoes back three times, each time slightly different."],
        ["sound", "dn", "sb", "**Mule bells** and the clink of picks from a mining camp."],
        ["sound", "dn", "b", "**Horns echo** between the peaks, announcing a caravan or festival."],
        ["sound", "n", "dsb", "The **crack and groan of ice** settling in the cold."],
        ["smell", "dn", "dsb", "**Thin, cold air** that smells of snow and stone."],
        ["smell", "d", "dsb", "**Pine resin** carried up from the valley below."],
        ["smell", "dn", "sb", "**Woodsmoke and roasting goat** from a mountain hut."],
        ["smell", "dn", "ds", "A **whiff of sulfur** from a hot spring or vent."],
        ["smell", "dn", "b", "**Mules, leather, and sweat** from a heavily laden caravan."],
        ["smell", "n", "dsb", "**Frost and cold iron**, sharp and clean."]
      ]
    },

    swamp: {
      label: "Swamp",
      entries: [
        ["hazard", "dn", "dsb", "**Thick mud** pulls at every step, and mounts and wagons risk getting mired."],
        ["hazard", "dn", "dsb", "A **cloud of biting insects** swarms the party, carrying fever."],
        ["hazard", "dn", "ds", "**Methane bubbles** rise from the bog, and a single spark could cause a fiery explosion."],
        ["hazard", "n", "dsb", "**Fog and darkness** hide the path across the marsh, and one wrong step means a swim in cold, foul water."],
        ["hazard", "dn", "ds", "**Sucking quagmire** hides under a mat of floating weed."],
        ["hazard", "d", "dsb", "**Stifling humidity** drains the party's strength by midday."],
        ["object", "dn", "d", "A **sunken temple** juts out of the muck, its upper floors still dry."],
        ["object", "dn", "ds", "A **drowned corpse** floats face-up, clutching a sealed tube."],
        ["object", "dn", "dsb", "A **rotting boardwalk** winds across the bog, with fresh planks nailed to the oldest sections."],
        ["object", "dn", "sb", "A **fisher's skiff**, tied to a stake, with a basket of strange, glittering eels."],
        ["object", "n", "ds", "A **witch's hut on stilts**, with lamps in the windows and a cauldron on the porch."],
        ["object", "dn", "dsb", "A **mossy statue** of a weeping figure sinks slowly into the water."],
        ["event", "dn", "b", "A **floating market** of linked boats drifts through the mist, where almost anything can be bought."],
        ["event", "dn", "sb", "A **funeral procession** poles through the water in lantern-lit boats, inviting the party to share the rite."],
        ["event", "d", "sb", "A **swamp trader** poles a flat-bottomed boat between villages, selling fish and strange herbs."],
        ["event", "dn", "b", "A **bog village** on stilts welcomes strangers with suspicion and a hot stew."],
        ["event", "n", "ds", "**Poachers** have laid snares along a boardwalk and want no witnesses."],
        ["event", "dn", "d", "A **lone alchemist** collects specimens and warns the party about the plants they have touched."],
        ["sound", "dn", "dsb", "**Frogs croak** in a thousand-throated chorus."],
        ["sound", "dn", "dsb", "A **loud splash** in the reeds, then nothing."],
        ["sound", "n", "dsb", "**Insects whine** in the dark, drowning out all other sound."],
        ["sound", "dn", "ds", "**Bubbles pop** and gurgle from deep within the bog."],
        ["sound", "n", "d", "A **low moan** that might be wind through reeds, or something else."],
        ["sound", "dn", "sb", "The **slap of poles** and the creak of boats on water."],
        ["sound", "dn", "b", "**Calls and songs** echo between the stilt houses."],
        ["smell", "dn", "dsb", "**Rotting vegetation and stagnant water**, thick and sweet."],
        ["smell", "dn", "ds", "A **rotten egg smell** of sulfur and methane from the bog."],
        ["smell", "dn", "sb", "**Smoked fish and woodsmoke** from a village on stilts."],
        ["smell", "dn", "b", "**Spices, wet rope, and boiling stew** from the floating stalls."],
        ["smell", "n", "dsb", "**Sweet, cloying flowers** that bloom only after dark."],
        ["smell", "dn", "d", "A **sharp, chemical stench** that burns the nose."]
      ]
    },

    underground: {
      label: "Underground",
      indoors: true,
      entries: [
        ["hazard", "dn", "dsb", "A **cave-in** drops rubble in the passage behind the party, cutting off the way back."],
        ["hazard", "dn", "dsb", "**Poisonous gas** seeps from a crack in the rock, making torches burn strangely."],
        ["hazard", "dn", "ds", "A **chasm** breaks the tunnel in two, bridged by old rope and rotten planks."],
        ["hazard", "dn", "dsb", "A **flooded passage** forces the party to swim or find another way."],
        ["hazard", "dn", "ds", "**Slick, glowing fungus** coats the floor, and every step threatens a fall."],
        ["hazard", "dn", "dsb", "A **low ceiling** forces the party to crawl, with a sinking feeling that the way back is shrinking."],
        ["object", "dn", "d", "A **glowing crystal cavern** fills the passage with an eerie blue light, and the stones hum when touched."],
        ["object", "dn", "ds", "An **abandoned mining camp** with tools, a half-finished meal, and fresh claw marks on the walls."],
        ["object", "dn", "dsb", "A **carved waymarker** in Dwarvish or Undercommon points down a side tunnel."],
        ["object", "dn", "sb", "A **lantern post**, lit and recently trimmed, marks a trade route."],
        ["object", "dn", "ds", "A **mushroom garden**, tended with care, with strange blue caps in neat rows."],
        ["object", "dn", "d", "A **still, black pool** reflects the party but not the ceiling."],
        ["event", "dn", "b", "An **underground market** in a huge cavern lights the darkness with thousands of lanterns."],
        ["event", "dn", "sb", "A **tunnel brawl** between two rival gangs blocks the passage, and both sides try to recruit the party."],
        ["event", "dn", "sb", "**Duergar merchants** haul a cart loaded with iron goods and haggle fiercely."],
        ["event", "dn", "b", "A **deep gnome caravan** passes through, led by a fussy guide with a lantern on a long pole."],
        ["event", "dn", "ds", "A **lost surface-dweller**, thin and exhausted, begs for water and a way home."],
        ["event", "dn", "d", "A **tremor** shakes the tunnels, loosening dust and rock from the ceiling."],
        ["sound", "dn", "dsb", "**Dripping water** echoes through the tunnels."],
        ["sound", "dn", "dsb", "A **distant, rhythmic tapping**, which stops when the party stops."],
        ["sound", "dn", "ds", "A **skittering of claws** just beyond the light."],
        ["sound", "dn", "d", "An **eerie, low whisper** that seems to come from the walls."],
        ["sound", "dn", "sb", "**Hammering and the ring of anvils** from a deep forge."],
        ["sound", "dn", "b", "A **hum of many voices** carries up from a cavern below."],
        ["sound", "dn", "dsb", "**Echoing footsteps** that are not the party's own."],
        ["smell", "dn", "dsb", "**Damp stone and cold earth**, with a faint mineral tang."],
        ["smell", "dn", "ds", "The **musty reek of bat guano**."],
        ["smell", "dn", "sb", "**Hot metal and coal smoke** from a distant forge."],
        ["smell", "dn", "b", "**Roasting mushrooms and strong spirits** from a cavern tavern."],
        ["smell", "dn", "d", "A **sickly sweet stink** of something long dead."],
        ["smell", "dn", "dsb", "**Sulfur** drifts up from a deeper level."]
      ]
    },

    dungeon: {
      label: "Dungeon",
      indoors: true,
      entries: [
        ["hazard", "dn", "dsb", "A **pressure plate** in the floor triggers darts from hidden holes in the walls."],
        ["hazard", "dn", "dsb", "A **swinging blade trap** sweeps across the corridor at knee height."],
        ["hazard", "dn", "ds", "A **false floor** collapses into a pit lined with rusted spikes."],
        ["hazard", "dn", "dsb", "A **rusted portcullis** crashes down behind the party, sealing the way back."],
        ["hazard", "dn", "d", "**Poison gas** has built up in a sealed room and billows out when the door is opened."],
        ["hazard", "dn", "sb", "An **alarm glyph** on the door will alert the inhabitants if anyone touches it."],
        ["object", "dn", "dsb", "A **locked, iron-bound chest** sits in an alcove, its lock suspiciously clean."],
        ["object", "dn", "dsb", "A **toppled statue** has a hollow base that holds a small key."],
        ["object", "dn", "ds", "A **stained altar** bears a ritual dagger and a bowl of fresh offerings."],
        ["object", "dn", "d", "A **skeleton in rusted armor** is slumped against the wall, clutching a sealed scroll tube."],
        ["object", "dn", "sb", "A **weapon rack** and a barrel of stale rations were left by recent occupants."],
        ["object", "dn", "dsb", "A **mural** depicts the dungeon's builder, with one panel scratched out."],
        ["object", "dn", "b", "A **guardroom table** holds a half-played card game and stacks of coins."],
        ["event", "dn", "d", "The **walls shift** as a section of the dungeon slowly rearranges itself."],
        ["event", "dn", "d", "A **ghostly figure** crosses the corridor, ignores the party, and vanishes through a wall."],
        ["event", "dn", "ds", "A **prisoner** in a cell begs to be freed and claims to know the way out."],
        ["event", "dn", "sb", "A **patrol** rounds the corner with torches, and the party has seconds to hide."],
        ["event", "dn", "b", "A **roll call** in a guard room: a sergeant barks orders at assembled soldiers."],
        ["event", "dn", "b", "**Alarm bells** ring through the halls, and the dungeon begins to mobilize."],
        ["event", "dn", "ds", "A **rival adventuring party** loots a nearby room and wants to talk or compete."],
        ["sound", "dn", "dsb", "**Dripping water** echoes through the corridors."],
        ["sound", "dn", "dsb", "**Chains rattle** behind a closed door."],
        ["sound", "dn", "d", "A **low groan** rises from somewhere far below."],
        ["sound", "dn", "sb", "**Distant footsteps** and the clink of armor."],
        ["sound", "dn", "b", "**Marching boots** and shouted orders echo down the hall."],
        ["sound", "dn", "sb", "A **muffled chant** drifts up from a lower level."],
        ["sound", "dn", "ds", "**Scratching** moves around inside the walls."],
        ["smell", "dn", "dsb", "**Damp stone and mildew**, thick in the stale air."],
        ["smell", "dn", "d", "**Dust and the dry decay** of a sealed tomb."],
        ["smell", "dn", "sb", "**Torch smoke and old sweat** from recent occupants."],
        ["smell", "dn", "dsb", "**Rotting flesh** from a nearby charnel room."],
        ["smell", "dn", "b", "**Stew and cheap ale** from a guard room."],
        ["smell", "dn", "ds", "**Sulfur and burnt hair** hang around an old brazier."]
      ]
    },

    urban: {
      label: "City",
      entries: [
        ["hazard", "dn", "dsb", "A **building fire** spreads from a rooftop to the street, with neighbors trapped inside."],
        ["hazard", "dn", "sb", "A **runaway cart** barrels down the street, scattering pedestrians."],
        ["hazard", "n", "dsb", "A **collapsing balcony** crashes down in front of the party while a masked figure runs along the rooftop above."],
        ["hazard", "dn", "dsb", "**Slick cobbles** and an open sewer grate threaten to send someone sprawling."],
        ["hazard", "dn", "b", "A **crowd crush** at a narrow gate pushes the party along against their will."],
        ["hazard", "n", "ds", "A **dark, unlit alley** where something is waiting."],
        ["object", "dn", "d", "A **hidden door** in an empty alley stands slightly ajar with a draft of cold air."],
        ["object", "dn", "ds", "A **bloodied note** lies on the cobbles naming an address and a time only minutes away."],
        ["object", "dn", "dsb", "A **notice board** is plastered with bounties, rumors, and a poster with one of the party's faces."],
        ["object", "dn", "sb", "A **street shrine** with candles, flowers, and a coin purse left as an offering."],
        ["object", "n", "ds", "A **dropped coin purse** sits conspicuously in the middle of the road."],
        ["object", "d", "ds", "A **boarded-up shop**, its sign still swinging, with fresh footprints on the dusty floor."],
        ["event", "d", "b", "A **public execution** draws a huge crowd, and the condemned shouts a name the party knows."],
        ["event", "dn", "b", "A **festival parade** fills the streets with costumes and music, perfect cover for a pickpocket or an assassin."],
        ["event", "n", "d", "A **bell tolls in the dead of night**, shutters close, and every light in the street goes out at once."],
        ["event", "dn", "dsb", "A **town guard patrol** stops the party and asks to see their weapons permits."],
        ["event", "n", "ds", "A **thieves' guild enforcer** approaches the party with a polite, firm request for a toll."],
        ["event", "d", "sb", "A **pickpocket** brushes past in the crowd and vanishes down an alley."],
        ["sound", "dn", "sb", "**Street vendors cry** their wares over the clatter of carts."],
        ["sound", "dn", "b", "The **roar of a crowd**, a thousand voices overlapping."],
        ["sound", "n", "dsb", "**Distant bells** chime the hour."],
        ["sound", "n", "d", "**Footsteps echo** in the empty street behind the party."],
        ["sound", "dn", "dsb", "A **dog barks** somewhere, and another answers."],
        ["sound", "dn", "sb", "**Hammers and sawing** from a nearby workshop."],
        ["sound", "n", "ds", "A **muffled argument** behind a shuttered window."],
        ["smell", "dn", "sb", "**Fresh bread** drifts from a bakery."],
        ["smell", "dn", "dsb", "The **stink of an open gutter**, thick enough to taste."],
        ["smell", "dn", "b", "**Spiced meat, smoke, and unwashed crowds** at a market."],
        ["smell", "n", "ds", "**Stale ale and old tobacco** from a nearby tavern."],
        ["smell", "dn", "dsb", "**Horse dung and hay** from the stables."],
        ["smell", "dn", "d", "A **tang of smoke and charred wood** from a burned building."]
      ]
    }
  };

  /*
    Environment-neutral entries. They top up a table when an environment has too few
    entries for the chosen time and activity. A fifth value "out" means outdoors only.
  */
  const common = [
    ["event", "dn", "dsb", "A **courier** pushes past at speed, shouting for the way to be cleared, and drops a sealed letter without noticing."],
    ["event", "dn", "dsb", "A **stranger** falls in step beside the party and chats, oddly curious about where they are headed."],
    ["event", "dn", "ds", "A **stray, saddled horse** wanders up to the party with no rider in sight.", "out"],
    ["event", "dn", "dsb", "A **wave of unease** passes through the party. Everyone feels watched, though nothing is in sight."],
    ["event", "d", "dsb", "A sudden **rain shower** soaks everything and everyone.", "out"],
    ["event", "n", "dsb", "**Clouds swallow the moon**, and the night turns pitch black.", "out"],
    ["event", "dn", "d", "A **trail of fresh tracks** leads the same way as the party, then vanishes."],
    ["event", "dn", "ds", "A **wounded animal** limps across the path and stares at the party before moving on."],
    ["event", "dn", "sb", "A **heated argument** breaks out between two travelers, and both appeal to the party."],
    ["event", "dn", "sb", "A **beggar** asks for coin and offers a rumor in return."],
    ["event", "dn", "d", "A **sudden, total silence** falls as every animal stops making noise at once."],
    ["hazard", "dn", "dsb", "A **sudden tremor** shakes the ground and dislodges loose stones."],
    ["hazard", "dn", "dsb", "A **pack animal goes lame** on bad footing and slows the whole party."],
    ["hazard", "dn", "dsb", "**Supplies are ruined**: a waterskin has leaked and a sack of rations has spoiled."],
    ["hazard", "dn", "ds", "An old, half-hidden **trap** waits along the path."],
    ["hazard", "d", "dsb", "A **sudden downpour** turns the ground to slick mud.", "out"],
    ["object", "dn", "dsb", "A **discarded satchel** holds a half-finished letter and a few coins."],
    ["object", "dn", "dsb", "A **broken wagon wheel**, recently abandoned, lies by the road."],
    ["object", "dn", "ds", "A **single, beautifully made boot** stands upright and empty."],
    ["object", "dn", "dsb", "A **signpost** has been knocked down and turned to point the wrong way."],
    ["object", "dn", "d", "A **bundle of old letters**, tied with ribbon and stained by water."],
    ["sound", "dn", "dsb", "A **faint horn call** drifts from far away, too distant to place."],
    ["sound", "dn", "d", "**Footsteps** follow the party and stop whenever the party does."],
    ["sound", "dn", "dsb", "A **child's laughter** rings out somewhere it should not be."],
    ["sound", "dn", "dsb", "The **creak of a door or gate** swings open with no wind to move it."],
    ["smell", "dn", "dsb", "**Woodsmoke** from a fire somewhere out of sight."],
    ["smell", "dn", "dsb", "A **sudden floral scent**, sweet and out of place."],
    ["smell", "dn", "dsb", "**Something burnt**, faint on the air."],
    ["smell", "dn", "ds", "**Fresh-turned earth** and the smell of a recent dig."],
    ["smell", "dn", "d", "**Cold iron and blood**, faint but unmistakable."]
  ];

  const activities = {
    d: { label: "Deserted", note: "empty and quiet" },
    s: { label: "Standard", note: "an average amount of traffic" },
    b: { label: "Busy", note: "crowded and lively" }
  };

  /*
    Monster Manual creatures by environment as [name, challenge rating].
    The page sorts them by CR, so the order here does not matter.
  */
  const monsters = {
    arctic: [
      ["Polar Bear", "2"], ["Wolf", "1/4"], ["Winter Wolf", "3"], ["Saber-Toothed Tiger", "2"], ["Mammoth", "6"],
      ["Giant Elk", "2"], ["Walrus", "1/8"], ["Yeti", "3"], ["Abominable Yeti", "9"], ["Remorhaz", "11"],
      ["Ice Mephit", "1/2"], ["Frost Giant", "8"], ["White Dragon Wyrmling", "2"], ["Young White Dragon", "6"],
      ["Berserker", "2"], ["Scout", "1/2"], ["Tribal Warrior", "1/8"], ["Druid", "2"], ["Cult Fanatic", "2"],
      ["Ghoul", "1"], ["Wight", "3"], ["Giant Owl", "1/4"]
    ],
    coast: [
      ["Crab", "0"], ["Giant Crab", "1/8"], ["Giant Octopus", "1"], ["Giant Sea Horse", "1/2"], ["Sahuagin", "1/2"],
      ["Sahuagin Priestess", "2"], ["Sahuagin Baron", "5"], ["Merrow", "2"], ["Sea Hag", "2"], ["Harpy", "1"],
      ["Kraken", "23"], ["Reef Shark", "1/2"], ["Hunter Shark", "2"], ["Giant Shark", "5"], ["Plesiosaurus", "2"],
      ["Triton", "1/8"], ["Locathah", "1/2"], ["Water Elemental", "5"], ["Crocodile", "1/2"], ["Giant Eagle", "1"],
      ["Bandit", "1/8"], ["Bandit Captain", "2"], ["Thug", "1/2"], ["Giant Poisonous Snake", "1/4"]
    ],
    desert: [
      ["Scorpion", "0"], ["Giant Scorpion", "3"], ["Camel", "1/8"], ["Jackal", "0"], ["Hyena", "0"],
      ["Giant Hyena", "1"], ["Vulture", "0"], ["Giant Vulture", "1"], ["Gnoll", "1/2"], ["Mummy", "3"],
      ["Mummy Lord", "15"], ["Lamia", "4"], ["Young Blue Dragon", "9"], ["Dust Mephit", "1/2"], ["Air Elemental", "5"],
      ["Efreeti", "11"], ["Purple Worm", "15"], ["Giant Lizard", "1/4"], ["Giant Wasp", "1/2"], ["Medusa", "6"],
      ["Androsphinx", "17"], ["Gynosphinx", "11"], ["Giant Constrictor Snake", "2"], ["Basilisk", "3"],
      ["Death Dog", "1"], ["Bandit", "1/8"], ["Tribal Warrior", "1/8"]
    ],
    forest: [
      ["Wolf", "1/4"], ["Dire Wolf", "1"], ["Worg", "1/2"], ["Giant Spider", "1"], ["Phase Spider", "3"],
      ["Ettercap", "2"], ["Owlbear", "3"], ["Black Bear", "1/2"], ["Brown Bear", "1"], ["Boar", "1/4"],
      ["Giant Boar", "2"], ["Elk", "1/4"], ["Giant Elk", "2"], ["Panther", "1/4"], ["Giant Owl", "1/4"],
      ["Dryad", "1"], ["Satyr", "1/2"], ["Pixie", "1/4"], ["Sprite", "1/4"], ["Treant", "9"], ["Awakened Tree", "2"],
      ["Blink Dog", "1/4"], ["Centaur", "2"], ["Young Green Dragon", "8"], ["Displacer Beast", "3"],
      ["Goblin", "1/4"], ["Hobgoblin", "1/2"], ["Shambling Mound", "5"], ["Will-o'-Wisp", "2"], ["Unicorn", "5"],
      ["Swarm of Ravens", "1/4"], ["Giant Badger", "1/4"], ["Gnoll", "1/2"]
    ],
    grassland: [
      ["Lion", "1"], ["Giant Hyena", "1"], ["Hyena", "0"], ["Jackal", "0"], ["Wolf", "1/4"], ["Gnoll", "1/2"],
      ["Bulette", "5"], ["Centaur", "2"], ["Griffon", "2"], ["Pegasus", "2"], ["Unicorn", "5"], ["Ankheg", "2"],
      ["Blink Dog", "1/4"], ["Giant Goat", "1/2"], ["Elephant", "4"], ["Rhinoceros", "2"], ["Giant Vulture", "1"],
      ["Allosaurus", "2"], ["Triceratops", "5"], ["Pteranodon", "1/4"], ["Gorgon", "5"], ["Hippogriff", "1"],
      ["Stirge", "1/8"], ["Swarm of Insects", "1/2"], ["Scarecrow", "1"], ["Bandit", "1/8"], ["Scout", "1/2"],
      ["Tribal Warrior", "1/8"], ["Wereboar", "4"], ["Giant Eagle", "1"]
    ],
    hill: [
      ["Hill Giant", "5"], ["Ogre", "2"], ["Goblin", "1/4"], ["Hobgoblin", "1/2"], ["Orc", "1/2"],
      ["Orc War Chief", "4"], ["Griffon", "2"], ["Harpy", "1"], ["Hippogriff", "1"], ["Manticore", "3"],
      ["Wyvern", "6"], ["Troll", "5"], ["Werebear", "5"], ["Wererat", "2"], ["Gnoll", "1/2"], ["Ettin", "4"],
      ["Ankheg", "2"], ["Giant Goat", "1/2"], ["Mastiff", "1/8"], ["Owlbear", "3"], ["Bugbear", "1"],
      ["Gargoyle", "2"], ["Green Hag", "3"], ["Dire Wolf", "1"], ["Giant Eagle", "1"], ["Bandit", "1/8"],
      ["Berserker", "2"], ["Druid", "2"]
    ],
    mountain: [
      ["Giant Eagle", "1"], ["Griffon", "2"], ["Hippogriff", "1"], ["Manticore", "3"], ["Wyvern", "6"], ["Roc", "11"],
      ["Stone Giant", "7"], ["Frost Giant", "8"], ["Cloud Giant", "9"], ["Cyclops", "6"], ["Ogre", "2"], ["Orc", "1/2"],
      ["Harpy", "1"], ["Chimera", "6"], ["Troll", "5"], ["Giant Goat", "1/2"], ["Gargoyle", "2"], ["Ettin", "4"],
      ["Young Silver Dragon", "9"], ["Young Red Dragon", "10"], ["Young White Dragon", "6"], ["Bulette", "5"],
      ["Yeti", "3"], ["Peryton", "2"], ["Earth Elemental", "5"], ["Xorn", "5"], ["Berserker", "2"], ["Scout", "1/2"]
    ],
    swamp: [
      ["Crocodile", "1/2"], ["Giant Crocodile", "5"], ["Giant Frog", "1/4"], ["Giant Toad", "1"],
      ["Giant Poisonous Snake", "1/4"], ["Constrictor Snake", "1/4"], ["Giant Constrictor Snake", "2"],
      ["Lizardfolk", "1/2"], ["Lizardfolk Shaman", "2"], ["Bullywug", "1/4"], ["Young Black Dragon", "7"],
      ["Green Hag", "3"], ["Shambling Mound", "5"], ["Will-o'-Wisp", "2"], ["Zombie", "1/4"], ["Ghast", "2"],
      ["Swarm of Insects", "1/2"], ["Swarm of Poisonous Snakes", "2"], ["Stirge", "1/8"], ["Troll", "5"],
      ["Hydra", "8"], ["Mud Mephit", "1/4"], ["Giant Wasp", "1/2"], ["Giant Lizard", "1/4"], ["Wight", "3"]
    ],
    underground: [
      ["Drow", "1/4"], ["Drow Elite Warrior", "5"], ["Drow Mage", "7"], ["Drow Priestess of Lolth", "8"],
      ["Duergar", "1"], ["Gibbering Mouther", "2"], ["Grimlock", "1/4"], ["Kuo-toa", "1/4"], ["Kuo-toa Whip", "1"],
      ["Mind Flayer", "7"], ["Intellect Devourer", "2"], ["Umber Hulk", "5"], ["Roper", "5"], ["Piercer", "1/2"],
      ["Hook Horror", "3"], ["Cloaker", "8"], ["Gelatinous Cube", "2"], ["Ochre Jelly", "6"], ["Black Pudding", "4"],
      ["Gray Ooze", "1/2"], ["Giant Spider", "1"], ["Giant Bat", "1/4"], ["Stirge", "1/8"], ["Darkmantle", "1/2"],
      ["Giant Fire Beetle", "0"], ["Rust Monster", "1/2"], ["Carrion Crawler", "2"], ["Basilisk", "3"],
      ["Beholder", "13"], ["Aboleth", "10"], ["Myconid Adult", "1/2"], ["Violet Fungus", "1/4"],
      ["Deep Gnome", "1/2"], ["Quaggoth", "2"], ["Purple Worm", "15"]
    ],
    dungeon: [
      ["Kobold", "1/8"], ["Giant Rat", "1/8"], ["Stirge", "1/8"], ["Giant Fire Beetle", "0"], ["Cultist", "1/8"],
      ["Skeleton", "1/4"], ["Zombie", "1/4"], ["Flying Sword", "1/4"], ["Swarm of Rats", "1/4"],
      ["Giant Bat", "1/4"], ["Giant Centipede", "1/4"], ["Goblin", "1/4"], ["Shadow", "1/2"], ["Gray Ooze", "1/2"],
      ["Cockatrice", "1/2"], ["Hobgoblin", "1/2"], ["Orc", "1/2"], ["Piercer", "1/2"], ["Ghoul", "1"],
      ["Specter", "1"], ["Animated Armor", "1"], ["Giant Spider", "1"], ["Bugbear", "1"], ["Imp", "1"],
      ["Quasit", "1"], ["Mimic", "2"], ["Ghast", "2"], ["Gelatinous Cube", "2"], ["Gargoyle", "2"],
      ["Ogre", "2"], ["Carrion Crawler", "2"], ["Rug of Smothering", "2"], ["Nothic", "2"], ["Grick", "2"],
      ["Cult Fanatic", "2"], ["Wererat", "2"], ["Minotaur Skeleton", "2"], ["Ogre Zombie", "2"], ["Wight", "3"],
      ["Mummy", "3"], ["Minotaur", "3"], ["Basilisk", "3"], ["Owlbear", "3"], ["Doppelganger", "3"],
      ["Black Pudding", "4"], ["Ghost", "4"], ["Helmed Horror", "4"], ["Wraith", "5"], ["Troll", "5"],
      ["Otyugh", "5"], ["Flesh Golem", "5"], ["Vampire Spawn", "5"], ["Salamander", "5"], ["Roper", "5"],
      ["Ochre Jelly", "6"], ["Mage", "6"], ["Medusa", "6"], ["Chimera", "6"], ["Shield Guardian", "7"],
      ["Clay Golem", "9"], ["Stone Golem", "10"], ["Mummy Lord", "15"], ["Iron Golem", "16"],
      ["Death Knight", "17"], ["Lich", "21"]
    ],
    urban: [
      ["Commoner", "0"], ["Guard", "1/8"], ["Noble", "1/8"], ["Bandit", "1/8"], ["Bandit Captain", "2"],
      ["Thug", "1/2"], ["Spy", "1"], ["Assassin", "8"], ["Cultist", "1/8"], ["Cult Fanatic", "2"], ["Acolyte", "1/4"],
      ["Priest", "2"], ["Mage", "6"], ["Veteran", "3"], ["Knight", "3"], ["Gladiator", "5"], ["Giant Rat", "1/8"],
      ["Swarm of Rats", "1/4"], ["Wererat", "2"], ["Doppelganger", "3"], ["Vampire Spawn", "5"], ["Vampire", "13"],
      ["Ghoul", "1"], ["Ghost", "4"], ["Poltergeist", "1/2"], ["Gargoyle", "2"], ["Imp", "1"], ["Shadow", "1/2"],
      ["Mimic", "2"], ["Rakshasa", "13"], ["Otyugh", "5"], ["Mastiff", "1/8"], ["Zombie", "1/4"],
      ["Skeleton", "1/4"], ["Animated Armor", "1"]
    ]
  };

  window.ENCOUNTER_DATA = { kinds, environments, common, monsters, activities };
})();
