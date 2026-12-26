/* ---------- everything the site says. Own words only; checked against the pages in SRC ----------
   g = group, i = icon, lv = the film that first spoils it, b = in the novels, f = in the films */
const GR={at:['House Atreides','#1f6a70','wave'],fr:['Fremen','#1c62c4','drop'],hk:['House Harkonnen','#b3431a','cog'],em:['The Emperor’s house','#a87a12','crown'],bg:['Bene Gesserit','#6a4a9c','eye'],gu:['Spacing Guild','#b8621a','star'],tl:['Tleilaxu','#5d6573','mask']};
const WHO={
 paul:{n:'Paul',r:'The Duke’s son',g:'at',i:'wave',lv:1,by:'Timothée Chalamet',a:'Fifteen at the start of the novel. He sees pieces of the future, and he is afraid of the one where a holy war is fought in his name.',b:'The Fremen name him Muad’Dib, after the desert mouse. He becomes Emperor, and by the second novel he is trapped by his own legend.',f:'The films follow the same rise, but they show more clearly that his win is also a disaster.'},
 leto:{n:'Duke Leto',r:'Ruler of Caladan',g:'at',i:'crown',lv:1,by:'Oscar Isaac',a:'Paul’s father. A fair leader, and so popular that the Emperor sees him as a threat.',b:'He knows Arrakis is a trap before he leaves home, and goes with a plan.',f:'He suspects danger, but the trap closes faster than he expects.'},
 jessica:{n:'Lady Jessica',r:'Paul’s mother',g:'bg',i:'eye',lv:1,by:'Rebecca Ferguson',a:'Trained by the Bene Gesserit. They ordered her to have a daughter. She had Paul instead.',b:'She grows wary of the myth around her son. She isn’t in the second novel.',f:'In Part Two she spreads the myth herself. Part Three brings her back briefly.'},
 duncan:{n:'Duncan Idaho',r:'Swordmaster',g:'at',i:'sword',lv:1,by:'Jason Momoa',a:'Paul’s friend, and the first Atreides to live among the Fremen.',b:'He dies holding off soldiers so that Paul and Jessica can escape.',f:'The same, with more time given to his friendship with Paul.'},
 gurney:{n:'Gurney Halleck',r:'Weapons teacher',g:'at',i:'sword',lv:1,by:'Josh Brolin',a:'A fighter who also plays music. He trains Paul to use a blade.',b:'He survives with smugglers and wrongly blames Jessica for the betrayal.',f:'He survives with smugglers too, but never turns on Jessica. In Part Two he kills Rabban.'},
 hawat:{n:'Thufir Hawat',r:'Mentat, a human computer',g:'at',i:'brain',lv:1,by:'Stephen McKinley Henderson',a:'Thinking machines are banned, so people like him are trained to calculate.',b:'The Harkonnens capture him and use him. He dies rather than harm Paul.',f:'After the attack he is simply gone. His Part Two scenes were cut.'},
 yueh:{n:'Dr Yueh',r:'The family doctor',g:'at',i:'cross',lv:1,by:'Chang Chen',a:'His training is meant to make it impossible for him to hurt a patient.',b:'We learn early that he is the traitor. The tension is in waiting.',f:'It comes as a surprise on the night of the attack.'},
 mohiam:{n:'Reverend Mother Mohiam',r:'The Emperor’s truth-teller',g:'bg',i:'eye',lv:1,by:'Charlotte Rampling',a:'She tests Paul with a box of pain and a poisoned needle.',b:'She joins the plot in the second novel. Alia has her executed at the end, against Paul’s wish.',f:'In Part Three she joins the plot too. Alia kills her when it comes out.'},
 baron:{n:'Baron Harkonnen',r:'Ruler of Giedi Prime',g:'hk',i:'cog',lv:1,by:'Stellan Skarsgård',a:'Rich, cruel and patient. He ran Arrakis for its spice and wants it back.',b:'Paul’s little sister Alia kills him.',f:'Alia isn’t born yet, so Paul kills him.'},
 rabban:{n:'Rabban',r:'The Baron’s nephew',g:'hk',i:'cog',lv:1,by:'Dave Bautista',a:'Put in charge of Arrakis to squeeze it dry.',b:'He dies in the battle, off the page.',f:'Gurney kills him.'},
 piter:{n:'Piter de Vries',r:'The Baron’s Mentat',g:'hk',i:'brain',lv:1,by:'David Dastmalchian',a:'He plans the attack on the Atreides.',b:'The poison gas meant for the Baron kills him.',f:'The same.'},
 stilgar:{n:'Stilgar',r:'Leader of Sietch Tabr',g:'fr',i:'drop',lv:1,by:'Javier Bardem',a:'A Fremen naib, the leader of his home. He takes Paul and Jessica in.',b:'A careful, practical leader who comes to believe slowly.',f:'He believes early and strongly, sometimes for laughs, until it stops being funny.'},
 chani:{n:'Chani',r:'Fremen fighter',g:'fr',i:'drop',lv:1,by:'Zendaya',a:'She teaches Paul the desert, and they fall in love.',b:'She believes in Paul and stays at his side to the end.',f:'She doubts the prophecy and leaves him. In Part Three she leads the rebels as the Sand Spider.'},
 kynes:{n:'Liet Kynes',r:'Planet scientist',g:'fr',i:'leaf',lv:1,by:'Sharon Duncan-Brewster',a:'The Emperor’s expert on Arrakis, and secretly a leader of the Fremen dream to make it green.',b:'A man, and Chani’s father. The desert kills him.',f:'A woman. She calls a worm on herself and the soldiers who caught her.'},
 jamis:{n:'Jamis',r:'Fremen fighter',g:'fr',i:'sword',lv:1,by:'Babs Olusanmokun',a:'He challenges Paul. It is the first time Paul kills anyone.',b:'Paul then has to take in his widow, Harah.',f:'Harah doesn’t appear. Jamis stays in Paul’s visions as a guide.'},
 alia:{n:'Alia',r:'Paul’s sister',g:'at',i:'eye',lv:2,by:'Anya Taylor-Joy',a:'Her mother took the Water of Life while pregnant, so Alia woke up with the memories of generations before she was born.',b:'Born during the war. At about two she talks like an adult and kills the Baron.',f:'Unborn all through Part Two. Grown up in Part Three, where she rules for Paul.'},
 harah:{n:'Harah',r:'Jamis’s widow',g:'fr',i:'drop',lv:2,nov:1,a:'She keeps Paul’s home and protects little Alia.',b:'Only in the novel.',f:'Not in the films.'},
 shish:{n:'Shishakli',r:'Chani’s friend',g:'fr',i:'sword',lv:2,by:'Souheila Yacoub',a:'A northern Fremen who laughs at the prophecy.',b:'A man with a very small part, on the day Paul rides.',f:'A much bigger part. Feyd-Rautha kills her at the sietch.'},
 feyd:{n:'Feyd-Rautha',r:'The Baron’s heir',g:'hk',i:'sword',lv:2,by:'Austin Butler',a:'Paul’s dark mirror: also a result of the Bene Gesserit breeding plan.',b:'A dark-haired youth who cheats in his fights.',f:'Colder and more dangerous, and he respects a good fight.'},
 shaddam:{n:'Shaddam IV',r:'The Emperor',g:'em',i:'crown',lv:2,by:'Christopher Walken',a:'He lent his own soldiers to destroy the Atreides.',b:'Paul makes him give up the throne.',f:'The same.'},
 irulan:{n:'Princess Irulan',r:'The Emperor’s daughter',g:'em',i:'book',lv:2,by:'Florence Pugh',a:'She writes the history of all this. Paul marries her for the throne, not for love.',b:'Quotes from her books open the chapters. Later she secretly keeps Chani from having children, then changes sides.',f:'She joins the plot in Part Three because she wants the war to stop. Her voice ends the film.'},
 margot:{n:'Lady Fenring',r:'Bene Gesserit agent',g:'bg',i:'eye',lv:2,by:'Léa Seydoux',a:'Sent to test Feyd-Rautha and keep his bloodline.',b:'She works with her husband, Count Fenring.',f:'She works alone. The Count was cut.'},
 fenring:{n:'Count Fenring',r:'The Emperor’s friend',g:'em',i:'sword',lv:2,nov:1,a:'A deadly man who was almost what Paul became.',b:'At the end he is asked to kill Paul, and says no.',f:'Not in the films.'},
 hayt:{n:'Hayt',r:'Made from Duncan Idaho',g:'tl',i:'mask',lv:3,by:'Jason Momoa',a:'A ghola: a new body grown from a dead man, with metal eyes in the novel. A gift, and a trap.',b:'He is set to kill Paul. When Chani dies he fights the order, and all of Duncan comes back.',f:'He gets one flash of memory. He never turns on Paul, and never fully becomes Duncan.'},
 scytale:{n:'Scytale',r:'Face Dancer',g:'tl',i:'mask',lv:3,by:'Robert Pattinson',a:'He can wear anyone’s face.',b:'He threatens Paul’s newborn twins. Blind Paul kills him by seeing through his baby son’s eyes.',f:'He kills Chani while wearing Paul’s face. Paul kills him.'},
 edric:{n:'The Navigator',r:'Pilot of the Guild',g:'gu',i:'star',lv:3,a:'He lives in spice gas and sees the future too, so Paul can’t see anyone near him.',b:'Named Edric. Executed at the end.',f:'He comes to steal a worm. Alia kills him.'},
 farok:{n:'Farok',r:'Old soldier',g:'fr',i:'drop',lv:3,by:'Isaach de Bankolé',a:'He fought Paul’s war on other worlds and came home without his faith.',b:'He is part of the plot, and Scytale kills him.',f:'He shelters blinded soldiers. Scytale kills him to bait a trap.'},
 bijaz:{n:'Bijaz',r:'Tleilaxu agent',g:'tl',i:'mask',lv:3,nov:1,a:'A small man who hides a trigger in his words.',b:'He plants the order that should make Hayt kill Paul.',f:'Not mentioned in the write-ups used for this site.'},
 twins:{n:'Leto and Ghanima',r:'Paul and Chani’s twins',g:'at',i:'wave',lv:3,by:'Nakoa-Wolf Momoa and Ida Brooke',a:'The children the whole story bends around.',b:'Born on the last pages. Chani dies having them. They are born awake, like Alia.',f:'Already teenagers, raised as Fremen. They don’t know who their father is.'}};
