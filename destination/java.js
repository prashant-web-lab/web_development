let image_info=[
    {
        name: `Explore Mountain`,
        src: "../image/Gupteswor_cave.jpg",    
    },
    {
        name: `Explore Mountain1`,
        src: "../image/Bhimsen_temple.jpg",    
    },
    {
        name: `Explore Mountain2`,
        src: "../image/Barahi_Temple.jpg",    
    },
    {
        name: `Explore Mountain3`,
        src: "../image/pumdhikot_pokhara.jpg",    
    },
    {
        name: `Explore Mountain4`,
        src: "../image/zip_line.jpg",    
    },
    {
        name: `Explore Mountain5`,
        src: "../image/Garden_at_Mahendra_Cave.jpg",    
    },
    {
        name: `Explore Mountain6`,
        src: "../image/Pokhara-Shanti-Stupa.jpg",    
    },
    {
        name: `Explore Mountain7`,
        src: "../image/Poon_hill_sunrise.jpg",    
    },

]

let load_btn = document.querySelector("#load");
let img_container = document.querySelector(".image-container");

let travel_card = document.querySelector(".travel-card")
let value = 0;

console.log(image_info[value].src)

load_btn.addEventListener("click",()=>{
    for(i=0;i<=8;i++){
        let overlay = document.createElement("div")
        overlay.classList.add("travel-card");
        overlay.innerHTML = `<img src="${image_info[i].src}"><div class="overlay"><h3>Explore ${image_info[i].name}</h3>
        <p>Discover the beauty of our city.</p><a href="#" class="btn">Learn More</a></div>`
        img_container.append(overlay);
    }
})