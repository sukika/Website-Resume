// TODO 1 (Wednesday): make a variable called siteName on the line below.
const siteName = "Resume"

// TODO 2 (Thursday): make a variable called visitCount holding a number.
let visitCount = 10;

// TODO 3 (Thursday): give visitCount a new, bigger number.
visitCount = 100; 

// TODO 4 (Thursday): make a variable called showNewLabel holding true or false.
 const showNewLabel = false

// Don't change the lines below. They put your variables on the page.
// You'll learn how they work in Week 2 (Hero section).
document.querySelector(".logo").textContent = siteName;
document.querySelector(".visits").textContent = "Visits: " + visitCount;
document.querySelector(".new-label").hidden = !showNewLabel;

document.querySelector("h1").textContent = siteName;

const heroTitle = document.querySelector('h1');
heroTitle.textContent = `Welcome to my ${siteName}`;

let clickCount = 0;

function showMessage() {
    console.log("Show message ran!");
     clickCount = clickCount + 1;
     console.log(clickCount);
     document.querySelector("#hero-message").textContent = `You've clicked about ${clickCount} times!`;
}
function toggleMenu(){
    const mainNav = document.querySelector("#main-nav");
    mainNav.classList.toggle("open");
}
function resetCount (){
    clickCount = 0;
    document.querySelector("#hero-message").textContent = "The count has reset KEEP CLICKING!!!";
}
const resetButton = document.querySelector("#reset-button");
resetButton.addEventListener("click", resetCount);


const heroButton = document.querySelector("#hero-button");
heroButton.addEventListener("click", showMessage);

const menuButton = document.querySelector("#menu-button");
menuButton.addEventListener("click", toggleMenu);

function showFact(fact) {
    const aboutFact = document.querySelector("#about-fact");
    aboutFact.textContent = `Fun Fact: ${fact}`;
}

  document.querySelector("#fact-one").addEventListener("click", function() {
        showFact("I really love garlic bread!");
    });
    document.querySelector("#fact-two").addEventListener("click", function() {
        showFact("When you see the sunset, the sun has already dipped below the horizon");
    });


console.log(document.querySelector("#about-fact"));