const NAMES=Object.keys(WHO);

/* the ten places. film = which film, sp = spoiler level */
const PLACES=[
 {id:'caladan',n:'Caladan',t:'The sea world',film:1,sp:1,c:'#1f757c',d:'Meet the family, and put your hand in the box.'},
 {id:'spice',n:'The spice field',t:'Why everyone wants Arrakis',film:1,sp:1,c:'#b9500f',d:'Gather spice. Then save the crew from the worm.'},
 {id:'night',n:'Arrakeen',t:'The night of the betrayal',film:1,sp:1,c:'#8a3fae',d:'Find out who opened the door.'},
 {id:'sand',n:'The open sand',t:'How to cross the desert alive',film:1,sp:1,c:'#a5661c',d:'Walk without rhythm. Fight Jamis.'},
 {id:'sietch',n:'Sietch Tabr',t:'A Fremen home',film:2,sp:2,c:'#1c62c4',d:'Put on a stillsuit. See who the Fremen are.'},
 {id:'ride',n:'The great ride',t:'Paul calls a worm',film:2,sp:2,c:'#96610f',d:'Plant the thumper, hook on, and steer.'},
 {id:'giedi',n:'Giedi Prime',t:'The Harkonnen world',film:2,sp:2,c:'#b3431a',d:'Untangle the family secret.'},
 {id:'throne',n:'The throne',t:'The battle for Arrakis',film:2,sp:2,c:'#a87a12',d:'Break the wall, ride in, and duel.'},
 {id:'emperor',n:'The Emperor’s city',t:'Years later',film:3,sp:3,c:'#6a4a9c',d:'Catch the man who wears other faces.'},
 {id:'last',n:'The last walk',t:'How it ends',film:3,sp:3,c:'#2a6ca8',d:'Stop the worm thieves. Walk blind.'}];
