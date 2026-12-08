const getViewportWidth = () => {
    if (typeof window.innerWidth != 'undefined') {
        return window.innerWidth;
   } else if (typeof document.documentElement != 'undefined' && typeof document.documentElement.clientWidth != 'undefined' && document.documentElement.clientWidth != 0) {
       return document.documentElement.clientWidth;
   } else {
         return document.getElementsByTagName('body')[0].clientWidth;
   }
}

const priorityTags = [
    "album",
    "ep",
    "collection",
    "shitpost",
    "wip",
    "m4l",
    "paid",
    "samples",
    "unfinished",
    "performance"
];

// useful for clearing event listeners
function recreateNode(el, withChildren) {
  if (withChildren) {
    el.parentNode.replaceChild(el.cloneNode(true), el);
  }
  else {
    let newEl = el.cloneNode(false);
    while (el.hasChildNodes()) newEl.appendChild(el.firstChild);
    el.parentNode.replaceChild(newEl, el);
  }
}
// DEBUG STUFF


// track mouse position
let mouseX;
let mouseY;
let viewportWidth = window.innerWidth;

// number of event listeners
let rapidlisteners = 0;

function updateDebug() {
    document.getElementById("mousecoords").innerHTML = `
                X: ${mouseX} |
                Y: ${mouseY} |
                s: ${window.scrollY} | 
                vp: ${viewportWidth}`;
}
document.addEventListener(
    "mousemove",
    () => {
        mouseX = event.clientX;
        mouseY = event.clientY;
        viewportWidth = window.innerWidth;
        updateDebug();
    }
);
rapidlisteners++;
window.addEventListener(
    "resize",
    () => {
        viewportWidth = window.innerWidth;
        updateDebug();
        
    }
);rapidlisteners++;

document.getElementById("log-selected-item").addEventListener(
    "click",
    () => {
        selectedItems.forEach(item => console.log(item));
    }
)

let playerInfo = document.getElementById("player-info")
document.getElementById("show-player-info").addEventListener(
    "click",
    () => {
        if (playerInfo.style.visibility == "visible") {
            playerInfo.style.visibility = "hidden";
        } else {
            playerInfo.style.visibility = "visible";
        }
    }
);
document.getElementById("log-player-info").addEventListener(
    "click",
    () => {
        console.log(player);
    }
);


let contactMenu = document.getElementById("contact-menu");
let optionsMenu = document.getElementById("options-menu");

// CONTACT MENU
document.getElementById("contact-button").addEventListener(
    "click",
    () => {
        optionsMenu.style.visibility = "hidden";
        if (contactMenu.style.visibility == "visible") {
            contactMenu.style.visibility = "hidden";
        } else {
            contactMenu.style.visibility = "visible";
        }
    }
);

// OPTIONS MENU
document.getElementById("options-button").addEventListener(
    "click",
    () => {
        contactMenu.style.visibility = "hidden";
        if (optionsMenu.style.visibility == "visible") {
            optionsMenu.style.visibility = "hidden";
        } else {
            optionsMenu.style.visibility = "visible";
        }

        buttonClick();
    }
);
function filterShitposts() {
    if (document.getElementById("include-shitposts").checked) {
        document.querySelectorAll('[id^="entry-"]').forEach(entry => {
            
            if ((entry.getAttribute("data-tags")+'').split(",").includes('shitpost')) {
                entry.removeAttribute("hidden");
            } 
        })
    } else {
        document.querySelectorAll('.entry').forEach(entry => {
            if ((entry.getAttribute("data-tags")+'').split(",").includes('shitpost')) {
                // console.log(entry.id)
                entry.setAttribute("hidden", "hidden");
            } 
        })
    }
}
document.getElementById("include-shitposts").addEventListener(
    "click",
    () => {
        filterShitposts();
    }
);






// =======================================================
// ---CLICKER NONSENSE---
// =======================================================
let clicks = 0;
let clickValue = 1;
let counter = document.getElementById("counter");

// shop item function structure:
// effect: the thing that happens when you click the buy button
//      check if price matches, and optionally if it's available
//      subtract price from clicks
//      do logic specific to shop item
//      increment quantity, or modify availabillity 
//      VITALLY: counter.innerHTML = clicks;
//      VITALLY: document.getElementById("shop-item-"+this.name).replaceChildren(this.render());
// render: the thing used to return html that renders the item in the shop list
//      initalize item_el 
//      create button element, add click event listener that executes shop[this.name].effect();
//      whatever else in item_el, append button to item_el
//      return item_el

