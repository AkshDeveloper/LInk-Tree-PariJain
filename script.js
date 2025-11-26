const mode = document.querySelector(".mode");
const sunMoon = document.querySelector(".mode i")

mode.addEventListener("click", () => {
    document.body.classList.toggle("light-mode");
    sunMoon.classList.toggle("fa-moon");
    mode.classList.toggle("bgColor");
});


const socialLinks = document.querySelectorAll("#social-links .link");

socialLinks.forEach(socialLink => {
      
    socialLink.addEventListener("click", (e) => {
        e.preventDefault();

        const anchor = socialLink.querySelector("a");
        const url = anchor.href;

        const socialClass = socialLink.classList[1];
       
        switch(socialClass){
            case "portfolio":
            case "youtube":
            case "instagram":
            case "linkedin":
            case "podcast":
            case "raw-video":
            case "free-assets":
                window.open(url, "_blank");
            break ;

            case "email" :
            window.location.href = url;
            break;

            default: 
            console.log("Unknown social link:", socialClass);
        }
    })
});


const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if(entry.isIntersecting){
            entry.target.classList.add("linkShow");
        }
    });
},
{
    threshold: 1,

});
 socialLinks.forEach(links =>  observer.observe(links));


 // link animation me sabko 1 me ek dusre ke upar rakh denge fir down scroll karte time ek ek karke nikalta jayega fir scroll up ke time ek-ek karke ek me sametata jayega. 
 // hover and click animation 
 // theme mode correction 
 // add h1 me color animation ya paragraph me color animation