const FILMS={1:['Dune','2021','The first half of the novel Dune'],2:['Dune: Part Two','2024','The second half of the novel Dune'],3:['Dune: Part Three','2026','Loosely, the novel Dune Messiah']};

/* novel beside film. w = why it matters */
const DIFF=[
 {f:1,t:'Does the Duke know it’s a trap?',b:'Yes. He goes to Arrakis with his eyes open and a plan.',m:'He suspects, but he thinks he has more time.'},
 {f:1,t:'The traitor',b:'You are told early. The Baron also makes everyone suspect Jessica.',m:'You find out on the night. Nobody suspects Jessica.'},
 {f:1,t:'The dinner party',b:'A long, tense dinner shows who holds power in Arrakeen.',m:'Cut.'},
 {f:1,t:'Liet Kynes',b:'A man, and Chani’s father. Left in the desert to die.',m:'A woman. Stabbed by soldiers, she calls a worm to take them all.'},
 {f:1,t:'The Duke’s last breath',b:'His poison gas misses the Baron.',m:'It hurts the Baron badly, but he lives.'},
 {f:1,t:'Who tells the story',b:'Quotes from Princess Irulan’s history books open the chapters.',m:'Chani’s voice opens the film.'},
 {f:2,t:'How long Paul is with the Fremen',b:'More than two years.',m:'A few months. Jessica is still pregnant at the end.'},
 {f:2,t:'Alia',b:'Born, and about two years old at the end.',m:'Not born yet. She talks to her mother from the womb.'},
 {f:2,t:'Who kills the Baron',b:'Alia, with a poisoned needle.',m:'Paul, with a knife.'},
 {f:2,t:'Chani and the prophecy',b:'She believes in Paul.',m:'She never does. She sees it as a story planted to control her people.'},
 {f:2,t:'Paul and Chani’s first son',b:'A baby named Leto, killed in a raid.',m:'He doesn’t exist.'},
 {f:2,t:'North and south',b:'The Fremen are one people.',m:'The south is full of believers. The north has doubts.'},
 {f:2,t:'Paul’s threat',b:'He can destroy the spice for ever with the Water of Life.',m:'He aims his family’s atomic weapons at the spice fields.'},
 {f:2,t:'The ending',b:'Paul marries Irulan. Chani stays as the one he loves.',m:'Chani walks out and rides away on a worm.'},
 {f:3,t:'How much time has passed',b:'12 years.',m:'About 19 years, in most write-ups.'},
 {f:3,t:'Where Chani is',b:'At Paul’s side.',m:'In the desert, leading rebels against him.'},
 {f:3,t:'The twins',b:'Born at the end.',m:'Teenagers from the start.'},
 {f:3,t:'How Chani dies',b:'In childbirth. A drug that Irulan secretly gave her had made her weak.',m:'Stabbed by Scytale, who is wearing Paul’s face.'},
 {f:3,t:'Duncan’s memories',b:'They all come back.',m:'One flash. He is still Hayt at the end.'},
 {f:3,t:'The stolen worm',b:'A small thread in the background.',m:'The big action scene of the film.'},
 {f:3,t:'Princess Irulan',b:'She sabotages Chani, then ends up on the twins’ side.',m:'No sabotage. She joins the plot to stop the war.'},
 {f:3,t:'What Paul leaves behind',b:'His sister rules for the babies, and his religion lives on.',m:'He gives Arrakis back to the Fremen before he goes.'}];