const shop = {
    "click strength": {
        name: "click strength",
        price: 45,
        description: "multiplies click strength by a factor of 1.3",
        available: true,
        quantity: 0,
        effect: function() {
            if (clicks >= this.price && this.available) {
                clicks -= this.price;
                clickValue = Math.ceil(clickValue * 1.3);

                this.price = Math.floor(this.price * 1.6);
                this.quantity += 1;

                counter.innerHTML = clicks;
                document.getElementById("shop-item-"+this.name).replaceChildren(this.render());
            } 
            
        },

        render: function() {
            let button_el = document.createElement("button");
                button_el.innerHTML = "Buy " + this.name;
                button_el.addEventListener(
                    "click",
                    () => {
                        shop[this.name].effect();
                    }
                );

            let item_el = document.createElement("div");
                item_el.innerHTML = `${this.name} | price: ${this.price} | owned: ${this.quantity} | strength: ${clickValue} | `;
                item_el.appendChild(button_el);
                // item_el.innerHTML += `current click strength: ${clickValue}`;

            return item_el;
        }
    },
    "the greener": {
        name: "the greener",
        price: 500,
        description: "gets greasy with it -- temp second shop item for testing reasons",
        available: true,
        effect: function() {
            if (clicks >= this.price) {
                clicks-= this.price;
                this.available = false;

                document.body.style.backgroundColor = "green"

                counter.innerHTML = clicks;
                document.getElementById("shop-item-"+this.name).replaceChildren(this.render());
            }
        },
        render: function() {
            let item_el = document.createElement("div");

            if (this.available) {
                let button_el = document.createElement("button");
                    button_el.innerHTML = "Buy " + this.name;
                    button_el.addEventListener(
                        "click",
                        () => {
                            shop[this.name].effect();
                        }
                    );

                item_el.innerHTML = `${this.name} | price: ${this.price} | `;
                item_el.appendChild(button_el);
            } else {
                item_el.innerHTML = `${this.name} | we fresh out! | `;
            }   

            return item_el;
        }
    },
    "link": {
        name: "link",
        price: 1000,
        description: "he helps you out",
        available: true,
        effect: function() {
            if (clicks >= this.price && this.available) {
                clicks-= this.price;
                this.available = false;
                let link_containment_zone = document.createElement("div")
                link_containment_zone.setAttribute("id", "link_containment_zone")

                let link = document.createElement("img");
                link.setAttribute("id", "linkImage");
                link.setAttribute("src", "media/link.jpg");

                link_containment_zone.appendChild(link);
                link_containment_zone.appendChild(document.createElement("br"));

                let link_button = document.createElement("button");
                link_button.innerHTML = "click for help!";
                link_button.setAttribute("onclick", `document.getElementById("link_containment_zone_help_text").innerHTML="<br>*buuurp*"; document.getElementById("linkImage").setAttribute("src", "media/link2.png"); setTimeout(function(){document.getElementById("link_containment_zone_help_text").innerHTML="<br>";document.getElementById("linkImage").setAttribute("src", "media/link.jpg");}, 1000);`);
                link_containment_zone.appendChild(link_button);
                
                let help_text = document.createElement("span");
                help_text.setAttribute("id", "link_containment_zone_help_text");
                link_containment_zone.appendChild(help_text);

                document.body.appendChild(link_containment_zone);
            }

            counter.innerHTML = clicks;
            document.getElementById("shop-item-"+this.name).replaceChildren(this.render());
        },
        render: function() {
            let item_el = document.createElement("div");
            if (this.available) {
                let button_el = document.createElement("button");
                button_el.innerHTML = "activate link"
                button_el.addEventListener(
                    "click",
                    () => {
                        shop[this.name].effect();
                    }
                );

                item_el.innerHTML = `${this.name} | price: ${this.price} | `;
                item_el.appendChild(button_el);
            } else {
                item_el.innerHTML = `${this.name} | we fresh out! | `;
            }

            return item_el;
        }

    },
    "move options menu": {
        name: "move options menu",
        price: 1,
        description: "moves the options menu",
        available: true,
        quantity: 0,
        effect: function() {
            if (clicks >= this.price && this.available) {
                clicks -= this.price;

                this.price = Math.floor(this.price * 1.6);
                this.quantity += 1;

                
                let options_menu = document.getElementById("options-menu");

                let topamt = Math.ceil(Math.random() * 15)
                let currenttop = parseInt(options_menu.style.top, topamt) || 40;
                options_menu.style.top = (currenttop + topamt) + "px";

                let leftamt = Math.ceil(Math.random() * 15)
                let currentleft = parseInt(options_menu.style.left, leftamt) || 200;
                options_menu.style.left = (currentleft + leftamt) + "px";

                counter.innerHTML = clicks;
                document.getElementById("shop-item-"+this.name).replaceChildren(this.render());
            } 
        },
        render: function() {
            let item_el = document.createElement("div");
            let button_el = document.createElement("button");
            button_el.innerHTML = "Buy"
            button_el.addEventListener(
                "click",
                () => {
                    shop[this.name].effect();
                }
            );

            item_el.innerHTML = `${this.name} | price: ${this.price} | owned: ${this.quantity} | `;
            item_el.appendChild(button_el);

            return item_el;
        }
    },

    "turn down player volume": {
        name: "turn down player volume",
        price: 1,
        description: "turns down the volume",
        available: true,
        quantity: 0,
        effect: function() {
            if (clicks >= this.price && this.available) {
                clicks -= this.price;
                this.price = Math.floor(this.price + 1);

                this.quantity += 1;
                gainNode.gain.value -= 0.05;
                

                counter.innerHTML = clicks;
                document.getElementById("shop-item-"+this.name).replaceChildren(this.render());
                document.getElementById("shop-item-turn up player volume").replaceChildren(shop["turn up player volume"].render());
            } 
        },
        render: function() {
            let item_el = document.createElement("div");
            let button_el = document.createElement("button");
            button_el.innerHTML = "Buy"
            button_el.addEventListener(
                "click",
                () => {
                    shop[this.name].effect();
                }
            );

            item_el.innerHTML = `${this.name} | price: ${this.price} | current gain: ${gainNode.gain.value} | `;
            item_el.appendChild(button_el);

            return item_el;
        }
    },

    "turn up player volume": {
        name: "turn up player volume",
        price: 1,
        description: "turns up the volume",
        available: true,
        quantity: 0,
        effect: function() {
            if (clicks >= this.price && this.available) {
                clicks -= this.price;
                this.price = Math.floor((this.price + 1) * 1.1);

                this.quantity += 1;
                gainNode.gain.value += 0.05;
                

                counter.innerHTML = clicks;
                document.getElementById("shop-item-"+this.name).replaceChildren(this.render());
                document.getElementById("shop-item-turn down player volume").replaceChildren(shop["turn down player volume"].render());
            } 
        },
        render: function() {
            let item_el = document.createElement("div");
            let button_el = document.createElement("button");
            button_el.innerHTML = "Buy"
            button_el.addEventListener(
                "click",
                () => {
                    shop[this.name].effect();
                }
            );

            item_el.innerHTML = `${this.name} | price: ${this.price} | current gain: ${gainNode.gain.value} | `;
            item_el.appendChild(button_el);

            return item_el;
        }
    }
}

