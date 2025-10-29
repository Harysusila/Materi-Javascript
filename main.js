/* 
Ini merupakan script javascript eksternal
Catatan:
Untuk mencoba masing-masing script dari materi dapat menghapus komentar terlebih dahulu sebelum script.
*/


//alert('Hayy');
// ini comment javascript untuk inline
/* ini comment javascript multipleline*/
//prompt('Masukkan nama Anda') 


//Materi belajar tipe data
/*
let name = 'Hary Susila' // tipe data string
let umur = 33 // tipe data number
let berat_badan = 81.5 // tipe data decimal
alert (
    `Perkenalkan nama saya ${name} umur saya ${umur} dan berat badan saya ${berat_badan} kg.`
)
*/

//Tipe data boolean
/*
document.writeln( 100 );
document.writeln("</br>");
document.writeln( 100.123 );
document.writeln("</br>");
document.writeln( 0b1111010 );
*/

//Tipe data String
/*
document.writeln("Belajar Javascript");
document.writeln("</br>");
document.writeln('Mata Kuliah Pemrograman Internet');
document.writeln("</br>");

document.writeln("Nama Mata Kuliah: " + "Pemrograman " + "Internet ");
document.writeln("</br>");
document.writeln("Materi :  "+ "Javascript");
*/

//Latihan Membuat variabel
/*
const x = 3.14 // variabel yang nilainya tetap
let y = 2 // variabel yang nilainya dapat berubah-ubah
nama='Hary Susila'
y = 3
alert('Hasil variabel ini adalah ' + y); 
*/

//opertor aritmatika
/*
let result = 1 + 2; // 3
document.writeln("<p>1 + 2 = " + result + "</p>");
let originalResult = result; // 3

result = result - 1; // 2
document.writeln("<p>" + originalResult + " - 1 = " + result + "</p>");
originalResult = result; // 2

result = result * 2; // 4
document.writeln("<p>" + originalResult + " * 2 = " + result + "</p>");
*/

//Perbandingan Javascript
/*
let result = 5 == "5";
    document.writeln("<p>" + result + "</p>");

result = 5 != "5";
    document.writeln("<p>" + result + "</p>");

result = 5 > 10; // false
    document.writeln("<p>" + result + "</p>");

result = 5 < 10; // true
    document.writeln("<p>" + result + "</p>");
*/

//Membuat Console Javascript
//console.log('Halo nama saya ' + nama);
//console.info('Nilai phi lingkaran = ' + x);

//Statement if
/*
let x = 10;
if (x==10){
    alert ("Halo ini for untuk javascript");
}
*/

//Statement if-else
/*
let y = 5;
if(y == 10){
    alert("Hai Apa kabar");
}else{
    alert("y tidak sama dengan 10");
}
*/

//Statement if-else if-else
/*
var nilai = 80;

if(nilai >= 85){
    alert("A");
}else if(nilai >= 70 && nilai < 85){
    alert("B");
}else if(nilai >= 60 && nilai < 70){
    alert("C");
}else{
    alert("D");
}
*/

//Stetement switch
/*
let buah = "mangga";
switch (buah) {
    case "apel":
        alert("buahnya adalah apel");
        break;
    case "mangga":
        alert("buahnya adalah mangga");
        break;
    case "jambu":
        alert("buahnya adalah jambu");
        break;
}
*/

//Statement continue
/*
for (let i = 1; i <= 100; i++) {
    if(i % 2 === 0){
        continue;
    }
    document.writeln(`<p>Perulangan Ganjil ${i}</p>`);
}
*/

//Perulangan For
/*
for (i = 1; i <= 10; i++) {
    document.write(i); 
    document.write("</br>")
}
*/

//Perulangan While
/*
let j=1;
while(j<=5) 
{ 
    document.write('Nomor : '+j +"<br />");
    j++;
}
*/