const WORLDS=[
 {n:'Caladan',x:16,y:30,r:5.2,c:['#2f8fa0','#1c5a6c'],s:1,k:'sea',t:'Sea, rain and rice fields. Home of the Atreides.',go:'caladan'},
 {n:'Arrakis',x:52,y:56,r:7.4,c:['#e6a45a','#a8602c'],s:1,k:'sand',t:'Also called Dune. Almost no water, and the only place with spice.',go:'sietch'},
 {n:'Giedi Prime',x:83,y:26,r:5.6,c:['#7a4a38','#3a2420'],s:1,k:'band',t:'Factories and dirty air. Home of the Harkonnens.',go:'giedi'},
 {n:'Kaitain',x:47,y:15,r:4.6,c:['#d9b85a','#8a6a2a'],s:1,k:'ring',t:'The Emperor’s capital, full of palaces.'},
 {n:'Salusa Secundus',x:80,y:78,r:4.6,c:['#8a8794','#4a4754'],s:1,k:'crack',t:'A prison world. The Emperor’s soldiers, the Sardaukar, are trained here.'},
 {n:'Wallach IX',x:20,y:76,r:4.4,c:['#8a6ab8','#4a3a70'],s:1,k:'band',t:'Home of the Bene Gesserit. In the third film, the plot against Paul starts here.'},
 {n:'Tleilax',x:93,y:52,r:3.8,c:['#a9aeb8','#5d6573'],s:3,k:'crack',t:'Home of the Tleilaxu, who grow people and make Face Dancers.'}];
