

// Selector Names
const floatingContainer = document.querySelector(".floating-container");
const backgroundAudio = document.querySelector("#background-audio");
const petals = document.querySelectorAll(".petal");
const sendFreeButton = document.querySelector("#send-free");
const keepCloseButton = document.querySelector("#keep-close");
const finalMessage = document.querySelector(".final-message");
let draggedPetal = null;
let dragStartX = 0;
let dragStartY = 0;


// Audio Autoplay
function playAudio() {
    backgroundAudio.play().catch(function (error) {
        console.error("Could not play audio:", error);
    });
}

// Music
playAudio();
document.addEventListener("click", playAudio, { once: true });

// Keyboard Shortcuts + Reload
document.addEventListener("keydown", function (event) {
    const number = Number(event.key);

    if (number === 0) {
        window.location.reload();
        return;
    }

    if (isNaN(number) || number < 1 || number > petals.length || draggedPetal !== null) {
        return;
    }

    const petal = petals[number - 1];

    if (!petal.isConnected || petal.classList.contains("dropped")) {
        return;
    }

    petal.style.animationPlayState = "paused";
    dropPetal(petal);
});

// Petal Numbers
for (let i = 0; i < petals.length; i += 1) {

    petals[i].dataset.number = i + 1;
    petals[i].addEventListener("pointerdown", startDragging);
}

// Floating Petal Randomizer
function randomNumber(minimum, maximum) {
    return Math.random() * (maximum - minimum) + minimum;
}

function addFloatingImages(count) {
    for (let i = 0; i < count; i += 1) {
        const image = document.createElement("img");
        image.className = "floating";
        image.src = "assets/img/floating.png";
        image.alt = "Background Petals";
        image.style.left = randomNumber(0, 100) + "vw";
        image.style.width = randomNumber(5, 15) + "px";
        image.style.animationDelay = randomNumber(-8, 0) + "s";
        floatingContainer.appendChild(image);
    }
}

addFloatingImages(Math.floor(Math.random() * 21) + 20);

// Active Dragging
function startDragging(event) {
    event.preventDefault();
    draggedPetal = event.currentTarget;
    dragStartX = event.clientX;
    dragStartY = event.clientY;

    draggedPetal.classList.add("dragging");
    draggedPetal.style.animationPlayState = "paused";
}

// Post Dragging
function dropPetal(petal) {
    if (petal === null) {
        return;
    }
    const fact = document.querySelector("#petal-line-" + petal.dataset.number);
    fact.hidden = false;
    petal.classList.remove("dragging");
    petal.classList.add("dropped");
    petal.style.left = "";
    petal.style.top = "";
    sendFreeButton.disabled = false;
    keepCloseButton.disabled = false;
    draggedPetal = null;
}

// Zoomed in Size
function movePetal(event) {
    if (draggedPetal === null) {
        return;
    }
    const distanceX = event.clientX - dragStartX;
    const distanceY = event.clientY - dragStartY;
    draggedPetal.style.left = "calc(50% + " + distanceX + "px)";
    draggedPetal.style.top = "calc(50% + " + distanceY + "px)";
}


// Finish Dragging
function finishDragging() {
    dropPetal(draggedPetal);
}

document.addEventListener("pointermove", movePetal);
document.addEventListener("pointerup", finishDragging);
document.addEventListener("pointercancel", finishDragging);

// Close out petal
function removeCenteredPetal() {
    const petal = document.querySelector(".petal.dropped");

    if (petal === null) {
        return false;
    }

    const fact = document.querySelector("#petal-line-" + petal.dataset.number);
    fact.hidden = true;
    petal.remove();

    const noCenteredPetals = document.querySelector(".petal.dropped") === null;
    sendFreeButton.disabled = noCenteredPetals;
    keepCloseButton.disabled = noCenteredPetals;
    return true;
}

// Final Thoughts
function showFinalMessage() {
    floatingContainer.remove();
    document.querySelector("h1").remove();
    document.querySelector(".instructions").remove();
    document.querySelector(".flower").remove();
    document.querySelector(".actions").remove();
    finalMessage.hidden = false;
}

// Send Free Button
sendFreeButton.addEventListener("click", function () {
    if (!removeCenteredPetal()) {
        return;
    }

    if (document.querySelector(".petal") === null) {
        showFinalMessage();
        return;
    }

    addFloatingImages(floatingContainer.children.length);
});

// Keep Close Button
keepCloseButton.addEventListener("click", function () {
    if (!removeCenteredPetal()) {
        return;
    }

    if (document.querySelector(".petal") === null) {
        showFinalMessage();
        return;
    }

    const newFloatingCount = Math.floor(floatingContainer.children.length / 2);

    while (floatingContainer.children.length > newFloatingCount) {
        floatingContainer.lastElementChild.remove();
    }
});
