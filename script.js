
const quotes = [
  {
    quote:"When I do good I feel good,when I do bad I feel bad and that's religion",
  author:"Albert Einstein"
},
  {
    quote:"When I do good I feel good,when I do bad I feel bad and that's religion",
  author:"Albert Einstein"
},
  {
    quote:"I am a slower walker, but I never walk back",
  author:"Albert Einstein"
},
  {
    quote:"The ballot is stronger than the bullet.",
  author:"Albert Einstein"
},
  {
    quote:"Give me six hours to chop down a tree and i will spend the first four sharpening the axe",
  author:"Albert Einstein"
},
];

const genBtn = document.querySelector(".jsBtn");

const myQuotes = document.querySelector(".quotes");

const myAuthors = document.querySelector(".author");

genBtn.addEventListener('click', generateQuotes);

function generateQuotes() {
  let random = Math.floor(Math.random () * quotes.length);

  myQuotes.innerHTML =  quotes[random].quote;
  myAuthors.innerHTML = quotes[random].author
}