const ARR=[
 {n:'Ice cap',x:50,y:9,i:'drop',t:'The only open water on the planet is ice at the poles.'},
 {n:'Arrakeen',x:44,y:27,i:'crown',t:'The capital. It stands on rock, so worms can’t reach it.',go:'night'},
 {n:'Carthag',x:62,y:22,i:'cog',t:'The big city the Harkonnens built.'},
 {n:'Shield Wall',x:30,y:36,i:'rock',t:'A ring of cliffs that keeps storms and worms away from the cities.',go:'throne'},
 {n:'Sietch Tabr',x:68,y:42,i:'drop',t:'Stilgar’s home, hidden in the rock.',go:'sietch'},
 {n:'Spice field',x:28,y:57,i:'spice',t:'Spice forms under the sand and bursts up to the surface.',go:'spice'},
 {n:'Deep desert',x:55,y:74,i:'worm',t:'Worm country. In the films, the southern Fremen live beyond it.',go:'ride'}];
const GROUPS=[
 ['fr','The desert people of Arrakis. They live in hidden homes called sietches, waste no water, and ride the worms that everyone else runs from. Spice turns their eyes blue.'],
 ['at','A noble family from the sea world Caladan. Known for treating people fairly.'],
 ['hk','The Atreides’ old enemy. They ruled Arrakis before them, by fear.'],
 ['em','House Corrino. They rule through a deadly army, the Sardaukar.'],
 ['bg','A sisterhood trained to control body and mind. With the Voice they can make people obey. For generations they have bred families together to make one all-seeing man.'],
 ['gu','They hold all travel between the stars. Their Navigators need spice to find a safe way, so without spice nothing moves.'],
 ['tl','Makers of living things: copies of the dead, called gholas, and Face Dancers who can look like anyone.']];
