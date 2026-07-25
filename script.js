const rules = [
["Grundregeln",[
"Behandle andere Spieler respektvoll. Beleidigungen, Diskriminierung, Belästigung und absichtliches Stören der Community sind außerhalb des Roleplays nicht erlaubt.",
"Roleplay-Situationen sollen ausgespielt und nicht grundlos abgebrochen werden. Technische Probleme sind dem Support nachvollziehbar mitzuteilen.",
"Bugusing, Exploits, Cheats, Mod-Menüs oder andere unerlaubte Vorteile sind verboten. Gefundene Fehler sollen dem Team gemeldet und nicht ausgenutzt werden.",
"Anweisungen des Serverteams sind zu befolgen. Regelentscheidungen werden nicht während einer laufenden RP-Situation diskutiert.",
"Das Regelwerk kann angepasst werden. Spieler sind dafür verantwortlich, sich über Änderungen zu informieren."
]],
["Roleplay",[
"Handle so, wie dein Charakter in einer glaubwürdigen realen Situation handeln würde, und berücksichtige mögliche Konsequenzen.",
"Value of Life: Das Leben deines Charakters ist wertvoll. Bei einer eindeutigen Bedrohung muss angemessen auf die Gefahr reagiert werden.",
"Fail-RP bezeichnet unrealistisches oder offensichtlich unpassendes Verhalten, das eine RP-Situation zerstört.",
"Power-RP ist verboten. Gib anderen Spielern eine realistische Möglichkeit, auf Handlungen und Situationen zu reagieren.",
"RP-Flucht durch bewusstes Verlassen des Servers oder absichtliches Herbeiführen eines Disconnects ist verboten."
]],
["RDM & VDM",[
"RDM (Random Deathmatch): Spieler ohne nachvollziehbaren RP-Hintergrund anzugreifen oder zu töten ist verboten.",
"VDM (Vehicle Deathmatch): Fahrzeuge dürfen nicht ohne nachvollziehbaren RP-Grund als Waffe gegen Personen eingesetzt werden.",
"Eine Eskalation muss aus der vorherigen RP-Situation nachvollziehbar entstehen. Konflikte sollen nicht nur mit dem Ziel begonnen werden, andere Spieler zu töten."
]],
["Meta & Kommunikation",[
"Metagaming ist verboten: Informationen aus Discord, Streams, Chats oder anderen OOC-Quellen dürfen nicht als Wissen des Charakters verwendet werden.",
"Streamsniping sowie das gezielte Nutzen eines Livestreams zur Ortung oder Informationsbeschaffung ist verboten.",
"OOC-Gespräche sollen laufendes Roleplay nicht stören. Supportfälle werden außerhalb der Situation geklärt.",
"Informationen verschiedener eigener Charaktere dürfen nicht untereinander übertragen werden."
]],
["New Life",[
"Nach dem endgültigen Tod bzw. einer entsprechend beendeten Situation darf dein Charakter nicht unmittelbar zurückkehren, um den gleichen Konflikt fortzuführen.",
"Informationen über den unmittelbaren Ablauf, die dein Charakter aufgrund der Situation nicht mehr glaubwürdig wissen kann, dürfen nicht für Vergeltung genutzt werden.",
"Freunde dürfen die New-Life-Regel nicht durch OOC-Informationen umgehen."
]],
["Fahrzeuge",[
"Fahre situationsgerecht. Extrem unrealistisches Fahren ohne RP-Konsequenzen kann als Fail-RP gewertet werden.",
"Unrealistische Sprünge, absichtliches Rammen ohne RP-Grund und das dauerhafte Missbrauchen von Fahrzeugphysik sind untersagt.",
"Dienst- und Fraktionsfahrzeuge dürfen nur im vorgesehenen RP-Kontext verwendet werden."
]],
["Kriminalität",[
"Kriminelle Handlungen benötigen einen nachvollziehbaren RP-Hintergrund. Das Ziel ist eine interessante Situation für alle Beteiligten.",
"Geiseln dürfen nicht nur als Mittel benutzt werden, um Mechaniken oder Regeln zu umgehen. Geiselnahmen müssen ausgespielt werden.",
"Forderungen bei Überfällen und Geiselnahmen müssen verhältnismäßig und im Rahmen des Serverkonzepts bleiben.",
"Absprachen zwischen gegnerischen Parteien über OOC-Kanäle, um sich unfaire Vorteile zu verschaffen, sind verboten."
]],
["Fraktionen",[
"Fraktionsmitglieder repräsentieren ihre Organisation und sollen entsprechend ihres Auftrags und Charakters handeln.",
"Korruption, interne Kriminalität oder Sonderkonzepte müssen sich an die jeweils geltenden Fraktionsregeln halten.",
"Fraktionsausrüstung, Informationen und Fahrzeuge dürfen nicht ohne zulässigen RP-Grund weitergegeben oder missbraucht werden."
]],
["Support & Sanktionen",[
"Bei Regelverstößen soll die laufende Situation nach Möglichkeit beendet und anschließend der vorgesehene Supportweg genutzt werden.",
"Beweise dürfen zur Klärung eines Falls angefordert werden. Manipulierte Beweise oder bewusst falsche Aussagen können sanktioniert werden.",
"Je nach Schwere und Wiederholung eines Verstoßes sind Hinweise, Verwarnungen, temporäre Ausschlüsse oder permanente Ausschlüsse möglich.",
"Das Team bewertet Fälle im Kontext. Dieses Website-Regelwerk kann durch ergänzende Regeln und Bekanntmachungen im Discord erweitert werden."
]]
];

const nav = document.querySelector("#ruleNav");
const content = document.querySelector("#ruleContent");
function showRule(i){
  document.querySelectorAll("#ruleNav button").forEach((b,n)=>b.classList.toggle("active",n===i));
  const [title, items]=rules[i];
  content.innerHTML=`<article class="rule-box"><h3>${title}</h3><ol>${items.map(x=>`<li>${x}</li>`).join("")}</ol></article>`;
}
rules.forEach(([title],i)=>{
  const b=document.createElement("button"); b.textContent=title; b.onclick=()=>showRule(i); nav.appendChild(b);
});
showRule(0);
document.querySelector(".menu").onclick=()=>document.querySelector("nav").classList.toggle("open");
document.querySelectorAll("nav a").forEach(a=>a.onclick=()=>document.querySelector("nav").classList.remove("open"));
