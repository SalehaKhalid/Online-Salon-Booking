const swiper = new Swiper(".team-swiper", {
    loop: true,
    grabCursor: true,
    spaceBetween: 25,
    slidesPerView: 4,
    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev"
    },
    pagination: {
        el: ".swiper-pagination",
        clickable: true
    },
    breakpoints: {
        0: {
            slidesPerView: 1
        },
        600: {
            slidesPerView: 2
        },
        900: {
            slidesPerView: 3
        },
        1200: {
            slidesPerView: 4
        }
    }
});

let user = {
    name: "",
    phone: "",
    email: "",
    service: "",
    date: "",
    time: "",
    deals: []
};

let deals = {
    glowDeal: {
        name: "Glow & shine Deal",
        image: "glowdeal.jpeg",
        description: "Facial, manicure, and pedicure for a fresh and glowing look.",
        oldPrice: 5200,
        price: 3999
    },
    hairCareDeal: {
        name: "Hair Care Deal",
        image: "hairdeal.jpeg",
        description: "Haircut, hair spa and blow dry for beautiful and healthy hair.",
        oldPrice: 4500,
        price: 3499
    },
    nailsDeal: {
        name: "Nails Beauty Deal",
        image: "naildeal.png",
        description: "Manicure, pedicure and beautiful nail art at a special price.",
        oldPrice: 4200,
        price: 2999
    },
    partyReadyDeal: {
        name: "Party Ready Deal",
        image: "partydeal.jpeg",
        description: "Party Makeup, hair styling and nail art at a special price.",
        oldPrice: 8500,
        price: 7000
    },
    bridalDeal: {
        name: "Bridal Beauty Deal",
        image: "bridaldeal.jpg",
        description: "Bridal makeup, hair styling and manicure for your big day.",
        oldPrice: 38000,
        price: 32999
    },
    selfCareDeal: {
        name: "Complete Self-Care Deal",
        image: "selfcaredeal.jpg",
        description: "Facial, hair spa, manicure, pedicure and waxing for complete self-care.",
        oldPrice: 14000,
        price: 10999
    }
}
let dealCards = document.getElementById("dealCards");
let dealsArray = [];
for(let key in deals) {
    let deal = deals[key];
      dealsArray.push(`
        <div class="deal-card">
           <img src="${deal.image}" alt="${deal.name}">
           <div class="deal-details">
              <h3>${deal.name}</h3>
              <p>${deal.description}</p>
              <div class="deal-price">
              <span class="old-price">${deal.oldPrice}</span>
              <span class="new-price">${deal.price}</span>
              </div>
              <button onclick="bookDeal('${key}')">Book Now</button>
            </div> 
        </div>        
        `)
}
dealCards.innerHTML = dealsArray.join("");

function bookDeal(dealKey) {
    let selectedDeal = deals[dealKey];
    let alreadyAdded = user.deals.some(function(item) {
        return item.name === selectedDeal.name;
    });
    if (alreadyAdded) {
        alert("This deal is already added!");
        return;
    }
    user.deals.push(selectedDeal);
    showBookedDeals();
    alert(selectedDeal.name + " added successfully!");
    console.log(user);
}

