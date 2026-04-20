// script.js
const quotes = [
{
quote:"Be yourself; everyone else is already taken.",
author:"Oscar Wilde"
},
{
quote:"I'm selfish, impatient and a little insecure. I make mistakes.",
author:"Marilyn Monroe"
},
{
quote:"So many books, so little time.",
author:"Frank Zappa"
},
{
quote:"Two things are infinite: the universe and human stupidity.",
author:"Albert Einstein"
},
{
quote:"A room without books is like a body without a soul.",
author:"Marcus Tullius Cicero"
},
{
quote:"Be who you are and say what you feel.",
author:"Bernard Baruch"
},
{
quote:"Success usually comes to those who are too busy to be looking for it.",
author:"Henry David Thoreau"
},
{
quote:"Do what you can, with what you have, where you are.",
author:"Theodore Roosevelt"
}
];

function generate(){
let random = Math.floor(Math.random() * quotes.length);

document.getElementById("quote").innerText = `"${quotes[random].quote}"`;
document.getElementById("author").innerText = `- ${quotes[random].author}`;
}