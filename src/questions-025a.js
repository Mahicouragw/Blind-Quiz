// Migration 025, part A: 250 questions (bq-en-1417..1666), 10 in each of the first 12 categories and 10 Sports questions.
// One row per line: category|subcategory|difficulty|question|correct|wrong1|wrong2|wrong3|explanation.
// The correct answer is authored first; the game shuffles every question before display.
export const ROWS_025A = `
animals|Mammals|easy|Which is the fastest land animal?|Cheetah|Lion|Greyhound|Pronghorn|The cheetah can reach about 100 to 120 kilometres per hour in short bursts.
animals|Reptiles|easy|Which animal is known for changing its skin colour to blend with its surroundings?|Chameleon|Gecko|Iguana|Salamander|Chameleons change colour, partly to blend in and partly to show mood.
animals|Mammals|easy|Which animal has a long sticky tongue it uses to catch ants and termites?|Giant anteater|Badger|Armadillo|Porcupine|A giant anteater uses its long sticky tongue to collect ants and termites.
animals|Mammals|easy|Which body part does an elephant use to pick up food and drink water?|Trunk|Tail|Tusk|Ear|An elephants trunk is a long flexible nose and upper lip used for grasping.
animals|Insects|easy|Which insect produces honey?|Honeybee|Ant|Butterfly|Beetle|Honeybees collect nectar from flowers and turn it into honey.
animals|Insects|easy|What is the larva of a butterfly called?|Caterpillar|Tadpole|Maggot|Nymph|A butterfly begins life as a caterpillar before it becomes a pupa and then an adult.
animals|Fish|easy|Which is the largest living fish?|Whale shark|Great white shark|Blue whale|Manta ray|The whale shark is a fish, while the blue whale is a mammal.
animals|Reptiles|easy|Which reptile is known for changing the colour of its skin?|Chameleon|Iguana|Cobra|Crocodile|Many chameleons change skin colour for display and to control their body temperature.
animals|Amphibians|easy|What is a young frog called?|Tadpole|Fry|Cub|Kit|Frogs hatch from eggs as tadpoles that live in water before becoming adults.
animals|Invertebrates|easy|Which sea animal has a bell-shaped body and trailing tentacles?|Jellyfish|Starfish|Lobster|Clam|Jellyfish belong to a group of soft-bodied sea animals with tentacles.
animals|Mammals|medium|Which part of a walrus is used for fighting and for hauling itself onto ice?|Tusks|Flippers|Tail|Blowhole|A walrus uses its long tusks for defence, display and to pull itself out of the water.
animals|Behavior|medium|What is a group of dolphins called?|Pod|Pride|Gaggle|Colony|A group of dolphins is called a pod.
animals|Invertebrates|medium|Which tiny sea animals build coral reefs over thousands of years?|Coral polyps|Sea urchins|Sponges|Jellyfish|Coral polyps build hard outer skeletons that slowly grow into reefs.
animals|Behavior|medium|What do bears often do during very cold winters to save energy?|Hibernate|Migrate|Build dams|Shed their teeth|Many bears spend the cold months in a deep sleep called hibernation, living off stored fat.
animals|Mammals|medium|Which marine mammal can sleep with one half of its brain awake?|Dolphin|Seal|Manatee|Walrus|Dolphins rest one half of the brain at a time so they can keep breathing and watch for danger.
animals|Invertebrates|easy|Which eight-legged animal spins webs to catch prey?|Spider|Ant|Beetle|Earthworm|Spiders are arachnids with eight legs, and many spin silk webs to trap insects.
animals|India|medium|In which Indian state does the Asiatic lion live in the wild?|Gujarat|Rajasthan|Madhya Pradesh|Maharashtra|The Gir Forest in Gujarat is the only natural home of the Asiatic lion.
animals|Fish|medium|Which fish is believed to be the fastest swimmer in the ocean?|Sailfish|Tuna|Marlin|Swordfish|The sailfish can reach speeds of around 100 kilometres per hour in short bursts.
animals|Adaptations|easy|What does a skunk spray to defend itself?|A strong-smelling liquid|Water|Ink|Venom|Skunks release a foul-smelling liquid from glands under their tails when threatened.
animals|Behavior|medium|Which animal is famous for playing dead when it feels threatened?|Opossum|Rabbit|Squirrel|Badger|An opossum may fall over and stay still to avoid attack, a behaviour called playing possum.
birds|Behavior|medium|Which bird has a loud laughing call and is native to Australia?|Kookaburra|Cockatoo|Magpie|Currawong|The laughing kookaburra is known for its call that sounds like human laughter.
birds|Behavior|hard|Which seabird is famous for its bright blue feet used in courtship?|Blue-footed booby|Gannet|Puffin|Frigatebird|The male blue-footed booby shows off its bright blue feet in a courtship dance.
birds|Groups|medium|What is a group of flamingos called?|Flamboyance|Pack|Pod|School|A group of flamingos is commonly called a flamboyance.
birds|Species|medium|Which bird is the national bird of New Zealand?|Kiwi|Kea|Kakapo|Takahe|The kiwi is the national bird of New Zealand.
birds|Feeding|easy|Which bird has a large pouch in its bill for catching fish?|Pelican|Heron|Swan|Kingfisher|A pelicans throat pouch stretches to hold water and fish while it feeds.
birds|Reproduction|easy|Which bird lays the largest egg?|Ostrich|Albatross|Emu|Swan|The ostrich lays the largest egg of any living bird.
birds|Study|medium|What is the scientific study of birds called?|Ornithology|Entomology|Herpetology|Ichthyology|Ornithology is the branch of zoology that studies birds.
birds|Anatomy|medium|Which bird can turn its head about 270 degrees?|Owl|Parrot|Woodpecker|Pigeon|Owls have flexible necks that let them look almost directly behind themselves.
birds|Anatomy|hard|Which wading bird has a long, thin curved bill that it uses to probe soft mud?|Curlew|Sparrow|Woodpecker|Swift|A curlews long curved bill is well suited to finding worms and small creatures in soft ground.
birds|Behavior|easy|Which bird spreads its long colourful tail feathers to attract a mate?|Peacock|Sparrow|Crow|Duck|A male peafowl, or peacock, fans out its long tail feathers during courtship.
birds|Speed|easy|Which bird is the fastest running bird on land?|Ostrich|Emu|Roadrunner|Chicken|The ostrich can run at about 70 kilometres per hour.
birds|Anatomy|easy|Which bird has a very large, colourful bill and lives in tropical rainforests?|Toucan|Sparrow|Robin|Wren|Toucans are known for their huge, brightly coloured bills.
birds|Behavior|medium|Which bird is well known for collecting shiny objects?|Magpie|Crow|Jay|Starling|Magpies are often observed picking up shiny items for their nests or out of curiosity.
birds|Behavior|easy|What do woodpeckers do to trees to find insects?|Peck holes in the bark|Break open seeds on the ground|Catch fish in water|Suck nectar from flowers|A woodpecker uses its strong beak to drill into bark and reach insects under it.
birds|Migration|hard|Which bird makes one of the longest yearly migrations, between the Arctic and Antarctic?|Arctic tern|Barn swallow|Snow goose|White stork|The Arctic tern travels tens of thousands of kilometres each year.
birds|Behavior|hard|Which bird can mimic many sounds, including camera shutters and chainsaws?|Lyrebird|Nightingale|Myna|Cuckoo|The superb lyrebird is famous for copying natural and human-made sounds.
birds|Groups|easy|What is a group of geese called?|Gaggle|Pack|Pod|Colony|A group of geese on the ground or water is called a gaggle.
birds|History|medium|Which birds feathers were traditionally used to make writing pens?|Goose|Chicken|Peacock|Duck|Quill pens were commonly cut from the flight feathers of geese.
birds|Feeding|medium|Which bird of prey catches fish with its sharp talons?|Osprey|Vulture|Parrot|Hummingbird|The osprey hunts fish by diving feet first and gripping them with its talons.
birds|Nests|hard|Which bird builds a nest that is held together with its own saliva?|Swiftlet|Swallow|Sparrow|Hornbill|Edible-nest swiftlets use hardened saliva to glue their nests to cave walls.
nature|Atmosphere|easy|Which layer of the atmosphere do we live in?|Troposphere|Stratosphere|Mesosphere|Thermosphere|The troposphere is the lowest layer of the atmosphere and the one where we live and weather happens.
nature|Ecosystems|easy|Which is the largest rainforest on Earth?|Amazon rainforest|Congo rainforest|Daintree rainforest|Borneo rainforest|The Amazon rainforest covers most of the Amazon basin in South America.
nature|Soil|medium|What is the top layer of soil called?|Topsoil|Bedrock|Subsoil|Clay|Topsoil is the upper layer of soil and is richest in nutrients and organic matter.
nature|Earth|medium|What is a volcano that is no longer expected to erupt called?|Extinct volcano|Dormant volcano|Active volcano|Shield volcano|An extinct volcano is one that scientists consider unlikely to erupt again.
nature|Plants|medium|What is the loss of water vapour from plant leaves called?|Transpiration|Respiration|Germination|Pollination|Plants release water vapour through small openings in their leaves in a process called transpiration.
nature|Ecosystems|easy|What is an organism that makes its own food using sunlight called?|Producer|Consumer|Decomposer|Predator|Plants and some other organisms are producers because they make food by photosynthesis.
nature|Energy|easy|What is the main source of energy for life on Earth?|The Sun|The Moon|Earths core|Wind|Sunlight provides the energy that plants capture and pass along food chains.
nature|Atmosphere|medium|Which layer of the atmosphere absorbs most of the harmful ultraviolet light from the Sun?|Ozone layer|Troposphere|Exosphere|Ionosphere|The ozone layer is a region of the stratosphere that absorbs most of the Suns ultraviolet light.
nature|Earth|easy|What is a sudden shaking of the ground called?|Earthquake|Tsunami|Landslide|Avalanche|An earthquake is a sudden shaking of the ground caused by movement in Earths crust.
nature|Geology|medium|What are the three main types of rock?|Igneous, sedimentary and metamorphic|Sand, clay and silt|Solid, liquid and gas|Basalt, granite and marble|Geologists group rocks into igneous, sedimentary and metamorphic types by how they form.
nature|Geology|medium|What is the wearing away of soil and rock by wind and water called?|Erosion|Eruption|Evaporation|Conduction|Erosion moves soil and rock fragments from one place to another.
nature|Ecosystems|medium|What is a coastal wetland with salt-tolerant trees and exposed roots called?|Mangrove swamp|Tundra|Prairie|Savanna|Mangrove trees grow in salty coastal mud and their roots are often visible above the water.
nature|Weather|medium|Which instrument measures wind speed?|Anemometer|Thermometer|Barometer|Hygrometer|An anemometer measures how fast the wind is blowing.
nature|Weather|medium|Which instrument measures atmospheric pressure?|Barometer|Anemometer|Seismograph|Hygrometer|A barometer measures air pressure and is used in weather forecasting.
nature|Weather|medium|Which cloud type is usually linked with thunderstorms?|Cumulonimbus|Cirrus|Stratus|Fog|Cumulonimbus clouds are tall storm clouds that bring thunder and heavy rain.
nature|Water cycle|medium|What is the process called when water soaks into the ground?|Infiltration|Precipitation|Transpiration|Condensation|Infiltration is the movement of water from the surface into the soil.
nature|Geology|easy|What is the hardest naturally occurring mineral?|Diamond|Quartz|Topaz|Corundum|Diamond ranks 10 on the Mohs scale of mineral hardness.
nature|Earth|easy|What is the northernmost point on Earth called?|North Pole|Arctic Circle|Tropic of Cancer|Prime Meridian|The North Pole is the point where Earths axis meets the surface in the north.
nature|Plants|medium|Which part of a flower produces pollen?|Anther|Ovary|Petal|Sepal|The anther is the top part of the stamen and produces pollen grains.
nature|Conservation|medium|What do we call plants and animals that live naturally in an area without human introduction?|Native species|Invasive species|Extinct species|Migratory species|A native species has lived in an area naturally for a long time.
instruments|Wind|easy|Which is the smallest woodwind instrument in an orchestra?|Piccolo|Flute|Clarinet|Oboe|The piccolo is a small flute that plays the highest notes in the orchestra.
instruments|Keyboard|easy|Which instrument has 88 keys?|Piano|Organ|Accordion|Celesta|A standard modern piano has 52 white keys and 36 black keys, making 88 in total.
instruments|Percussion|easy|Which percussion instrument is a pair of round brass plates struck together?|Cymbals|Tambourine|Castanets|Maracas|Cymbals are thin round metal plates that ring when struck or clashed together.
instruments|Strings|easy|Which large bowed string instrument is held between the players knees?|Cello|Violin|Harp|Mandolin|The cello is played upright while seated, held between the knees or resting on the floor.
instruments|Indian instruments|medium|Which Indian stringed instrument has a long neck and a gourd resonator and is used in Carnatic music?|Veena|Sitar|Sarod|Shehnai|The veena is a plucked string instrument closely linked with South Indian classical music.
instruments|Brass|medium|Which brass instrument has a coiled tube and is played by buzzing the lips into a mouthpiece?|French horn|Flute|Oboe|Clarinet|The French horn is a brass instrument with a long coiled tube and a wide bell.
instruments|Woodwind|medium|Which instrument makes sound when a single reed attached to its mouthpiece vibrates?|Clarinet|Trumpet|Trombone|Tuba|The clarinet is a woodwind instrument that uses a single reed.
instruments|Wind|medium|Which instrument is made of a row of pipes of different lengths that are blown across the top?|Pan flute|Xylophone|Marimba|Timpani|A pan flute is a set of closed pipes of different lengths joined together.
instruments|Keyboard|medium|Which keyboard instrument produces sound by plucking strings instead of striking them?|Harpsichord|Piano|Pipe organ|Accordion|A harpsichord plucks its strings with small plectra when the keys are pressed.
instruments|Strings|easy|Which large string instrument has pedals and is played by plucking its many strings?|Harp|Cello|Guitar|Mandolin|A concert harp has about 47 strings and seven pedals for changing their pitches.
instruments|Indian instruments|hard|Which Indian bowed string instrument is known for its voice-like tone in Hindustani music?|Sarangi|Santoor|Sitar|Tanpura|The sarangi is a bowed instrument played with the fingernails and is said to imitate the human voice.
instruments|Families|easy|The guitar and the ukulele belong to which instrument family?|String|Brass|Woodwind|Percussion|Guitars and ukuleles make sound from vibrating strings.
instruments|Indian instruments|medium|Which South Indian double-headed drum is a major instrument in Carnatic music?|Mridangam|Tabla|Dholak|Ghatam|The mridangam is a barrel-shaped drum played with both hands in South Indian music.
instruments|Wind|easy|Which wind instrument has a bag and several pipes and is famous in Scottish music?|Bagpipes|Flute|Recorder|Accordion|Bagpipes use a bag of air to feed sound into several pipes.
instruments|Percussion|easy|Which percussion instrument is a set of tuned metal bars played with mallets?|Glockenspiel|Xylophone|Marimba|Timpani|A glockenspiel has tuned metal bars that ring clearly when struck.
instruments|Brass|easy|Which is the largest and lowest-pitched member of the brass family?|Tuba|Trombone|French horn|Trumpet|The tuba provides the deep bass sound in the brass section.
instruments|Wind|easy|Which small instrument is played by blowing and drawing air over metal reeds?|Harmonica|Ocarina|Kazoo|Recorder|The harmonica, or mouth organ, has metal reeds that vibrate as air moves over them.
instruments|Indian instruments|easy|Which bamboo flute is widely used in Indian classical music?|Bansuri|Shehnai|Sarod|Pakhawaj|The bansuri is a side-blown bamboo flute from India.
instruments|Strings|hard|What is the wooden piece on a violin where the player rests the chin called?|Chin rest|Bridge|Scroll|Pegbox|The chin rest is attached to the body of the violin to support the players chin.
instruments|Keyboard|easy|Which keyboard instrument has rows of pipes and is often found in churches?|Pipe organ|Piano|Accordion|Harpsichord|A pipe organ pushes air through pipes to produce its sound.
science|Space|easy|Which planet is the hottest in the solar system?|Venus|Mercury|Mars|Jupiter|Venus is hotter than Mercury because its thick atmosphere traps heat.
science|Space|easy|Which is the smallest planet in the solar system?|Mercury|Mars|Venus|Earth|Mercury is the smallest of the eight planets.
science|Chemistry|easy|What is the chemical formula for water?|H2O|CO2|O2|NaCl|A water molecule has two hydrogen atoms and one oxygen atom.
science|Biology|medium|Which cell structure is called the powerhouse of the cell?|Mitochondrion|Nucleus|Ribosome|Cell wall|Mitochondria release energy from food in a process called cellular respiration.
science|Physics|easy|Which force resists motion when two surfaces slide against each other?|Friction|Gravity|Magnetism|Inertia|Friction acts in the direction opposite to the sliding motion.
science|Tools|easy|Which instrument is used to see very small objects?|Microscope|Telescope|Periscope|Stethoscope|A microscope uses lenses to magnify tiny objects.
science|Physics|easy|What is the SI unit of temperature?|Kelvin|Celsius|Fahrenheit|Joule|The kelvin is the SI base unit of thermodynamic temperature.
science|Chemistry|easy|Which gas is used to fill balloons so that they float?|Helium|Oxygen|Nitrogen|Carbon dioxide|Helium is lighter than air, so helium-filled balloons rise.
science|Physics|medium|Which scientist is best known for the theory of relativity?|Albert Einstein|Isaac Newton|Galileo Galilei|Marie Curie|Albert Einstein published the special and general theories of relativity.
science|Physics|medium|What is the speed of light in a vacuum approximately?|300,000 kilometres per second|3,000 kilometres per second|30,000 kilometres per second|3,000,000 kilometres per second|Light travels at about 299,792 kilometres per second in a vacuum.
science|Matter|easy|What is the change from liquid to solid called?|Freezing|Melting|Boiling|Condensation|Freezing is the change of a liquid into a solid as it cools.
science|Biology|medium|Which organ produces bile to help digest fats?|Liver|Pancreas|Kidney|Stomach|The liver makes bile, which helps the small intestine digest fats.
science|Space|easy|Which planet is the farthest from the Sun among the eight planets?|Neptune|Uranus|Saturn|Jupiter|Neptune is the eighth and farthest planet from the Sun.
science|Physics|easy|What kind of energy does a moving object have?|Kinetic energy|Potential energy|Chemical energy|Nuclear energy|Kinetic energy is the energy of motion.
science|Physics|easy|What is the study of matter and energy called?|Physics|Biology|Geology|Botany|Physics studies matter, motion, forces, energy and related ideas.
science|Chemistry|medium|What is the pH of pure water at room temperature?|7|0|14|5|Pure water is neutral and has a pH of about 7 at 25 degrees Celsius.
science|Biology|medium|What is the name of the liquid part of blood?|Plasma|Serum|Lymph|Platelets|Plasma is the pale liquid that carries blood cells, nutrients and waste.
science|Environment|easy|Which gas released by burning fossil fuels is a major cause of global warming?|Carbon dioxide|Oxygen|Nitrogen|Helium|Carbon dioxide traps heat in the atmosphere and is a leading greenhouse gas.
science|Electricity|easy|Which material is used as an insulator around electrical wires?|Rubber|Copper|Aluminium|Silver|Rubber does not conduct electricity well, so it is used to cover wires safely.
science|Space|easy|What is the name of the galaxy that contains Earth?|The Milky Way|Andromeda|Orion|Sombrero|The Sun and its planets are part of the Milky Way galaxy.
geography|Mountains|medium|Which mountain range separates Europe from Asia?|The Ural Mountains|The Alps|The Andes|The Rockies|The Ural Mountains run through Russia and form the traditional boundary between Europe and Asia.
geography|Earth|medium|Which line of latitude lies at about 23.5 degrees north?|Tropic of Cancer|Tropic of Capricorn|Equator|Arctic Circle|The Tropic of Cancer is about 23.5 degrees north of the Equator.
geography|Water bodies|easy|Which sea lies between Saudi Arabia and Africa?|Red Sea|Arabian Sea|Caspian Sea|Dead Sea|The Red Sea separates the Arabian Peninsula from Africa.
geography|Rivers|easy|Which river flows through Paris?|Seine|Thames|Danube|Rhine|The Seine flows through northern France and through Paris.
geography|Africa|medium|Which African country has the largest population?|Nigeria|Egypt|South Africa|Kenya|Nigeria has the largest population in Africa.
geography|World|easy|Which is the smallest country in the world by area?|Vatican City|Monaco|San Marino|Liechtenstein|Vatican City is the smallest independent state in the world.
geography|Earth|easy|Which imaginary line divides Earth into the Northern and Southern Hemispheres?|Equator|Tropic of Cancer|Prime Meridian|Arctic Circle|The Equator runs halfway between the North and South Poles.
geography|Water bodies|medium|Which very salty lake lies between Jordan and Israel?|Dead Sea|Red Sea|Caspian Sea|Black Sea|The Dead Sea is so salty that people can float in it easily.
geography|Mountains|easy|Which mountain range runs along the western coast of South America?|Andes|Rockies|Alps|Urals|The Andes is the longest continental mountain range in the world.
geography|Continents|easy|Which country is also a continent?|Australia|Brazil|India|Greenland|Australia is both a country and a continent.
geography|North America|medium|Which United States state is the largest by area?|Alaska|Texas|California|Montana|Alaska is the largest state in the United States by area.
geography|Cities|medium|Which Italian city is built on a group of small islands linked by canals and bridges?|Venice|Rome|Prague|Vienna|Venice is famous for its canals and its historic island setting.
geography|Oceans|medium|Which is the deepest ocean trench on Earth?|Mariana Trench|Java Trench|Puerto Rico Trench|Tonga Trench|The Challenger Deep in the Mariana Trench is the deepest known point of the ocean.
geography|Water bodies|easy|Which sea lies between Europe and Africa?|Mediterranean Sea|Red Sea|Baltic Sea|Caribbean Sea|The Mediterranean Sea separates Europe to the north from Africa to the south.
geography|Capitals|easy|What is the capital of New Zealand?|Wellington|Auckland|Christchurch|Hamilton|Wellington is the capital city of New Zealand.
geography|Capitals|medium|What is the capital of Kenya?|Nairobi|Mombasa|Addis Ababa|Kampala|Nairobi is the capital city of Kenya.
geography|Landmarks|easy|Which country is home to the Great Wall?|China|Japan|India|Mongolia|The Great Wall was built across northern China over many centuries.
geography|Deserts|easy|Which desert covers much of northern Africa?|Sahara|Gobi|Kalahari|Arabian|The Sahara is the largest hot desert in the world and covers much of northern Africa.
geography|Continents|medium|Which continent has the most countries?|Africa|Asia|Europe|South America|Africa has 54 recognised countries, more than any other continent.
geography|Deserts|medium|Which desert covers parts of northern China and southern Mongolia?|Gobi|Thar|Kalahari|Atacama|The Gobi is a large desert that stretches across northern China and southern Mongolia.
india|Geography|easy|Which river is the longest in India?|Ganga|Godavari|Brahmaputra|Narmada|The Ganga is the longest river in India.
india|Cities|easy|What is the capital of Maharashtra?|Mumbai|Pune|Nagpur|Nashik|Mumbai is the capital of Maharashtra.
india|States|medium|Which Indian state is known as the Land of the Rising Sun?|Arunachal Pradesh|Assam|Nagaland|Sikkim|Arunachal Pradesh is called the Land of the Rising Sun because the sun rises there first in India.
india|National symbols|medium|Which animal is the national heritage animal of India?|Elephant|Bengal tiger|Indian peafowl|Cow|The elephant was declared the national heritage animal of India in 2010.
india|National symbols|medium|Which calendar is the national calendar of India?|Saka calendar|Gregorian calendar|Vikram Samvat|Hijri calendar|The Saka calendar is the official national calendar of India.
india|People|medium|Who was the first Indian to win a Nobel Prize?|Rabindranath Tagore|C. V. Raman|Mother Teresa|Amartya Sen|Rabindranath Tagore won the Nobel Prize in Literature in 1913.
india|Monuments|easy|The Charminar is a historic monument in which Indian city?|Hyderabad|Delhi|Agra|Jaipur|The Charminar stands in the old city of Hyderabad in Telangana.
india|States|medium|Which Indian state has the largest population?|Uttar Pradesh|Maharashtra|Bihar|West Bengal|Uttar Pradesh has the largest population of any Indian state.
india|Festivals|easy|Which Indian festival is known as the Festival of Lights?|Diwali|Holi|Baisakhi|Onam|Diwali is celebrated with lamps and lights and is called the Festival of Lights.
india|Cities|easy|Which Indian city is known as the Blue City?|Jodhpur|Jaipur|Udaipur|Agra|Jodhpur in Rajasthan is called the Blue City because of its many blue-painted houses.
india|States|medium|Which hill station in Tamil Nadu is known for its tea gardens and cool climate?|Ooty|Shimla|Darjeeling|Munnar|Ooty, or Udhagamandalam, is a hill station in the Nilgiri Hills of Tamil Nadu.
india|Monuments|medium|The Sun Temple at Modhera is in which Indian state?|Gujarat|Odisha|Rajasthan|Madhya Pradesh|The Modhera Sun Temple is a historic temple in Gujarat.
india|Cities|medium|Which Indian city is known as the City of Nawabs?|Lucknow|Hyderabad|Bhopal|Patna|Lucknow is often called the City of Nawabs because of its royal history.
india|Geography|hard|Which is the largest freshwater lake in India?|Wular Lake|Chilika Lake|Sambhar Lake|Loktak Lake|Wular Lake in Jammu and Kashmir is the largest freshwater lake in India.
india|States|easy|Darjeeling, famous for tea, is in which Indian state?|West Bengal|Assam|Kerala|Karnataka|Darjeeling is in the northern part of West Bengal.
india|Wildlife|medium|Kaziranga National Park, famous for the one-horned rhinoceros, is in which state?|Assam|West Bengal|Odisha|Meghalaya|Kaziranga National Park in Assam is home to the greater one-horned rhinoceros.
india|Languages|medium|Which language has the most speakers in India?|Hindi|Bengali|Telugu|Marathi|Hindi is the language with the largest number of speakers in India.
india|Banking|medium|In which Indian city is the headquarters of the Reserve Bank of India?|Mumbai|New Delhi|Kolkata|Chennai|The Reserve Bank of India has its central office in Mumbai.
india|States|easy|Which Indian state is called Gods Own Country?|Kerala|Goa|Himachal Pradesh|Uttarakhand|Kerala is known as Gods Own Country because of its green landscape and backwaters.
india|National symbols|medium|Which river was declared the national river of India?|Ganga|Yamuna|Godavari|Brahmaputra|The Ganga was declared the national river of India in 2008.
history|India|medium|In which year was the Quit India Movement launched?|1942|1930|1920|1947|The Quit India Movement was launched by Mahatma Gandhi in August 1942.
history|India|easy|In which year did India gain independence from British rule?|1947|1950|1945|1942|India became independent on 15 August 1947.
history|India|medium|Which Mauryan emperor gave up war after the Kalinga War?|Ashoka|Chandragupta Maurya|Bindusara|Dasharatha|After the Kalinga War, Ashoka turned to Buddhism and gave up conquest by war.
history|India|medium|The Jallianwala Bagh massacre took place in 1919 in which city?|Amritsar|Lahore|Delhi|Kolkata|The Jallianwala Bagh massacre took place in Amritsar in April 1919.
history|India|medium|Which invader defeated Prithviraj Chauhan in the Second Battle of Tarain in 1192?|Muhammad Ghori|Mahmud of Ghazni|Timur|Nadir Shah|Muhammad Ghori defeated Prithviraj Chauhan at Tarain in 1192.
history|World|easy|Which ancient civilisation built the pyramids at Giza?|Ancient Egyptians|Romans|Greeks|Sumerians|The pyramids at Giza were built as tombs for ancient Egyptian pharaohs.
history|World|medium|Which document declared the American colonies independent from Britain in 1776?|Declaration of Independence|United States Constitution|Bill of Rights|Magna Carta|The Declaration of Independence was adopted on 4 July 1776.
history|World|medium|In which year did the French Revolution begin?|1789|1776|1804|1750|The French Revolution began in 1789 with the storming of the Bastille.
history|World|easy|In which year did the first human walk on the Moon?|1969|1961|1972|1957|Neil Armstrong walked on the Moon during the Apollo 11 mission in July 1969.
history|World|easy|Which ancient empire was ruled by Julius Caesar and Augustus?|Roman Empire|Ottoman Empire|Persian Empire|Mongol Empire|Julius Caesar and Augustus were leaders of ancient Rome.
history|India|easy|Who was known as the Iron Man of India?|Vallabhbhai Patel|Subhas Chandra Bose|Bhagat Singh|Bal Gangadhar Tilak|Sardar Vallabhbhai Patel is remembered as the Iron Man of India.
history|World|medium|The French Revolution overthrew which system of government?|The monarchy|A republic|A democracy|A federation|The French Revolution ended the rule of the French king and queen.
history|India|medium|Which Mughal emperor built the Red Fort in Delhi?|Shah Jahan|Akbar|Babur|Aurangzeb|Shah Jahan built the Red Fort in the 17th century.
history|India|medium|Which Indian freedom fighter gave the slogan Inquilab Zindabad?|Bhagat Singh|Mahatma Gandhi|Subhas Chandra Bose|Bal Gangadhar Tilak|Bhagat Singh popularised the slogan Inquilab Zindabad, meaning long live revolution.
history|World|medium|Which wall was built by the Romans across northern Britain?|Hadrians Wall|Great Wall of China|Berlin Wall|Wall of Rome|Hadrians Wall was built to mark and defend the northern edge of Roman Britain.
history|World|medium|Who introduced the printing press to Europe?|Johannes Gutenberg|Leonardo da Vinci|Galileo Galilei|Isaac Newton|Johannes Gutenberg developed a movable-type printing press in the 15th century.
history|World|easy|Which British queen ruled for most of the 19th century?|Queen Victoria|Queen Elizabeth I|Queen Anne|Queen Mary I|Queen Victoria reigned from 1837 to 1901.
history|India|medium|The Indus Valley city of Mohenjo-daro is in present-day which country?|Pakistan|India|Afghanistan|Iran|Mohenjo-daro is in the Sindh province of present-day Pakistan.
history|India|medium|Who was the last Mughal Emperor of India?|Bahadur Shah Zafar|Aurangzeb|Shah Alam II|Akbar II|Bahadur Shah Zafar was the last Mughal emperor and was exiled in 1857.
history|World|easy|In which year did the Berlin Wall fall?|1989|1991|1979|1985|The Berlin Wall fell in November 1989.
technology|Computers|easy|What does ROM stand for in computing?|Read Only Memory|Random Open Memory|Read Online Module|Run Only Memory|ROM is memory that keeps its contents even when the power is off.
technology|Operating systems|easy|Which company develops the Android operating system?|Google|Apple|Microsoft|Samsung|Google develops Android, which is used on many phones and tablets.
technology|Internet|easy|What does WWW stand for?|World Wide Web|World Web Window|Wide World Web|Web World Wide|WWW stands for the World Wide Web.
technology|Computers|easy|Which device is used to move the pointer on a computer screen?|Mouse|Printer|Speaker|Projector|A mouse is an input device used to point at and select items on a screen.
technology|Digital data|easy|What is the smallest unit of digital data?|Bit|Byte|Kilobyte|Megabyte|A bit is a single binary digit, either 0 or 1.
technology|Digital data|medium|What does one byte commonly represent in a computer?|A character such as a letter|A full movie|A single pixel|One hour of sound|One byte is often used to store a single text character.
technology|Web|medium|What does CSS stand for in web design?|Cascading Style Sheets|Computer Style System|Creative Sheet Syntax|Central Script Source|CSS is used to control the look and layout of web pages.
technology|Networking|easy|What does Wi-Fi mainly let devices do?|Connect to the internet wirelessly|Store files permanently|Charge their batteries|Take photographs|Wi-Fi uses radio waves to connect devices to a network.
technology|Computers|easy|What is the main job of an operating system?|Manage hardware and software resources|Print documents|Create spreadsheets|Send email|An operating system controls the computers hardware and runs its programs.
technology|Programming|easy|Which of these is a programming language?|Python|HTTP|JPEG|PDF|Python is a programming language used to write software.
technology|Trends|easy|What does AI stand for in technology?|Artificial Intelligence|Automated Internet|Advanced Interface|Applied Information|AI stands for Artificial Intelligence.
technology|Computers|medium|Which kind of memory loses its data when the power is switched off?|RAM|Hard disk|SSD|USB flash drive|RAM is volatile memory and keeps data only while it has power.
technology|Software|easy|In computing, what is a bug?|An error in a program|A computer virus|A type of cable|A security key|A software bug is a mistake in a program that causes wrong behaviour.
technology|Networking|easy|What is the main purpose of a router at home?|Connecting devices to the internet|Printing documents|Storing photos|Editing videos|A home router shares an internet connection among phones, computers and other devices.
technology|Computers|easy|Which device is used to display visual output from a computer?|Monitor|Keyboard|Mouse|Microphone|A monitor is an output device that shows pictures and text.
technology|Security|medium|What is a firewall used for in computer security?|Blocking unwanted network access|Cooling the computer|Storing passwords|Speeding up downloads|A firewall filters network traffic to help protect a computer or network.
technology|Files|easy|Which file format is commonly used for storing images?|JPEG|MP3|DOCX|CSV|JPEG is a widely used compressed image format.
technology|Cloud|medium|What is cloud computing?|Using computing services over the internet|Storing files only on a local disk|A weather forecasting tool|A type of computer chip|Cloud computing delivers servers, storage and software over the internet.
technology|Digital data|medium|One kilobyte is traditionally equal to how many bytes?|1024 bytes|1000 bits|1024 megabytes|100 bytes|In traditional computing terms one kilobyte equals 1024 bytes.
technology|Software|easy|What does software mean?|Programs and instructions that tell a computer what to do|The physical parts of a computer|A type of internet connection|A computer screen|Software is the set of programs and instructions that run on a computer.
sports|Racket sports|easy|Which sport is played with a shuttlecock?|Badminton|Tennis|Squash|Table tennis|Badminton players hit a feathered shuttlecock over a net.
sports|Tennis|easy|Which sport is played at Wimbledon?|Tennis|Golf|Cricket|Rugby|The Wimbledon Championships is a major tennis tournament.
sports|Olympics|medium|Which city hosted the 2020 Summer Olympics, which were held in 2021?|Tokyo|Paris|Rio de Janeiro|London|The Tokyo Olympics took place in 2021 because the 2020 Games were postponed.
sports|Basketball|easy|In which sport would you perform a slam dunk?|Basketball|Volleyball|Swimming|Hockey|A slam dunk is a basketball shot that puts the ball through the hoop from above.
sports|Tennis|easy|Which sport uses the terms love and deuce?|Tennis|Football|Hockey|Golf|In tennis a score of zero is called love and a tied score of 40-40 is called deuce.
sports|Chess|medium|In chess, which piece can move only diagonally?|Bishop|Rook|Knight|Pawn|A bishop moves any number of squares diagonally in a straight line.
sports|Tennis|easy|In tennis, what is a score of zero called?|Love|Nil|Duck|Blank|In tennis a score of zero is called love.
sports|Golf|medium|In which sport is the Ryder Cup contested?|Golf|Tennis|Cricket|Rugby|The Ryder Cup is a team golf competition between Europe and the United States.
sports|Golf|medium|In golf, what is a score of two strokes under par on a hole called?|Eagle|Birdie|Bogey|Albatross|An eagle is two strokes under par on a hole.
sports|Golf|easy|How many holes are on a standard full golf course?|18|9|12|24|A standard golf course has 18 holes.
sports|Rugby|easy|In which sport can a team score a try?|Rugby|Baseball|Tennis|Badminton|A try in rugby is scored by grounding the ball in the opponents in-goal area.
sports|Football|medium|In football, what is a hat-trick?|One player scoring three goals in a match|Three yellow cards in a match|Three substitutions in a row|Three corner kicks in a row|A hat-trick in football is when one player scores three goals in the same match.
sports|Olympics|medium|Which country hosted the 2016 Summer Olympics?|Brazil|China|United Kingdom|Japan|Rio de Janeiro in Brazil hosted the 2016 Summer Olympics.
sports|Snooker|hard|What is the maximum break a player can score in snooker without a foul?|147|155|100|180|A maximum break of 147 is made by potting all fifteen reds with blacks and then the colours.
sports|Swimming|medium|Which swimming stroke is usually the fastest?|Front crawl|Breaststroke|Backstroke|Butterfly|The front crawl, swum in freestyle events, is generally the fastest stroke.
sports|Tennis|medium|How many sets must a man win to win a standard Grand Slam singles match?|Three|Two|Four|Five|Men play best of five sets in Grand Slam singles, so three sets win the match.
sports|Athletics|easy|Which piece of equipment is thrown in the javelin event?|A long spear|A disc|A heavy ball|A bat|The javelin is a long, light spear thrown for distance.
sports|Athletics|easy|What is the approximate distance of a marathon?|42.195 kilometres|21 kilometres|10 kilometres|50 kilometres|A marathon is 42.195 kilometres long.
sports|Badminton|medium|To how many points is a standard badminton game played?|21|15|25|11|Under current rules a badminton game is played to 21 points.
sports|Bowling|easy|Which sport uses the terms strike and spare?|Bowling|Archery|Curling|Croquet|In ten-pin bowling a strike knocks down all pins with the first ball and a spare with two balls.
civics|Parliament|medium|How many members can the President nominate to the Rajya Sabha?|Twelve|Two|Ten|Fifteen|The President nominates up to twelve members to the Rajya Sabha for special knowledge.
civics|Elections|easy|What is the minimum voting age in India?|18 years|21 years|16 years|20 years|Citizens of India can vote from the age of 18.
civics|National symbols|medium|Which is the national emblem of India?|The Lion Capital of Ashoka|The Ashoka Chakra|The Garuda Pillar|The Peacock Throne|The Lion Capital of Ashoka at Sarnath is the national emblem of India.
civics|Constitution|easy|What is the term of office of the President of India?|Five years|Four years|Six years|Three years|The President of India holds office for a term of five years.
civics|Constitution|medium|How does the Preamble describe India?|A sovereign socialist secular democratic republic|A monarchy|A unitary autocracy|A confederation|The Preamble declares India to be a sovereign, socialist, secular, democratic republic.
civics|Rights|hard|Which article of the Indian Constitution guarantees equality before the law?|Article 14|Article 19|Article 21|Article 32|Article 14 guarantees equality before the law and equal protection of the laws.
civics|Constitution|hard|How many Fundamental Duties are listed in the Indian Constitution?|Eleven|Ten|Nine|Twelve|Ten Fundamental Duties were added in 1976 and an eleventh was added in 2002.
civics|Judiciary|medium|What is the main role of the Supreme Court of India?|Interpreting the Constitution and protecting fundamental rights|Making laws|Collecting taxes|Conducting elections|The Supreme Court is the guardian of the Constitution and of fundamental rights.
civics|Constitution|hard|Who administers the oath of office to the President of India?|The Chief Justice of India|The Prime Minister|The Speaker of the Lok Sabha|The Vice President|The Chief Justice of India normally administers the oath to the President.
civics|Local government|easy|What is a Panchayat?|A local self-government body in villages|A national political party|A type of court|A state ministry|Panchayats are elected bodies that govern villages and rural areas.
civics|Elections|easy|What does the Election Commission of India do?|Conducts and supervises elections|Makes laws|Judges criminal cases|Collects taxes|The Election Commission conducts elections to Parliament and state legislatures.
civics|Parliament|easy|How often are Lok Sabha elections normally held?|Every five years|Every four years|Every six years|Every two years|The Lok Sabha is normally elected for a term of five years.
civics|Constitution|hard|Which schedule of the Indian Constitution divides powers between the Union and the States?|Seventh Schedule|Fifth Schedule|Eighth Schedule|Tenth Schedule|The Seventh Schedule contains the Union, State and Concurrent Lists.
civics|Languages|medium|How many languages are listed in the Eighth Schedule of the Indian Constitution?|22|18|24|14|The Eighth Schedule currently lists 22 languages.
civics|Government|easy|Which branch of government interprets the laws?|The judiciary|The legislature|The executive|The civil service|Courts and judges form the judiciary and interpret the law.
civics|Parliament|easy|What is the normal term of office of a member of the Lok Sabha?|Five years|Six years|Four years|Three years|Members of the Lok Sabha are normally elected for five years.
civics|Judiciary|hard|What is a writ?|A formal written order from a court|A type of tax|A parliamentary bill|A national anthem|A writ is a written command issued by a court to protect legal rights.
civics|Democracy|easy|In a democracy, who holds ultimate political power?|The people|The army|One royal family|A single party|In a democracy, the people choose their rulers through elections.
civics|Constitution|medium|What does secular mean in the Indian Constitution?|The state treats all religions equally|The state has one official religion|Religion is banned|Only one religion may be practised|India is a secular republic, which means the state has no official religion and treats all faiths equally.
civics|States|easy|What is the lower house of a state legislature generally called?|Vidhan Sabha|Vidhan Parishad|Rajya Sabha|Lok Adalat|The Vidhan Sabha, or Legislative Assembly, is the lower house of a state legislature.
economics|Macroeconomics|hard|What is stagflation?|High inflation together with slow growth and high unemployment|Falling prices with fast growth|A balanced government budget|A surplus in trade|Stagflation combines rising prices with weak growth and job losses.
economics|Finance|medium|What does FDI stand for in economics?|Foreign Direct Investment|Federal Domestic Income|Foreign Debt Index|Financial Development Institute|FDI is investment by a company in a business located in another country.
economics|Banking|easy|Which is the central bank of India?|Reserve Bank of India|State Bank of India|NABARD|SEBI|The Reserve Bank of India is the country s central bank.
economics|Public finance|hard|What is a fiscal deficit?|Government spending that is more than its revenue in a period|A loss made by a company|A surplus in trade|A bank overdraft|A fiscal deficit occurs when a government spends more than it earns in a given period.
economics|Money|medium|What is the purchasing power of money?|The amount of goods and services money can buy|The colour of a banknote|The interest rate on a loan|The total money printed|Purchasing power shows how much money can actually buy.
economics|Markets|easy|In economics, what does supply mean?|The quantity sellers are willing to offer at a price|The amount of money a buyer has|The total demand in the market|A tax on imports|Supply is the amount of a good or service that sellers are willing to sell at each price.
economics|Markets|hard|What is perfect competition in economics?|A market with many sellers offering similar products|A market with only one seller|A market controlled by the government|A market with no buyers|In perfect competition many sellers offer similar products and no single seller can set the price.
economics|Trade|medium|Which international organisation promotes global trade and settles trade disputes?|World Trade Organization|International Monetary Fund|World Bank|United Nations|The World Trade Organization deals with the rules of trade between countries.
economics|Taxation|medium|What is a direct tax?|A tax paid directly on income or wealth|A tax paid on goods and services|A tax on imports only|A tax paid only by companies|Direct taxes, such as income tax, are paid straight to the government by the person or firm that bears them.
economics|Taxation|easy|What is GST in India?|A tax on goods and services|A type of savings account|A farming support scheme|A stock market index|GST, the Goods and Services Tax, is a tax on the supply of goods and services.
economics|Finance|medium|What is the main role of SEBI in India?|Regulating the securities market|Printing currency|Collecting income tax|Fixing food prices|SEBI is the Securities and Exchange Board of India, which regulates the stock market.
economics|Finance|medium|In finance, what is a stock?|A share of ownership in a company|A loan given to a bank|A type of bank note|A warehouse receipt|A stock represents part ownership of a company.
economics|Macroeconomics|easy|What does recession usually mean?|A period of declining economic activity|A period of rapid growth|A rise in exports|A budget surplus|A recession is a significant decline in economic activity that lasts for some time.
economics|Money|easy|What is the main function of money?|A medium of exchange|A source of food|A tool for farming|A type of energy|Money is accepted as payment for goods and services.
economics|Business costs|medium|Which of these is a fixed cost for a factory?|Rent for the building|Raw materials|Electricity for each unit produced|Packaging for each product|Fixed costs do not change with the number of units produced, such as rent.
economics|National income|medium|What does per capita income mean?|Average income per person|The total income of a country|The income of the richest person|The income of the government|Per capita income is national income divided by the population.
economics|Trade|medium|What is a trade quota?|A limit on the quantity of a good that may be imported|A tax on income|A type of savings bond|A minimum wage rule|A quota restricts how much of a product can be imported.
economics|Basics|easy|What is microeconomics mainly about?|The choices of individuals and firms|National inflation|Global trade agreements|Government budgets|Microeconomics studies the decisions of single consumers, households and firms.
economics|Markets|medium|Which curve shows the inverse relationship between price and quantity demanded?|Demand curve|Supply curve|Production curve|Cost curve|On a demand curve, quantity demanded falls as price rises.
economics|Finance|medium|What is a mutual fund?|A pool of money from many investors managed together|A type of bank account|A government bond|A kind of insurance|A mutual fund collects money from many investors and invests it according to a stated goal.
music|Elements|medium|What does dynamics refer to in music?|The loudness or softness of sound|The speed of the beat|The length of the song|The number of instruments|Dynamics are the variations in loudness in a piece of music.
music|Dynamics|easy|What does forte mean in music?|Loud|Soft|Fast|Slow|Forte is an Italian musical term that means loud.
music|Notation|medium|Which clef is also called the G clef?|Treble clef|Bass clef|Alto clef|Tenor clef|The treble clef marks the second line of the staff as G.
music|Scales|medium|How many semitones or notes are in a chromatic scale within one octave?|Twelve|Seven|Five|Ten|A chromatic scale moves in semitones and has twelve notes in an octave.
music|Elements|easy|What does tempo mean in music?|The speed of the beat|The loudness of sound|The length of a note|The key of a song|Tempo is the speed at which music is played.
music|Intervals|hard|What is unison in music?|Two performers playing or singing the same note at the same pitch|A chord with three notes|A fast tempo|A kind of rest|Unison means two or more voices or instruments sounding the same pitch together.
music|Traditions|medium|Which Indian classical music tradition is mainly associated with North India?|Hindustani music|Carnatic music|Ghilli music|Calypso music|Hindustani classical music developed in northern India.
music|Indian music|hard|What is a gharana in Hindustani music?|A family tradition or style of music|A type of drum|A concert hall|A scale|A gharana is a school or lineage of musicians with its own style.
music|Indian music|hard|What does the term sur mean in Indian music?|Musical pitch or note|A rhythmic cycle|A fast tempo|A song lyric|In Indian music sur refers to pitch or the note being sung or played.
music|Styles|medium|What does a cappella mean?|Singing without instrumental accompaniment|Singing very loudly|Singing with only a choir|Singing in a foreign language|A cappella means singing without any instruments playing along.
`;
