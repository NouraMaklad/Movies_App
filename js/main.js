// let landingPage = document.querySelector(".home");

// let imageArray = ["home1.jpg" , "home2.jpg" , "home3.jpg"];

// landingPage.style.backgroundImage = 'url("img/home1.jpg)';


// let randomNumber = Math.floor(Math.random() * imageArray.length );


// let randomOption = true;


// function randomizeImgs(){
//   if( randomOption === true){
//     setInterval(() => {

//       let randomNumber = Math.floor(Math.random() * imageArray.length );
    
//       landingPage.style.backgroundImage = 'url("img/'+  imageArray[randomNumber] +'")';
    
//     }, 4000);
    
//   }
// }
// randomizeImgs();

let header = document.querySelector("header");
let menuIcon = document.querySelector("#menu-icon");
let navbar = document.querySelector(".navbar");




// menuIcon.onclick = () => {
//   navbar.classList.toggle("active");
// }
// window.onscroll = () => {
//   navbar.classList.remove("active");
// }
window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar.classList.add('bg-white', 'shadow-sm'); // Add white bg and little shadow
      navbar.classList.remove('bg-transparent');     // Remove transparent
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.add('bg-transparent');        // Add transparent back
      navbar.classList.remove('bg-white', 'shadow-sm'); // Remove white & shadow
      navbar.classList.remove('scrolled');
    }
  });