const WORDS=[['Spice','A drug found only on Arrakis. It lengthens life, opens the mind, and makes star travel possible.'],['Sietch','A Fremen home inside rock.'],['Stillsuit','A suit that catches sweat and breath and turns them back into drinking water.'],['Shai-Hulud','The Fremen name for the great sandworm.'],['Crysknife','A Fremen blade made from a worm’s tooth.'],['Mentat','A person trained to think like a computer.'],['Lisan al-Gaib','The saviour that Fremen legends promise. The Bene Gesserit planted the legend.'],['Kwisatz Haderach','The all-seeing man the Bene Gesserit were trying to breed.'],['Water of Life','A blue poison from a drowned young worm. Those who survive it wake up changed.'],['Ghola','A person regrown from a dead body.']];

const SRC=[
 ['Dune (novel), Wikipedia','https://en.wikipedia.org/wiki/Dune_(novel)','Plot of the first novel, 1965'],
 ['Dune Messiah, Wikipedia','https://en.wikipedia.org/wiki/Dune_Messiah','Plot of the second novel, 1969'],
 ['Dune (2021 film), Wikipedia','https://en.wikipedia.org/wiki/Dune_(2021_film)','Plot and changes, film one'],
 ['Dune: Part Two, Wikipedia','https://en.wikipedia.org/wiki/Dune:_Part_Two','Plot and changes, film two'],
 ['Dune: Part Three, Wikipedia','https://en.wikipedia.org/wiki/Dune:_Part_Three','Cast and release, film three'],
 ['Spoiler Town','https://spoilertown.com/dune-part-three-2026/','Plot of film three'],
 ['Movie Revelations','https://movierevelations.com/dune-part-three-2026/','Plot of film three'],
 ['Gamesurf','https://www.gamesurf.it/en/specials/movie/dune-part-three-ending-explained','Ending of film three, novel beside film'],
 ['Mary & Blake: spoilers','https://maryandblake.com/dune-3-spoilers/','Plot of film three'],
 ['Mary & Blake: book and film','https://maryandblake.com/dune-part-three-vs-dune-messiah-book-differences/','Dune Messiah beside film three'],
 ['Books of Brilliance','https://booksofbrilliance.com/2026/12/19/dune-part-three-vs-dune-messiah/','Dune Messiah beside film three'],
 ['Nacionale','https://www.nacionale.com/en/articles/how-is-dune-part-three-different-from-the-book-dune-messiah-biggest-changes','Dune Messiah beside film three'],
 ['Inverse: Part Three ending','https://www.inverse.com/entertainment/dune-3-ending-explained','Ending of film three'],
 ['Screen Rant: Hayt','https://screenrant.com/dune-part-three-hayt-duncan-idaho-memories-book-change-denis-villeneuve-explained/','What Hayt remembers'],
 ['Den of Geek','https://www.denofgeek.com/movies/dune-what-denis-villeneuve-changed-from-book/','Novel beside film one'],
 ['Screen Rant: 2021 changes','https://screenrant.com/dune-biggest-changes-2021-movie-book/','Novel beside film one'],
 ['CinemaBlend','https://cinemablend.com/movies/dune-standout-differences-between-denis-villeneuve-two-movies-frank-herbert-s-book','Novel beside films one and two'],
 ['Nerdist: changes','https://nerdist.com/article/dune-part-two-biggest-differences-changes-from-the-book/','Novel beside film two'],
 ['SlashFilm','https://www.slashfilm.com/1871491/dune-biggest-changes-books','Novel beside films one and two'],
 ['Inverse: timeline','https://www.inverse.com/entertainment/dune-2-timeline-explained','How much time passes'],
 ['Fremen, Wikipedia','https://en.wikipedia.org/wiki/Fremen','Fremen life, water, stillsuits'],
 ['Arrakis, Wikipedia','https://en.wikipedia.org/wiki/Arrakis','The planet and its places'],
 ['Sandworm, Wikipedia','https://en.wikipedia.org/wiki/Sandworm_(Dune)','Worms, riding, spice'],
 ['Organizations, Wikipedia','https://en.wikipedia.org/wiki/Uxtal','Guild, Mentats, Bene Gesserit'],
 ['Nerdist: glossary','https://nerdist.com/article/dune-glossary-important-terms-to-know/','Words and planets'],
 ['Shmoop: setting','https://www.shmoop.com/study-guides/dune/setting.html','Caladan, Giedi Prime, Salusa Secundus']];
