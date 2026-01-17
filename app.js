let quote = document.getElementById("quote");
let writer = document.getElementById("writer")
let generate = document.getElementById("btn-1")
let copy = document.getElementById("btn-2")

async function GetQuote(){
    quote.textContent = "loading";
    writer.textContent = "";

    try{
        const response = await fetch("https://dummyjson.com/quotes");
        const data = await response.json();

        const randomIndex = Math.floor(Math.random() * data.quotes.length);
        const randomQuote = data.quotes[randomIndex];

        quote.textContent = randomQuote.quote;
        writer.textContent = randomQuote.author;
    }catch(error){
        quote.textContent = "Failed to generate quote";
        writer.textContent = "";
    }
}


copy.addEventListener("click", () => {
  const textToCopy = `${quote.textContent} ${writer.textContent}`;

  navigator.clipboard.writeText(textToCopy)
    .then(() => {
      copy.textContent = "Copied ✔";
      setTimeout(() => {
        copy.textContent = "Copy";
      }, 1500);
    })
    .catch(() => {
      alert("Copy failed ❌");
    });
});


generate.addEventListener("click",GetQuote);