//Perulangan do while
/*
let counter = 1
do {
    document.writeln(`<p>Perulangan ke ${counter}</p>`);
    counter++
} while (counter <= 10);
*/

//Function
/*
function kalikan(x,y){
    z = x * y;
    alert("Hasil kali "+x+" * "+y+" = "+z);
}

kalikan(5,3);
*/

//function
/*
function sayHelloWorld(){
    document.writeln("<p>Hello World</p>");
}

sayHelloWorld();
*/

//event onclick
/*
function inform(){
    alert("Hai anda mengklik saya")
}
*/

//popup promt
/*
const name = prompt("Siapa Nama Anda?");

alert(`Hello ${name}`);
*/

//popup confirm
/*
const masuk = confirm("Anda yakin mau masuk?");

if(masuk){
    const name = prompt("Siapa Nama Anda?");
    alert(`Halo ${name}`);
}else{
    alert("Terima kasih");
}
*/

//object string
/*
let teks = "Pemrograman Internet"
panjang = teks.length;
alert(panjang);

let message="belajar object string!"
document.write(message.toUpperCase())
*/

//penanganan string validasi email pada form event.html
/*
function checkemail(email){
    if (email.indexOf("@")!=-1 && email.indexOf(".")!=-1)
        alert("Ini alamat email!")
    else
        alert("Bukan alamat email")
}
*/

//Membuat Array 1
/*
let mobil = new Array()
mobil[0] = "Toyota"
mobil[1] = "Volvo"
mobil[2] = "BMW"

for (i=0;i<mobil.length;i++){
    alert(mobil[i])
}
*/

//Membuat Array 2
/*
let buah = new Array("Mangga","Rambutan","Durian");

alert(buah[1]); //array buah bisa diubah-ubah
*/


//Manipulasi Array concat.
/*
let arr = new Array(3)
arr[0] = "1"
arr[1] = "2"
arr[2] = "3"

let arr2 = new Array(3)
arr2[0] = "4"
arr2[1] = "5" 
arr2[2] = "6"

let arr3 = new Array(2)
arr3[0] = "7"
arr3[1] = "8"

alert(arr.concat(arr2,arr3))
*/

//Manipulasi Array join()
/*
let join = new Array(3)
join[0] = "Andi"
join[1] = "Budi"
join[2] = "Satrio"

document.write(join.join(",") + "<br />")

document.write(join.join(".") + "<br />")
*/

//Manipulasi Array pop()
/*
document.write(join.pop() + "<br />")
document.write(join + "<br />")
*/

//Manipulasi Array push()
/*
let tambah = new Array(3)
tambah[0] = "Andi"
tambah[1] = "Budi"
tambah[2] = "Satrio"

document.write(tambah + "<br />")
document.write(tambah.push("Prabowo") + "<br />")
document.write(tambah + "<br />")
*/

//Manipulasi Array Unshift()
/*
let awal = new Array()
awal[0] = "Jani"
awal[1] = "Hege"
awal[2] = "Stale"

document.write(awal + "<br />")
awal.unshift("Kai Jim")
document.write(awal + "<br />")
*/

// sorting
//document.write(awal + "<br />")
//document.write(awal.sort())


//Manipulasi innerHTML
/*
function lihatisi(){
    isi = document.getElementById("kepala").innerHTML;
    alert(isi); 
}

function tukarisi(){
    document.getElementById("kepala").innerHTML = "Tulisan Ini diganti";
}

//Manipulasi value
function rubahnilai(){
    nilai = document.getElementById("teks").value;
    alert(nilai);
}

function tukarisinilai(){
    document.getElementById("teks").value = "Tulisan Ini diganti";
}
*/

//Penanganan Form
/*
Checkbox
function check(){
    document.getElementById("myCheck").checked=true
}

function uncheck(){ 
    document.getElementById("myCheck").checked=false 
}

//Input Radio
function setkelamin(jenis){
    document.getElementById("kelaminmu").value = jenis;
}
*/
    