const UNSURE=['How many years film three jumps: most write-ups say 19, one page says 17.','Whose face Scytale wears when he kills Farok: the write-ups disagree.','The maps show who is near whom, not real distances.','What people feel in each scene is a reading of the sources, not a quote.'];

/* icons, drawn for this site */
const IC={wave:'M3 9c3-4 6-4 9 0s6 4 9 0M3 15c3-4 6-4 9 0s6 4 9 0',drop:'M12 3c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11z',cog:'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v4M12 18v4M2 12h4M18 12h4M5 5l3 3M16 16l3 3M19 5l-3 3M8 16l-3 3',crown:'M3 18h18M4 15L3 7l5 4 4-7 4 7 5-4-1 8z',eye:'M2 12c5-8 15-8 20 0-5 8-15 8-20 0zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z',star:'M12 2l2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5z',mask:'M4 5c5-2 11-2 16 0 0 8-2 14-8 16C6 19 4 13 4 5zM7.5 10h3M13.5 10h3M9 15c2 1.5 4 1.5 6 0',sword:'M20 3l-9 11M20 3l-2 6-6 6-3-3 6-6zM7 11l6 6M9 15l-5 5',brain:'M9 4a4 4 0 0 0-4 5 4 4 0 0 0 1 7 3 3 0 0 0 6 2V5a3 3 0 0 0-3-1zM15 4a4 4 0 0 1 4 5 4 4 0 0 1-1 7 3 3 0 0 1-6 2',cross:'M9 3h6v6h6v6h-6v6H9v-6H3V9h6z',leaf:'M5 19C4 9 10 4 20 4c0 10-5 16-15 15zM5 19l8-8',book:'M12 6c-3-2-6-2-9-1v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1zM12 6v14',rock:'M3 19l4-9 4-3 3 4 3-2 4 10z',spice:'M12 3v18M4 7l16 10M20 7L4 17',worm:'M3 17c0-8 7-8 7-2s7 5 7-3a4 4 0 0 1 4-4',hand:'M8 12V6a1.5 1.5 0 0 1 3 0v5V4.5a1.5 1.5 0 0 1 3 0V11V6a1.5 1.5 0 0 1 3 0v8c0 4-2 7-6 7-3 0-4-1-6-5l-2-4c1-1 2-1 3 0z',map:'M9 4L3 6v14l6-2 6 2 6-2V4l-6 2zM9 4v14M15 6v14',people:'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21c0-5 3-7 7-7s7 2 7 7M16 4a4 4 0 0 1 0 7M18 14c3 1 4 3 4 7',split:'M12 3v18M4 6h5M4 10h5M4 14h5M15 6h5M15 10h5M15 14h5',home:'M4 20V11l8-7 8 7v9zM10 20v-6h4v6',list:'M8 6h13M8 12h13M8 18h13M3 6h1M3 12h1M3 18h1',snd:'M4 9v6h4l5 4V5L8 9zM16 9c2 2 2 4 0 6M19 6c3 4 3 8 0 12',mute:'M4 9v6h4l5 4V5L8 9zM17 9l5 6M22 9l-5 6',x:'M5 5l14 14M19 5L5 19',go:'M5 12h14M13 6l6 6-6 6',foot:'M8 4c3 0 3 4 2 7s0 4-2 4-3-3-3-6 1-5 3-5zM16 10c2 0 3 2 3 5s-1 5-3 5-3-1-2-4-1-6 2-6z',info:'M12 11v6M12 7v.5M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z'};
const ICON=k=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${IC[k]||IC.star}"/></svg>`;
