
/* =========================
   CANVA LINKS
========================= */

// PORTFOLIO 01
const portfolio1 = {
    title: "Canva Portfolio 01",

    embed: "https://www.canva.com/design/DAHe0MR3yIM/PqebJ8M2PYDz_7-gwg2azA/view?embed",

    share: "https://www.canva.com/design/DAHe0MR3yIM/n53JaMVMBS_LvPp2Tne3Ag/edit"
};


// PORTFOLIO 02
const portfolio2 = {
    title: "Canva Portfolio 02",

    embed: "https://www.canva.com/design/DAHe0efhQuE/FYKYdRU-TDLXo3GEw0dBqw/view?embed",

    share: "https://www.canva.com/design/DAHe0efhQuE/Wp-dnAB1v37Rj7zfQqgXFA/view"
};


/* =========================
   GET ELEMENTS
========================= */

const portfolioButtons = document.querySelectorAll(".portfolio-btn");

const popup = document.getElementById("portfolioPopup");
const closeBtn = document.getElementById("closePortfolio");

const canvaFrame = document.getElementById("canvaFrame");
const canvaTab = document.getElementById("openCanvaTab");

const popupTitle = document.getElementById("popupTitle");


/* =========================
   OPEN PORTFOLIO
========================= */

function openPopup(portfolio) {

    if (
        !portfolio.embed.startsWith("https://www.canva.com/design/DAHe0efhQuE/FYKYdRU-TDLXo3GEw0dBqw/view?embed") ||
        !portfolio.share.startsWith("https://www.canva.com/design/DAHe0efhQuE/Wp-dnAB1v37Rj7zfQqgXFA/edit")
    )

    popupTitle.textContent = portfolio.title;

    canvaFrame.src = portfolio.embed;
    canvaTab.href = portfolio.share;

    popup.classList.add("active");
    popup.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";

    closeBtn.focus();
}


/* =========================
   CLOSE PORTFOLIO
========================= */

function closePopup() {

    popup.classList.remove("active");
    popup.setAttribute("aria-hidden", "true");

    canvaFrame.src = "about:blank";

    document.body.style.overflow = "";
}


/* =========================
   BUTTON EVENTS
========================= */

portfolioButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const number = button.dataset.portfolio;

        if (number === "1") {
            openPopup(portfolio1);
        }

        if (number === "2") {
            openPopup(portfolio2);
        }

    });

});


/* =========================
   CLOSE BUTTON
========================= */

closeBtn.addEventListener("click", closePopup);


/* =========================
   CLICK OUTSIDE
========================= */

popup.addEventListener("click", function(event) {

    if (event.target === popup) {
        closePopup();
    }

});


/* =========================
   ESCAPE KEY
========================= */

document.addEventListener("keydown", function(event) {

    if (
        event.key === "Escape" &&
        popup.classList.contains("active")
    ) {
        closePopup();
    }

});


console.log("NOt sure website loaded successfully!");