function updateShop(item) {
    document.getElementById(item.name+"-stats").innerHTML=`${item.name} | price: ${item.price} | owned: ${item.quantity} | `;
}

function showShop() {
    let shop_target = document.getElementById("info-links");
    Object.keys(shop).forEach(item_name => {
        let item_el = shop[item_name].render();
        item_el.setAttribute("id", "shop-item-"+item_name);
        shop_target.appendChild(item_el);
    });   
}

document.getElementById("shop").addEventListener(
    "click",
    () => {
        // CLEAR EXISTING FIELDS
        {
            ["info-tags", "info-date", "info-links", "info-description", "info-contributors", "info-contents"].forEach(id => {
                document.getElementById(id).innerHTML="";
            });
            document.getElementById("info-title").innerHTML="shop<br>";
            document.getElementById("info-media").setAttribute("hidden", "hidden");
            document.getElementById("info-expert-mode").style.visibility = "hidden";
        }   

        showShop();
    }
)

function buttonClick() {
    clicks += clickValue;
    if (clicks < 51) {
        if (clicks > 3) {
            document.getElementById("counter").style.visibility = "visible";
        }
        if (clicks == 4) {
            document.getElementById("shop-button").style.visibility = "visible";
        }
    }
    counter.innerHTML = clicks
}





// =======================================================
// ---AUDIO PLAYER---
// =======================================================



