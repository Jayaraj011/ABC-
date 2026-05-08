const data = [
{letter:"A", word:"Apple", image:"image/apple1.webp"},
{letter:"B", word:"Blueberry", image:"image/blueberry.jfif"},
{letter:"C", word:"Camera", image:"image/camera.jpeg"},
{letter:"D", word:"Dragon fruit", image:"image/DragonFruit.webp"},
{letter:"E", word:"Elephant", image:"image/elepant.avif"},
{letter:"F", word:"Frog", image:"image/Frog.jpg"},
{letter:"G", word:"Gems", image:"image/Gems.jpg"},
{letter:"H", word:"Hat", image:"image/hat.webp"},
{letter:"I", word:"Ice cream", image:"image/Ice cream.jpg"},
{letter:"J", word:"Jewellery", image:"image/jewellery.jpeg"},
{letter:"K", word:"Knife", image:"image/Knife.jpg"},
{letter:"L", word:"Lemon", image:"image/Lemon.jpg"},
{letter:"M", word:"Mango", image:"image/Mango.jpg"},
{letter:"N", word:"Nuts", image:"image/Nuts.jpg"},
{letter:"O", word:"Orange", image:"image/Orange.jpg"},
{letter:"P", word:"Pen", image:"image/Pen.jpg"},
{letter:"Q", word:"Quail", image:"image/quail.jfif"},
{letter:"R", word:"Road", image:"image/Road.jpg"},
{letter:"S", word:"Sun", image:"image/Sun.jpg"},
{letter:"T", word:"Tea", image:"image/Tea.jpg"},
{letter:"U", word:"U turn", image:"image/U turn.jpg"},
{letter:"V", word:"Van", image:"image/Van.png"},
{letter:"W", word:"Watch", image:"image/Watch.jpg"},
{letter:"X", word:"X-ray", image:"image/X-ray.jpg"},
{letter:"Y", word:"Yarn", image:"image/yarn.jfif"},
{letter:"Z", word:"Zero", image:"image/Zero.jpg"}
];

let i = 0;

function nextLetter(){
i = (i + 1) % data.length;

document.getElementById("letter").innerText = data[i].letter;
document.getElementById("word").innerText = data[i].word;
document.getElementById("image").src = data[i].image;
}