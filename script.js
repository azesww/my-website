const numberOfSeries = +prompt('Nechta serial kordingiz')

const serialDB = {
	count: numberOfSeries,
	series: {},
	actors: {},
	genres: [],
	private: false
}


for(let i=0; i<2; i++){
const a = prompt(`oxirgi korgan serialingiz? ${i}`)
const b = +prompt(`nechi baxo berasiz? ${i}`)

if(a !== null && b !== null && a !== '' && b !== ''){
	serialDB.series[a] = b
}else {
	i--
}

if(serialDB.count < 5){
	console.log("Kam serial korgansiz");
}else if(serialDB.count >= 5 && serialDB.count < 10){
	console.log("siz klassic tomoshabin ekansiz");
}else if (serialDB.count >= 10){
	console.log("siz serialchi zvesda ekansiz");
	
}

}

for(let l=0; l<2; l++){
	const c = prompt(`erkak actorlarni qaysilarini bilasiz? ${l}`)
	const d = prompt(`ayol actorlarni qaysilarini bilasiz? ${l}`)

	if(c !== null && d !== null && c !== '' && d !== ''){
	serialDB.actors[c] = d
}else {
	l--
}


if(serialDB.actors[c && d] === "eminem"){
	console.log('siz repper tanladingiz');
	
}
else{
	console.log('yaxshi janr tanladingiz');
}
}


for(let g=0; g<2; g++){
	const q = prompt(`biror janr tanlang ${g}`)
	const w = prompt(`biror janr tanlang ${g}`)

	if(q !== null && w !== null && q !== '' && w !== ''){
	serialDB.genres[q] = w
}else {
	g--
}

}



console.log(serialDB);