let services = {
    nailArt: {
        name: "Nail Art",
        image: "nailart.png",
        description: "Creative and beautiful nail designs for every occasion.",
        price: 2000
    },
     manicureWithNailArt: {
        name: "Manicure with Nail Art",
        image: "manicure-nailart.png",
        description: "Complete manicure with creative and beautiful nail art.",
        price: 2500
    },
    manicure: {
        name: "Manicure",
        image: "manicure.jpg",
        description: "Beautiful nails with the perfect care and finish.",
        price: 1500
    },
    pedicure: {
        name: "Pedicure",
        image: "pedicure.png",
        description: "Relax your feet with our soothing pedicure.",
        price: 1200
    },
     haircut: {
        name: "Haircut & Styling",
        image: "haircut.png",
        description: "From trendy cuts to perfect styling, we've got you.",
        price: 1500
    },
    hairColor: {
        name: "Hair Color",
        image: "haircolor.jpg",
        description: "Add life to your hair with beautiful color shades.",
        price: 4000
    },
    keratinTreatment: {
        name: "Keratin Treatment",
        image: "keratin.jpg",
        description: "Smooth and manageable hair with our professional keratin treatment.",
        price: 10000
    },
    hairSpa: {
        name: "Hair Spa",
        image: "hairspa.jpg",
        description: "Relaxing hair spa treatment for healthy and nourished hair.",
        price: 3000
    },
    hairTreatment: {
        name: "Hair Treatment",
        image: "hairtreatment.png",
        description: "Professional treatment to improve the health and texture of your hair.",
        price: 5000
    },
       hairWash: {
        name: "Hair Wash & Blow Dry",
        image: "hairwash.jpg",
        description: "Fresh hair wash followed by professional blow drying and styling.",
        price: 2000
    },
    bridalMakeup: {
        name: "Bridal Makeup",
        image: "bridal.png",
        description: "Perfect bridal makeup for your special day.",
        price: 30000
    },
    partyMakeup: {
        name:"Party Makeup",
        image: "party.png",
        description: "Beautifull makeup for parties and special occasions.",
        price: 5000
    },
    casualMakeup: {
        name: "Casual Makkeup",
        image: "casual.png",
        description: "Simple and elegant makeup for everyday occasions.",
        price: 3000
    },
    engagementMakeup: {
        name: "Engagement Makeup",
        image: "engagement.png",
        description: "Elegant makeup for your engagement day.",
        price: 7000
    },
    eyebrowThreading: {
        name: "Eyebrow Threading",
        image: "eyebrow.png",
        description: "Professional eyebrow threading for a clean and defined look.",
        price: 300
    },
    upperLips: {
        name: "Upper Lips",
        image: "upperlips.png",
        description: "Quick and professional upper lip threading service.",
        price: 200
    },
    eyebrowTint: {
        name: "Eyebrow Tint",
        image: "eyebrowtint.png",
        description: "Enhance your brows with a natural-looking eyebrow tint.",
        price: 800
    },
    eyelashExtensions: {
        name: "Eyelash Extensions",
        image: "eyelashextentions.png",
        description: "Beautiful eyelash extensions for a fuller and elegant look.",
        price: 4000
    },
    footSpa: {
        name: "Foot Spa",
        image: "footspa.png",
        description: "Relax and refresh your feet with our soothing foot spa.",
        price: 2500
    },
    halfWaxing: {
        name: "Half Body Waxing",
        image: "halfwaxing.jpg",
        description: "Professional waxing service.",
        price: 3500
    },
    fullWaxing: {
        name: "Full Body Waxing",
        image: "fullwaxing.png",
        description: "Professional waxing service.",
        price: 5000
    },
    armsWaxing: {
        name: "Arms Waxing",
        image: "armswaxing.png",
        description: "Professional arms wwaxing service.",
        price: 1500
    },
     bodyScrub: {
        name: "Body Scrub",
        image: "bodyscrub.png",
        description: "Exfoliate and refresh your skin with our relaxing body scrub.",
        price: 3500
    },
    bodyPolish: {
        name: "Body Polish",
        image: "bodypolish.png",
        description: "Give your skin a smooth and glowing look with our body polish.",
        price: 4500
    },
     facial: {
        name: "Facial",
        image: "facial.jpg",
        description: "Rejuvenate your skin with our luxury facial treatments.",
        price: 2500
    },
    hydraFacial6: {
        name: "Hydra Facial-6 Steps",
        image: "hydrafacial6.jpeg",
        description: "A refreshing 6-steps facial for deep cleansing and glowingg skin.",
        price: 6000
    },
    hydraFacial12: {
        name: "Hydra Facial-12 Steps",
        image: "hydrafacial12.png",
        description: "A complete 12-step luxury facial for deep cleansing and skin care.",
        price: 12000
    }
};
let categories = {
    hair: {
        name: "Hair",
        image: "haircolor.jpg",
        services: [
            "haircut",
            "hairColor",
            "hairSpa",
            "hairTreatment",
            "keratinTreatment",
            "hairWash"
        ]
    },
    nails: {
        name: "Nails",
        image: "nailart.png",
        services: [
            "manicure",
            "pedicure",
            "nailArt",
            "manicureWithNailArt"
        ]
    },
    skin: {
        name: "Skin & Facial",
        image: "facial.jpg",
        services: [
            "facial",
            "hydraFacial6",
            "hydraFacial12",
            "bodyScrub",
            "bodyPolish"
        ]
    },
    threading: {
        name: "Threading & Beauty",
        image: "beauty.png",
        services: [
            "eyebrowThreading",
            "upperLips",
            "eyebrowTint",
            "eyelashExtensions"
        ]
    },
    makeup: {
        name: "Makeup",
        image: "party.png",
        services: [
            "bridalMakeup",
            "partyMakeup",
            "casualMakeup",
            "engagementMakeup"
        ]
    },
    body: {
        name: "Body Care",
        image: "fullwaxing.png",
        services: [
            "fullWaxing",
            "halfWaxing",
            "armsWaxing",
            "footSpa"
        ]
    }
};
let categorySelect = document.getElementById("category");
let categoryOptions = [];
categoryOptions.push(`
    <option value="">Choose a category</option>
`);
for (let key in categories) {
    let category = categories[key];
    categoryOptions.push(`
        <option value="${key}">
            ${category.name}
        </option>
    `);
}
categorySelect.innerHTML = categoryOptions.join("");