// keep track of player info
const player = {
    path: "",
    engaged: false, //currently available for selected item
    active: false, //currently playing
    current: "",
    queue: [],
    queuePos: 0
}   

// setup audio
let audioCtx = new AudioContext(); 
let audio = new Audio("/");
let source = audioCtx.createMediaElementSource(audio);

let gainNode = new GainNode(audioCtx);
source.connect(gainNode).connect(audioCtx.destination);
// gainNode.gain.value = 0;
// console.log(gainNode.gain.value);

// Resume audio context on user interaction
document.addEventListener('click', () => {
    if (audioCtx.state === 'suspended') {
        audioCtx.resume();
    }
});

audio.addEventListener("ended", () => {
    console.log("ended")
    if (player.queuePos == player.queue.length - 1) {
        player.active = false;
    }
    playerNext();

})

// play or pause the audio
function playerPlay() {
    playerUpdateAudio();
    if (player.active && player.engaged) {
        player.active = false;
        // document.getElementById("player-transport").innerHTML = "play";
        audio.pause();
    } else if (player.engaged){
        player.active = true;
        // document.getElementById("player-transport").innerHTML = "pause";
        audio.play();
    }
    playerUpdateUI();
}

function playerNext() {
    if ((player.queuePos < player.queue.length - 1) && player.engaged) {
        player.queuePos += 1;
        player.current = player.queue[player.queuePos]
    } 
    playerUpdateAudio()
    playerUpdateUI();
}

function playerPrev() {
    if ((player.queuePos > 0) && player.engaged) {
        player.queuePos -= 1;
        player.current = player.queue[player.queuePos]
    } 
    playerUpdateAudio()
    playerUpdateUI();
}

let progressClicked = false;
function playerUpdateProgress() {
    setTimeout(() => {
        if (!progressClicked) {
            // 150 is the width of the audio progress slider. 
            document.getElementById("player-progress").value = (audio.currentTime / audio.duration) * 150;
        }
        if (player.engaged) {
            playerUpdateProgress();
        }
    }, 250);
}


// update the ui for the player stats
function playerUpdateUI() {

    // update player debug info
    document.getElementById("player-info").innerHTML = `
        path: ${player.path} <br>
        active: ${player.active} <br>
        engaged: ${player.engaged} <br>
        current: ${player.current} <br>
        queue pos: ${player.queuePos}<br>
        <br>
        queue: <ul>${(player.queue).map(item => `<li>${item}</li>`).join("")}</ul>
    `

    // update main player 
    document.getElementById("player-nowPlaying").innerHTML = `<a href="${player.path+player.current}" target="_blank" download>${player.current}</a>`
    if (player.queuePos == 0) {
        document.getElementById("player-prev").style.visibility = "hidden";
    } else {
        document.getElementById("player-prev").style.visibility = "visible";
    }
    if (player.queuePos == player.queue.length - 1) {
        document.getElementById("player-next").style.visibility = "hidden";
    } else {
        document.getElementById("player-next").style.visibility = "visible";
    }

    if (!player.engaged) {
        document.getElementById("player-next").style.visibility = "hidden";
        document.getElementById("player-prev").style.visibility = "hidden";
    }


    if (player.active) {
        document.getElementById("player-transport").innerHTML = "pause";
    } else {
        document.getElementById("player-transport").innerHTML = "play";
    }

}

// Update the audio file currently loaded into the player
// does so if the audio src is not synchronized with player.current
function playerUpdateAudio() {

    if (player.current != decodeURIComponent(audio.currentSrc.split("/").at(-1))) {
        console.log(`changing audio from ${audio.src} to ${player.current}`)
        audio.src = player.path+player.current;
    }
    if (player.active) {
        audio.play();
    }
    playerUpdateProgress();

}

document.getElementById("player-transport").addEventListener("click", () => {playerPlay();});
document.getElementById("player-next").addEventListener("click", () => {playerNext();});
document.getElementById("player-prev").addEventListener("click", () => {playerPrev();});

document.getElementById("player-progress").addEventListener("mousedown", () => {
    progressClicked = true;
});
document.getElementById("player-progress").addEventListener("mouseup", () => {
    // 150 is the width of the audio progress slider
    audio.currentTime = (document.getElementById("player-progress").value / 150) * audio.duration;
    progressClicked = false;
});
console.log(player)







// =======================================================
// ---CONTENT---
// =======================================================

