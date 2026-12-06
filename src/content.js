import { EXPANSION_ROWS, MIGRATION_010_ROWS, MIGRATION_011_ROWS, MIGRATION_015_ROWS, CATEGORY_SOURCES } from './expansion-questions.js';
import { MIGRATION_016_ROWS } from './questions-016.js';
import { TE_ROWS } from './questions-te.js';
import { EXTRA_ROWS } from './questions-extra.js';

// The original 73-question pack remains in its historical order so its stable IDs do not change.
const starterRows = [
['animals','Mammals','easy','Which animal is the largest living land mammal?','African elephant','Giraffe','Hippopotamus','White rhinoceros','The African savanna elephant is the largest living land mammal.'],
['animals','Mammals','easy','Which mammal lays eggs?','Platypus','Dolphin','Bat','Koala','The platypus is one of the egg-laying mammals called monotremes.'],
['animals','Mammals','medium','What is a group of lions commonly called?','A pride','A herd','A pack','A colony','A group of lions is commonly called a pride.'],
['animals','Adaptations','medium','What is the primary purpose of a camel’s hump?','To store fat','To store water','To keep its brain cool','To hold food for its young','A camel’s hump stores fat, which can be used for energy.'],
['animals','Animal behavior','medium','Which animal is known to use echolocation to navigate?','Bat','Rabbit','Horse','Panda','Many bats use returning echoes from calls to locate objects and prey.'],
['animals','Reptiles','easy','Which of these is an amphibian rather than a reptile?','Frog','Lizard','Turtle','Snake','Frogs are amphibians; lizards, turtles, and snakes are reptiles.'],
['animals','Habitats','easy','Where do polar bears live in the wild?','The Arctic','Antarctica','The Sahara','The Amazon basin','Polar bears live in the Arctic, not Antarctica.'],
['animals','Insects','medium','How many legs does an adult insect have?','Six','Four','Eight','Ten','Adult insects have three pairs of legs.'],
['animals','Fish','medium','Which fish is famous for swimming upstream to spawn?','Salmon','Clownfish','Seahorse','Manta ray','Many salmon migrate from the sea into rivers to reproduce.'],
['animals','India','medium','Which large wild cat is native to India and is also the country’s national animal?','Bengal tiger','Asiatic lion','Snow leopard','Clouded leopard','The Bengal tiger is India’s national animal.'],
['birds','Flight','easy','Which bird can fly backwards?','Hummingbird','Peacock','Eagle','Ostrich','Hummingbirds can fly backwards because of the way their wings move.'],
['birds','Flight','easy','Which bird is unable to fly but is an excellent swimmer?','Penguin','Swift','Kingfisher','Albatross','Penguins are flightless birds adapted for swimming.'],
['birds','Habitats','medium','Which bird is known for making its nest by weaving plant fibers?','Weaverbird','Owl','Flamingo','Pelican','Weaverbirds build intricate woven nests from grasses and strips of leaves.'],
['birds','Migration','medium','What is migration in birds?','Seasonal movement between regions','Changing feather color each day','Learning to imitate a sound','Building a nest in a tree','Migration is regular seasonal movement, often linked to food or breeding.'],
['birds','Bird anatomy','easy','What covers a bird’s body and helps with insulation and flight?','Feathers','Scales','Fur','Shell plates','Feathers provide insulation and are essential to flight in flying birds.'],
['birds','India','easy','Which bird is the national bird of India?','Indian peafowl','House sparrow','Rose-ringed parakeet','Sarus crane','The Indian peafowl is India’s national bird.'],
['birds','Behavior','medium','Why do many birds preen their feathers?','To clean and arrange them','To make them grow longer immediately','To change them into scales','To keep eggs warm inside their bodies','Preening cleans and aligns feathers and helps maintain their condition.'],
['nature','Water cycle','easy','What is the process called when liquid water changes into water vapor?','Evaporation','Condensation','Precipitation','Freezing','Evaporation changes liquid water into water vapor.'],
['nature','Plants','easy','Which part of most plants absorbs water from the soil?','Roots','Petals','Fruit','Bark','Roots absorb water and minerals from the soil.'],
['nature','Plants','medium','What gas do green plants take in during photosynthesis?','Carbon dioxide','Oxygen','Nitrogen','Helium','Plants use carbon dioxide, water, and light to make sugars during photosynthesis.'],
['nature','Oceans','easy','Which is the largest ocean on Earth?','Pacific Ocean','Atlantic Ocean','Indian Ocean','Arctic Ocean','The Pacific Ocean is Earth’s largest ocean.'],
['nature','Earth','medium','What is the name for the layer of gases surrounding Earth?','Atmosphere','Lithosphere','Hydrosphere','Mantle','Earth’s atmosphere is the layer of gases held around the planet by gravity.'],
['nature','Weather','easy','What instrument measures air temperature?','Thermometer','Barometer','Rain gauge','Compass','A thermometer measures temperature.'],
['nature','Conservation','medium','What does biodiversity describe?','The variety of living organisms','The depth of a lake','The age of a mountain','The speed of the wind','Biodiversity is the variety of life at genetic, species, and ecosystem levels.'],
['instruments','Strings','easy','Which instrument is usually played with a bow across its strings?','Violin','Flute','Tabla','Trumpet','A violin is a bowed string instrument.'],
['instruments','Wind','easy','Which instrument is played by blowing across a hole near its mouthpiece?','Flute','Drum','Sitar','Piano','A flute produces sound when air is directed across an opening.'],
['instruments','Indian instruments','medium','Which Indian percussion instrument is commonly played as a pair of hand drums?','Tabla','Veena','Sitar','Bansuri','The tabla consists of two hand drums played together.'],
['instruments','Strings','easy','Which instrument has a keyboard and strings struck by hammers when keys are pressed?','Piano','Harp','Cello','Clarinet','A piano’s keys trigger hammers that strike strings.'],
['instruments','Indian instruments','medium','Which instrument is a long-necked plucked string instrument strongly associated with Hindustani classical music?','Sitar','Mridangam','Shehnai','Dhol','The sitar is a plucked string instrument used in Hindustani classical music.'],
['instruments','Families','easy','A trumpet belongs to which instrument family?','Brass','Woodwind','String','Keyboard','The trumpet is a brass instrument.'],
['science','Biology','easy','What is the basic structural unit of living organisms?','Cell','Atom','Organ','Tissue','The cell is the basic structural and functional unit of living organisms.'],
['science','Physics','easy','What force pulls objects toward Earth?','Gravity','Friction','Magnetism','Buoyancy','Gravity attracts masses toward one another; Earth’s gravity pulls objects toward its center.'],
['science','Chemistry','easy','What is the chemical symbol for oxygen?','O','Ox','Og','On','The chemical symbol for oxygen is O.'],
['science','Biology','medium','Which organ pumps blood around the human body?','Heart','Liver','Lung','Kidney','The heart pumps blood through the circulatory system.'],
['science','Space','easy','Which planet is known for its prominent ring system?','Saturn','Mercury','Mars','Venus','Saturn has a prominent system of rings made mostly of ice and rock.'],
['science','Physics','medium','What is the SI unit of electric current?','Ampere','Volt','Watt','Ohm','The ampere is the SI base unit of electric current.'],
['science','Chemistry','medium','A substance with a pH below 7 is generally described as what?','Acidic','Basic','Neutral','Metallic','On the common pH scale, values below 7 are acidic.'],
['science','Biology','easy','Which gas do humans need to breathe for cellular respiration?','Oxygen','Carbon dioxide','Methane','Hydrogen','Human cells use oxygen in aerobic respiration.'],
['geography','World','easy','Which continent contains the greatest land area?','Asia','Africa','Europe','South America','Asia is the largest continent by land area.'],
['geography','Capitals','easy','What is the capital of Japan?','Tokyo','Kyoto','Osaka','Sapporo','Tokyo is Japan’s capital.'],
['geography','India','easy','Which Indian city is the capital of Telangana?','Hyderabad','Warangal','Karimnagar','Nizamabad','Hyderabad is the capital of Telangana.'],
['geography','Rivers','medium','Which river flows through Egypt and empties into the Mediterranean Sea?','Nile','Congo','Zambezi','Niger','The Nile flows north through Egypt and reaches the Mediterranean.'],
['geography','Oceans','easy','Which ocean lies between Africa, Asia, and Australia?','Indian Ocean','Atlantic Ocean','Arctic Ocean','Southern Ocean','The Indian Ocean is bordered by Africa, Asia, and Australia.'],
['india','Civics','easy','On which date did the Constitution of India come into effect?','26 January 1950','15 August 1947','26 November 1949','2 October 1950','The Constitution came into effect on 26 January 1950, celebrated as Republic Day.'],
['india','Geography','medium','Which is the largest Indian state by area?','Rajasthan','Madhya Pradesh','Maharashtra','Uttar Pradesh','Rajasthan is the largest Indian state by area.'],
['india','Culture','easy','Which language is primarily written using the Telugu script?','Telugu','Gujarati','Bengali','Punjabi','The Telugu script is used to write the Telugu language.'],
['india','Geography','medium','Which river is often called the Dakshin Ganga?','Godavari','Krishna','Kaveri','Narmada','The Godavari is often called the Dakshin Ganga, or Ganga of the south.'],
['history','World','easy','In which year did the Second World War end?','1945','1939','1944','1947','World War II ended in 1945.'],
['history','India','easy','Who chaired the Drafting Committee of the Constituent Assembly of India?','B. R. Ambedkar','Rajendra Prasad','Jawaharlal Nehru','Vallabhbhai Patel','B. R. Ambedkar chaired the Constitution’s Drafting Committee.'],
['technology','Computers','easy','What does CPU stand for?','Central Processing Unit','Computer Program Utility','Central Power User','Core Peripheral Unit','CPU stands for Central Processing Unit.'],
['technology','Internet','easy','What does URL identify?','The address of a resource on the web','A computer’s battery type','A kind of keyboard','A wireless password','A URL is the address used to locate a resource on the internet.'],
['sports','Rules','easy','How many players from one cricket team are on the field while it bowls?','Eleven','Nine','Ten','Twelve','A cricket team has eleven players; all are involved in the fielding side.'],
['sports','Equipment','easy','Which sport uses a shuttlecock?','Badminton','Tennis','Table tennis','Squash','Badminton is played with a shuttlecock.'],
['civics','Government','easy','In India, which institution is the lower house of Parliament?','Lok Sabha','Rajya Sabha','Supreme Court','Election Commission','The Lok Sabha is the lower house of India’s Parliament.'],
['economics','Basics','easy','In economics, what does demand describe?','Willingness and ability to buy a good or service','The total number of factories','The amount of tax collected','The money a bank prints','Demand relates to consumers’ willingness and ability to purchase at different prices.'],
['music','Basics','easy','What is the regular pulse that helps organize music called?','Beat','Timbre','Pitch','Harmony','A beat is the regular pulse underlying a piece of music.'],
['music','Basics','medium','What does tempo describe in music?','The speed of the beat','The loudness of every note','The instrument’s material','The number of verses','Tempo is the speed or pace of the beat.'],
['abbreviations','Technology','easy','What is the full form of CPU?','Central Processing Unit','Central Program Utility','Computer Power Unit','Core Processing User','CPU means Central Processing Unit.'],
['abbreviations','Internet','easy','What is the full form of URL?','Uniform Resource Locator','Universal Reference Link','Unified Routing Language','User Resource List','URL means Uniform Resource Locator.'],
['abbreviations','Science','easy','What is the full form of DNA?','Deoxyribonucleic acid','Dynamic nitrogen atom','Dual nucleic arrangement','Deoxygenated natural acid','DNA stands for deoxyribonucleic acid.'],
['abbreviations','India','easy','What is the full form of ISRO?','Indian Space Research Organisation','Indian Satellite Research Office','Institute for Space Research Operations','International Space Research Organisation','ISRO stands for Indian Space Research Organisation.'],
['abbreviations','Education','easy','What is the full form of UNESCO?','United Nations Educational, Scientific and Cultural Organization','United Nations Emergency Security Council Office','Universal Network for Science and Culture','United Nations Environment and Social Cooperation Office','UNESCO is the United Nations Educational, Scientific and Cultural Organization.'],
['vocabulary','Basic','easy','What does “concise” mean?','Brief but clear','Loud and forceful','Difficult to understand','Unusually cheerful','Concise writing expresses an idea clearly in few words.'],
['vocabulary','Intermediate','medium','Which word is closest in meaning to “reluctant”?','Unwilling','Eager','Careless','Certain','Reluctant means unwilling or hesitant to do something.'],
['vocabulary','Intermediate','medium','Choose the antonym of “scarce.”','Abundant','Rare','Limited','Insufficient','Abundant means plentiful, the opposite of scarce.'],
['vocabulary','Advanced','hard','In the sentence “The evidence was compelling,” what does “compelling” mean?','Convincing','Confusing','Incomplete','Ordinary','Compelling evidence is persuasive or convincing.'],
['vocabulary','Spelling','easy','Which is the correctly spelled word?','Necessary','Neccessary','Necesary','Necessery','Necessary is spelled N-E-C-E-S-S-A-R-Y.'],
['braille','Letters','easy','Which letter is represented by Braille dots 1 and 4?','C','M','D','I','In uncontracted English Braille, dots 1 and 4 represent the letter C.'],
['braille','Letters','easy','Which dots represent the Braille letter A?','Dot 1','Dots 1 and 2','Dots 2 and 4','Dots 1 and 5','The Braille letter A is dot 1.'],
['braille','Letters','medium','Which Braille letter uses dots 1, 2, and 4?','F','E','G','J','The standard uncontracted English Braille letter F uses dots 1, 2, and 4.'],
['braille','Letters','medium','Which letter is represented by dots 1, 2, 5, and 6?','G','Q','R','Y','The standard Braille pattern for G is dots 1, 2, 5, and 6.'],
['braille','Letters','hard','Which Braille letter uses dots 2, 4, and 5?','J','N','S','W','The standard Braille pattern for J is dots 2, 4, and 5.'],
['braille','Letters','easy','Which dots represent the letter C?','Dots 1 and 4','Dots 1 and 3','Dots 2 and 4','Dots 1, 2, and 4','The uncontracted Braille letter C is dots 1 and 4.'],
];
export const STARTER_QUESTION_COUNT = starterRows.length;
// Migration 009 rows (bq-en-0415..0666) are followed by Migration 010 rows (bq-en-0667..0866); IDs stay sequential and stable.
export const MIGRATION_009_COUNT = EXPANSION_ROWS.length;
export const MIGRATION_010_COUNT = MIGRATION_010_ROWS.length;
// Migration 011 rows follow as bq-en-0867..1066.
export const MIGRATION_011_COUNT = MIGRATION_011_ROWS.length;
// Migration 015 rows follow as bq-en-1067..1166 (Medical, Math, Physics, Chemistry, Biology).
export const MIGRATION_015_COUNT = MIGRATION_015_ROWS.length;
// Migration 016 rows follow as bq-en-1167..1416 (10 in each of the 25 categories).
export const MIGRATION_016_COUNT = MIGRATION_016_ROWS.length;
// Bilingual expansion pack (bq-en-1417 onwards). Each fact is authored once and emitted twice, so a
// question can never exist in English only. Appended last so every historical ID above stays fixed.
export const EXTRA_QUESTION_COUNT = EXTRA_ROWS.length;
const EXTRA_EN_ROWS = EXTRA_ROWS.map(r=>r.en);
const EXTRA_TE_ROWS = EXTRA_ROWS.map(r=>r.te);
const rows = [...starterRows, ...EXPANSION_ROWS, ...MIGRATION_010_ROWS, ...MIGRATION_011_ROWS, ...MIGRATION_015_ROWS, ...MIGRATION_016_ROWS, ...EXTRA_EN_ROWS];
const CATEGORIES = [
  ['animals','Animals','Wildlife and animal life'],['birds','Birds','Flight, habitats, and species'],['nature','Nature','Living systems and our planet'],['instruments','Musical instruments','Sounds, families, and traditions'],['science','Science','Physics, chemistry, biology, and space'],['geography','Geography','Places, landforms, and rivers'],['india','India','People, places, and civic life'],['history','History','Events, people, and the past'],['technology','Technology','Computers and the connected world'],['sports','Sports','Rules, play, and equipment'],['civics','Civics','Institutions and public life'],['economics','Economics','Choices, markets, and money'],['music','Music','Rhythm, sound, and ideas'],['abbreviations','Abbreviations','Decode the short form'],['vocabulary','Vocabulary','Meaning, usage, and spelling'],['braille','Braille','Read six-dot patterns'],['management','Management','Planning, teams, quality, and leadership'],['business','Business','Customers, operations, strategy, and enterprise'],['accounting','Accounting','Records, statements, and financial concepts'],['commerce','Commerce','Trade, payments, logistics, and retail'],['medical','Medical','Body, health, and medicine'],['math','Math','Numbers, shapes, and algebra'],['physics','Physics','Forces, energy, light, and electricity'],['chemistry','Chemistry','Elements, compounds, and reactions'],['biology','Biology','Cells, plants, genetics, and ecosystems']
].map(([id,name,description])=>({id,name,description,count:rows.filter(r=>r[0]===id).length}));
export const QUESTION_BANK = rows.map((r,i)=>({id:`bq-en-${String(i<starterRows.length?i+1:415+(i-starterRows.length)).padStart(4,'0')}`,category:r[0],subcategory:r[1],difficulty:r[2],mode:'classic',question:r[3],answers:r.slice(4,8),correctAnswer:r[4],explanation:r[8],xp:10,coins:2,tags:[r[1].toLowerCase()],language:'en',active:true,sourceNote:i<starterRows.length?'Initial authored content; editorial review recommended':CATEGORY_SOURCES[r[0]]}));
// Telugu pack: same shape as the English rows, but every prompt, choice and explanation is Telugu.
// IDs are bq-te-#### so they never collide with English IDs, and the English bank keeps its
// historical size and IDs. A Telugu round draws only from this bank, so nothing switches language mid-round.
export const TELUGU_QUESTION_BANK = [...TE_ROWS, ...EXTRA_TE_ROWS].map((r,i)=>({id:`bq-te-${String(i+1).padStart(4,'0')}`,category:r[0],subcategory:r[1],difficulty:r[2],mode:'classic',question:r[3],answers:r.slice(4,8),correctAnswer:r[4],explanation:r[8],xp:10,coins:2,tags:[r[1]],language:'te',active:true,sourceNote:'Telugu question pack authored for Blind Quiz'}));
export const TELUGU_QUESTION_COUNT = TELUGU_QUESTION_BANK.length;
// Every category keeps at least one Telugu question so a Telugu round is never empty.
export const CATEGORY_LIST_TE = CATEGORIES.map(c=>({...c,count:TELUGU_QUESTION_BANK.filter(q=>q.category===c.id).length})).filter(c=>c.count>0);
/** The bank for an interface language: Telugu players get the Telugu pack, everyone else the English pack. */
export function questionBankFor(language){return language==='te'&&TELUGU_QUESTION_BANK.length?TELUGU_QUESTION_BANK:QUESTION_BANK}
/** Categories that have questions in the given language. */
export function categoryListFor(language){return language==='te'&&TELUGU_QUESTION_BANK.length?CATEGORY_LIST_TE:CATEGORIES}
export const CATEGORY_LIST = CATEGORIES;
export const DIFFICULTIES = ['easy','medium','hard','expert'];
export function validateQuestionBank(bank=QUESTION_BANK){
 const ids=new Set(),prompts=new Set();const errors=[];const cats=new Set(CATEGORIES.map(c=>c.id));const modes=new Set(['classic']);
 bank.forEach((q,i)=>{if(!q.id||ids.has(q.id))errors.push(`row ${i+1}: missing/duplicate id`);ids.add(q.id);if(!cats.has(q.category))errors.push(`${q.id}: invalid category`);if(!DIFFICULTIES.includes(q.difficulty))errors.push(`${q.id}: invalid difficulty`);if(!modes.has(q.mode))errors.push(`${q.id}: invalid game mode`);const prompt=typeof q.question==='string'?q.question.trim():'';if(!prompt)errors.push(`${q.id}: empty prompt`);const promptKey=`${q.category}:${prompt.toLocaleLowerCase('en-US')}`;if(prompts.has(promptKey))errors.push(`${q.id}: duplicate prompt`);prompts.add(promptKey);if(!Array.isArray(q.answers)||q.answers.length!==4)errors.push(`${q.id}: expected four answers`);if(Array.isArray(q.answers)&&new Set(q.answers).size!==q.answers.length)errors.push(`${q.id}: duplicate answers`);if(Array.isArray(q.answers)&&q.answers.some(a=>typeof a!=='string'||!a.trim()))errors.push(`${q.id}: empty answer choice`);if(!Array.isArray(q.answers)||!q.answers.includes(q.correctAnswer))errors.push(`${q.id}: correct answer missing from choices`);if(!q.explanation?.trim())errors.push(`${q.id}: missing explanation`);if(!Number.isInteger(q.xp)||q.xp<0||!Number.isInteger(q.coins)||q.coins<0)errors.push(`${q.id}: invalid reward data`);});return errors;
}