function showCategoryServices() {
    let selectedCategory = document.getElementById("category").value;
    let serviceSelect = document.getElementById("service");
    let serviceOptions = [];
    if (selectedCategory === "") {
        serviceOptions.push(`
            <option value="">First choose a category</option>
        `);
        serviceSelect.disabled = true;
    } else {
               serviceOptions.push(`
            <option value="">Choose a service</option>
        `);
        let categoryServices = categories[selectedCategory].services;
        for (let i = 0; i < categoryServices.length; i++) {
            let serviceKey = categoryServices[i];
            let service = services[serviceKey];
            serviceOptions.push(`
                <option value="${service.name}">
                    ${service.name} - Rs. ${service.price.toLocaleString()}
                </option>
            `);
        }
        serviceSelect.disabled = false;
    }
    serviceSelect.innerHTML = serviceOptions.join("");
}

let serviceCards = document.getElementById("serviceCards");
let categorykeys =Object.keys(categories);
let categoryCardsArray = [];
for (let i=0; i<categorykeys.length; i++) {
    let key = categorykeys[i]
    let category =categories[key];
    categoryCardsArray.push(`
        <div class="category-card" onclick="openCategory('${key}')">
          <img src="${category.image}" alt="${category.name}">
          <div class="category-content">
             <h3>${category.name}</h3>
             <p>Explor our ${category.name.toLowerCase()}services</p>
             <span>View Services <i class="fa-solid fa-arrow-right"></i></span>
            </div>
        </div>     
    `);
}
serviceCards.innerHTML = categoryCardsArray.join("");

function openCategory(categoryKey) {
    let category = categories[categoryKey];
    let modal = document.getElementById("serviceModal");
    let modalTitle = document.getElementById("modalTitle");
    let modalServices = document.getElementById("modalServices");
    modalTitle.textContent = category.name;
    let servicesArray = [];
    for (let i = 0; i < category.services.length; i++) {
        let serviceKey = category.services[i];
        let service = services[serviceKey];
        servicesArray.push(`
            <div class="modal-service-card">
                <img src="${service.image}" alt="${service.name}">
                <div class="modal-service-content">
                    <h3>${service.name}</h3>
                    <p>${service.description}</p>
                    <span>
                        Rs. ${service.price.toLocaleString()}
                    </span>
                </div>
            </div>
        `);
    }
    modalServices.innerHTML = servicesArray.join("");
    modal.classList.add("active");
}
function closeServiceModal() {
    document.getElementById("serviceModal")
        .classList.remove("active");
}