let selectedItems = new Set();
fetch("content/index.json").then(res => res.json()).then(index => {
    // this goes through and creates all of the nessisary item divs in the correct order
    // this has to be done first because all their contents will be loaded asynchronously
    const fetchPromises = [];
    
    console.log(index);
    Object.keys(index).forEach(async title => {
        const path = title.toLowerCase().replaceAll(" ", "-");
        
        // let expertModeButton = document.createElement("span");
        // expertModeButton.className = "expert-mode";
        // expertModeButton.id = `item-${title}-expert-mode`;
        // expertModeButton.innerHTML = `<a>expert mode</a>`

        let entryItem = document.createElement("div");
        entryItem.className="entry";
        entryItem.id = ("entry-"+title);
        entryItem.innerHTML = `       
            <span class="tags" id="item-${title}-tags"></span>
            <span class="year" id="item-${title}-date">${index[title]["date"].substring(0,4)}</span> | 
            <span class="title">${title}</span> 
            <br>
        `;
        // entryItem.appendChild(expertModeButton)
        entryItem.innerHTML += `<span class="links" id="item-${title}-links"></span>`;

        // ON MOUSEOVER
        entryItem.addEventListener(
            "mouseover",
            () => {
                entryItem.style.left = "10px";
                entryItem.style.backgroundColor = "rgba(1, 1, 1, 0.1)";
                const allTags = entryItem.querySelectorAll('[class^="tag-"]');
                allTags.forEach(el => {
                    if (el.className == "tag-hidden") {
                        el.style =  "visibility: visible";
                    }
                    el.style.backgroundColor = "rgb(0, 255, 255)";
                });

            }
        );rapidlisteners ++;

        // ON MOUSEOUT
        entryItem.addEventListener(
            "mouseout",
            () => {
                entryItem.style.left = "";
                entryItem.style.backgroundColor = "rgba(1, 1, 1, 0)";
                
                const allTags = entryItem.querySelectorAll('[class^="tag-"]');
                allTags.forEach(el => {
                    el.style.backgroundColor = "rgba(0, 0, 0, 0)";
                    if (el.className == "tag-hidden") {
                        // console.log(el)
                        el.style.visibility = "hidden";
                        el.style.position = "absolute";
                    }
                });
            }
        );rapidlisteners ++;

        // ONCLICK
        entryItem.addEventListener(
            "click",
            async (event) => {
                console.log("clicked "+title);
                
                // Don't process click if it's on a link
                if (event.target.tagName === 'A') return;

                // pause audio player
                audio.pause();
                player.active = false;
                playerUpdateUI();

                // MANAGE SELECTED
                if (document.getElementById("multi-select").checked) {
                    if (selectedItems.has(title)) {
                        document.getElementById(`entry-${title}`).classList.remove("selected");
                        selectedItems.delete(title);
                    } else {
                        document.getElementById(`entry-${title}`).classList += " selected";
                        selectedItems.add(title);
                    }
                } else {
                    if (selectedItems.has(title)) {
                        
                        document.getElementById(`entry-${title}`).classList.remove("selected");
                        selectedItems.delete(title);
                    } else {
                        selectedItems.forEach(selectedItem => {
                            document.getElementById(`entry-${selectedItem}`).classList.remove("selected");
                            selectedItems.delete(selectedItem)
                        });
                        document.getElementById(`entry-${title}`).classList += " selected";
                        selectedItems.add(title);
                    }
                }

                // EXPERT MODE BUTTON
                // document.getElementById(`item-${title}-expert-mode`).addEventListener(
                //     "click",
                //     () => {
                //         console.log(`${title}: expert mode`);
                //         let url = new URL("content/index.html", window.location.href);
                //         url.searchParams.append('entry', title);

                //         const screenX = window.screenX || window.screenLeft;
                //         const screenY = window.screenY || window.screenTop;
                //         window.open(url.toString(), "viewMedia", `width=600,height=620,left=${screenX+700},top=${screenY+50},menubar=no,toolbar=no`);
                //     }
                // )
                
                // DESCRIPTION.TXT
                {
                    try {
                        const response = await fetch('./content/'+path+"/description.txt");
                        if (response.ok) {
                            const file = await response.text();
                            if (file.length != 0) {
                                document.getElementById(`info-description`).innerHTML = file;
                            } else {
                                document.getElementById(`info-description`).innerHTML = `
                                    <b>Description</b>:<br> <span class="error">description is empty</span>
                                `;
                            }
                        } 
                    } catch (error) {}
                }

                // DATA.JSON
                {
                    try {
                        const response = await fetch('./content/'+path+"/data.json");
                        if (response.ok) {
                            const data = await response.json();
                            
                            // TITLE
                            document.getElementById(`info-title`).innerHTML = `${title} -- `;

                            // TAGS
                            document.getElementById(`info-tags`).innerHTML = data.tags.map(tag => `<span class="tag-">${tag}</span>`).join('') + " -- ";
                            

                            // CONTRIBUTORS
                            {
                                // let element = document.createElement("span");
                                let target = document.getElementById(`info-contributors`)
                                target.innerHTML = `
                                    <b>Contributors</b>: 
                                    <span id='contributor-buttons'></span><br>
                                    <div id='contributor-links'></div>`;
                                Object.keys(data.contributors).forEach(contributor => {
                                    let button = document.createElement("button");
                                    button.innerHTML = contributor;
                                    // the fucker:
                                    button.setAttribute("onclick", "fetch('./data/personData.json').then(res => res.json()).then(personData => {try{document.getElementById('contributor-links').innerHTML = `<b>"+contributor+":</b> "+data.contributors[contributor]+"<br><b>Links:</b> ${Object.keys(personData['"+contributor.toLowerCase()+"']).map(text => \"<a target='_blank' href='\"+personData['"+contributor.toLowerCase()+"'][text]+\"'>\"+text+\"</a>\").join(' | ')}` + `<br><button onclick=\"document.getElementById('contributor-links').innerHTML=null;\">hide</button>`;}catch{document.getElementById('contributor-links').innerHTML = `<b>"+contributor+"</b>: "+data.contributors[contributor]+"<br><b>Links:</b>  isn't in the database yet; no links` + `<br><button onclick=\"document.getElementById('contributor-links').innerHTML=null;\">hide</button>`;}})");
                                    document.getElementById('contributor-buttons').appendChild(button);
                                    document.getElementById('contributor-buttons').innerHTML+= " ";
                                });
                            }

                            // LINKS (depreciate this)
                            {  
                                document.getElementById(`info-links`).innerHTML = `
                                <br>${Object.keys(data.links)
                                    .map(link => {
                                        let url = data.links[link];
                                        if (url.startsWith("../content/")) {
                                            url = url.substring(1);
                                        } 
                                        return `<a href="${url}" target="_blank">${link}</a>`;
                                    }).join(" | ")}
                                `;
                            }

                            // DATES
                            {
                                document.getElementById("date-dropdown").innerHTML =  Object.keys(data["dates"]).map(date => 
                                    `<b>${date}</b>: ${data["dates"][date]}`
                                ).join("<br>");

                                recreateNode(document.getElementById("info-date"));
                                const containerDate = document.getElementById(`info-date`);
                                containerDate.innerHTML = Object.keys(data["dates"])[0];
                                containerDate.addEventListener(
                                    "mouseover",
                                    () => {
                                       document.getElementById(`date-dropdown`).style=`
                                                top: ${mouseY + 7 + window.scrollY}px;
                                                left: ${Math.max(
                                                    Math.min(
                                                        mouseX + 10 + window.scrollX - (document.getElementById("date-dropdown").offsetWidth / 2), 
                                                        getViewportWidth() - 253.2), 
                                                    0)}px;
                                                visibility: visible;
                                            `;
                                    }
                                );
                                rapidlisteners ++;
                                containerDate.addEventListener(
                                    "mouseleave",
                                    () => {
                                        document.getElementById(`date-dropdown`).style.visibility = "hidden";
                                    }
                                );
                                rapidlisteners ++;
                            }

                            // CONTENTS
                            {

                                if (Object.keys(data).includes("contents")) {
                                    document.getElementById("info-contents").innerHTML = `<b>Tracklist: </b><br><div id="info-contents-list">` + data["contents"].map((track, index) => `${index + 1}. ${track}`).join('<br>') + "</div>";
                                } else {
                                    document.getElementById("info-contents").innerHTML = '';
                                }
                            }

                            //MEDIA
                            {
                                recreateNode(document.getElementById("info-media"));
                                let viewMediaButton = document.getElementById("info-media");
                                if (Object.keys(data).includes('media')) {
                                    viewMediaButton.removeAttribute("hidden");
                                    viewMediaButton.addEventListener(
                                        "click",
                                        () => {
                                            let url = new URL("viewMedia.html", window.location.href);
                                            url.searchParams.append('path', path)
                                            window.open(url.toString(), "viewMedia", "width=600,height=620,menubar=no,toolbar=no");
                                        }
                                    );
                                } else {
                                    viewMediaButton.setAttribute("hidden", "hidden");
                                }
                            }

                            // EXPERT MODE
                            {
                                recreateNode(document.getElementById("info-expert-mode"));
                                document.getElementById("info-expert-mode").style.visibility = "visible";
                                document.getElementById("info-expert-mode").addEventListener(
                                    "click",
                                    () => {
                                        console.log(`${title}: expert mode`);
                                        let url = new URL("content/index.html", window.location.href);
                                        url.searchParams.append('entry', title);

                                        const screenX = window.screenX || window.screenLeft;
                                        const screenY = window.screenY || window.screenTop;
                                        window.open(url.toString(), "viewMedia", `width=600,height=620,left=${screenX+700},top=${screenY+50},menubar=no,toolbar=no`);
                                    }
                                );

                            }

                            // AUDIO PLAYER
                            {
                                let playerElement = document.getElementById("player");
                                if (Object.keys(data).includes('audio')) {
    
                                    player.queuePos = 0;
                                    player.path = "content/"+path+"/audio/";
                                    player.queue = [];

                                    Object.values(data.audio).forEach(async filename => {
                                        player.queue.push(filename);
                                    });
        
                                    player.current = (player.queue)[0];
                                    player.engaged = true;
    
                                    playerUpdateUI()
                                    
                                    playerElement.style.visibility = "visible";
                                    playerElement.style.position = "relative";
                                } else {
                                    player.engaged = false;
    
                                    playerElement.style.visibility = "hidden";
                                    playerElement.style.position = "absolute";

                                    playerUpdateUI();
                                }
                            }

                        } else {
                            document.getElementById(`${title}-dates`).innerHTML = "<span class='error'>data file missing, or some other worse error</span><br>";
                        }
                    } catch (error) {}
                }
                
            
            }
        );
        
        document.getElementById("container-"+index[title]["category"]).appendChild(entryItem)
        
        // DATA.JSON
        fetchPromises.push(
            fetch('./content/'+path+"/data.json")
                .then(res => res.json())
                .then(data => {
                    // TAGS
                    {
                        document.getElementById(`item-${title}-tags`).innerHTML = data.tags.map(tag => {
                            if (priorityTags.includes(tag)) {
                                return `<span class="tag-priority" id="tag-${title}-${tag}" style="visibility: visible;">${tag}</span>`
                            } else {
                                return `<span class="tag-hidden" id="tag-${title}-${tag}" style="visibility: hidden; position: absolute;">${tag}</span>`
                            }
                            
                        }).join("");

                        document.getElementById(`entry-${title}`).setAttribute("data-tags", data.tags.join(","));                        
                            
                    }

                    
                    // DATES
                    {

                        document.getElementById(`item-${title}-date`).addEventListener(
                            "mouseover",
                            () => {
                                document.getElementById(`item-${title}-date`).innerHTML = Object.keys(data["dates"])[0];
                            }
                        );
                        rapidlisteners ++;
                        document.getElementById(`item-${title}-date`).addEventListener(
                            "mouseleave",
                            () => {
                                document.getElementById(`item-${title}-date`).innerHTML = Object.keys(data["dates"])[0].substring(0,4);
                            }
                        );
                        rapidlisteners ++;
                    }

                    // LINKS
                    {
                        document.getElementById(`item-${title}-links`).innerHTML = ``+
                            `<b>||</b> ${Object.keys(data["links"])
                                .map(link => {
                                    let url = data["links"][link];
                                    if (url.startsWith("../content/")) {
                                        url = url.substring(1);
                                    } 
                                    if (url.startsWith("../content/") || url.startsWith("./content/")) {
                                        return `<b><a href="${url}">${link}</a></b>`;                
                                    }
                                    return `<a href="${url}" target="_blank">${link}</a>`;
                                }).join(" | ")}
                            `;
                        ;
                    }


                })
                .catch(error => console.error(`Error loading data for ${title}:`, error))
        );
        
    });

    // wait for all fetches to complete
    return Promise.all(fetchPromises);
}).then(() => {
    console.log("All entries loaded");
    filterShitposts();
    // console.log(rapidlisteners);
}).catch(error => {
    console.error("Error loading entries:", error);
});
