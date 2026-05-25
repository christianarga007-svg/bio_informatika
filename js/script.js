document.getElementById("modeToggle").onclick = function(){
document.body.classList.toggle("light-mode");
}

function analisisDNA(){

let dna=document.getElementById("dnaInput").value.toUpperCase();

let a=0,t=0,c=0,g=0;
let pasangan="";

for(let i=0;i<dna.length;i++){

if(dna[i]=='A'){a++; pasangan+='T';}
else if(dna[i]=='T'){t++; pasangan+='A';}
else if(dna[i]=='C'){c++; pasangan+='G';}
else if(dna[i]=='G'){g++; pasangan+='C';}
}

let gc=((g+c)/dna.length)*100;

document.getElementById("hasilDNA").innerHTML=`
<h3>Hasil Analisis</h3>
<p>A : ${a}</p>
<p>T : ${t}</p>
<p>C : ${c}</p>
<p>G : ${g}</p>
<p>Pasangan DNA : ${pasangan}</p>
<p>GC Content : ${gc.toFixed(2)}%</p>
`;
}

function alignmentDNA(){

let seq1=document.getElementById("seq1").value.toUpperCase();
let seq2=document.getElementById("seq2").value.toUpperCase();

let hasil="";
let beda=0;

for(let i=0;i<seq1.length;i++){

if(seq1[i]!==seq2[i]){
hasil+=`Posisi ${i+1}: ${seq1[i]} → ${seq2[i]} <br>`;
beda++;
}
}

document.getElementById("hasilAlignment").innerHTML=`
<h3>Alignment</h3>
${hasil}
<p>Jumlah Perbedaan : ${beda}</p>
`;
}

let skor=0;

function cekJawaban(jawaban){

if(jawaban=='b'){
document.getElementById("hasilQuiz").innerHTML="Jawaban Benar!";
skor=100;
}else{
document.getElementById("hasilQuiz").innerHTML="Jawaban Salah!";
skor=0;
}
}

function simpanSkor(){

let nama=document.getElementById("namaPlayer").value;

let li=document.createElement("li");

li.innerHTML=`${nama} : ${skor}`;

document.getElementById("leaderboard").appendChild(li);
}

function uploadFASTA(){

let file=document.getElementById("fastaFile").files[0];

if(!file){
alert("Pilih file FASTA!");
return;
}

let reader=new FileReader();

reader.onload=function(e){

let text=e.target.result;

document.getElementById("fastaOutput").innerHTML=`
<h3>Isi FASTA</h3>
<pre>${text}</pre>
`;
};

reader.readAsText(file);
}

function chatbot(){

let input=document.getElementById("chatInput").value.toLowerCase();

let response="";

if(input.includes("dna")){
response="DNA adalah materi genetik.";
}
else if(input.includes("rna")){
response="RNA membantu sintesis protein.";
}
else if(input.includes("blast")){
response="BLAST digunakan untuk mencocokkan sequence.";
}
else{
response="Maaf, saya belum memahami pertanyaan.";
}

document.getElementById("chatOutput").innerHTML=response;
}