let allServiceCards = document.getElementById("allServiceCards");
let allCardsArray = [];
for (let categoryKey in categories) {
    let category = categories[categoryKey];
    allCardsArray.push(`
        <div class="all-category">
            <div class="all-category-title">
                <h3>${category.name}</h3>
            </div>
            <div class="all-category-services">
    `);
    for (let i = 0; i < category.services.length; i++) {
        let serviceKey = category.services[i];
        let service = services[serviceKey];
        allCardsArray.push(`
            <div class="all-service-card">
                <img src="${service.image}" 
                     alt="${service.name}">
                <div class="all-service-content">
                    <h4>${service.name}</h4>
                    <p>${service.description}</p>
                    <span>
                        Rs. ${service.price.toLocaleString()}
                    </span>
                </div>
            </div>
        `);
    }
    allCardsArray.push(`
            </div>
        </div>
    `);
}
allServiceCards.innerHTML = allCardsArray.join("");

function showAllServices() {
    document.getElementById("services").classList.add("hide");
    document.getElementById("allServices").classList.add("active");
}
function closeAllServices() {
    document.getElementById("allServices").classList.remove("active");
    document.getElementById("services").classList.remove("hide");
}

function openAppointment() {
    document.getElementById("appointmentModal").style.display ="flex";
    document.getElementById("appointmentForm").style.display = "block";
    document.getElementById("successMessage").style.display = "none";
}
function closeAppointment() {
    document.getElementById("appointmentModal").style.display ="none";
}
function goToServices () {
    document.getElementById("services").scrollIntoView({
        behavior: "smooth"
    })
}
function bookAppointment(event) {
    event.preventDefault();
    user.name = document.getElementById("name").value;
    user.phone = document.getElementById("phone").value;
    user.email = document.getElementById("email").value;
    user.service = document.getElementById("service").value;
    user.date = document.getElementById("date").value;
    user.time = document.getElementById("time").value;
    console.log(user);
    document.getElementById("appointmentForm").style.display = "none";

    document.getElementById("resultName").textContent = user.name;
    document.getElementById("resultPhone").textContent = user.phone;
    document.getElementById("resultEmail").textContent = user.email;
    document.getElementById("resultService").textContent = user.service;
    document.getElementById("resultDate").textContent =user.date;
    document.getElementById("resultTime").textContent =user.time;

    document.getElementById("successMessage").style.display = "block";
}
showBookedDeals();
console.log(user);

function showBookedDeals () {
    let bookedDeals = document.getElementById("bookedDeals");
    let dealsHTML = [];
    if(user.deals.length === 0) {
        dealsHTML = `
        <p class="no-deal"> No deals selected yet.</p>
        `;
    } else {
        for(let i = 0; i < user.deals.length; i++) {
            let deal = user.deals[i];
            dealsHTML.push (`
                <div class="booked-deal-card">
                   <img src="${deal.image}" alt= "${deal.name}">
                   <div class="booked-deal-info"> 
                      <h4>${deal.name}</h4>
                      <p>${deal.description}</p>
                      <span> Rs. ${deal.price} </span>
                    </div>
                    <button onclick="removeDeal(${i})">
                    <i class="fa-solid fa-trash"></i> </button>
                </div>
            `)
        }
        dealsHTML = dealsHTML.join("");
    }
    bookedDeals.innerHTML = dealsHTML;
}
function removeDeal(index) {
    user.deals.splice(index, 1);
    showBookedDeals();
}
function goToDeals() {
    closeAppointment();
    document.getElementById("deal").scrollIntoView({
        behavior: "smooth"
    });
}

function subscribeNewsletter() {
    let email = document.getElementById("newsletterEmail").value;
    let message = document.getElementById("subscribeMessage");
    if (email === "") {
        message.textContent = "Please enter your email!";
        message.style.color = "white";
        return;
    }
    message.textContent = "Subscribed Successfully!";
    message.style.color = "white";
    document.getElementById("newsletterEmail").value = "";
}