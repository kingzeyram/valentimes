const envelope = document.getElementById("envelope-container");
const letter = document.getElementById("letter-container");
const windowBox = document.getElementById("letter-window");

const yes = document.getElementById("yes");
const no = document.getElementById("no");

const title = document.getElementById("letter-title");
const cat = document.getElementById("cat");
const finalText = document.getElementById("final-text");
const buttons = document.querySelector(".buttons");

envelope.onclick = () => {
    envelope.style.display = "none";
    letter.style.display = "flex";

    // Make the letter bounce
    const letterWindow = document.getElementById("letter-window");
    letterWindow.classList.add("bounce");
};
const envelopeContainer = document.getElementById("envelope-container");
envelopeContainer.classList.add("shake");

// NO runs away
no.onmouseover = () => {
    const maxX = 200;
    const maxY = 200;

    const x = Math.random() * maxX - maxX / 2;
    const y = Math.random() * maxY - maxY / 2;

    no.style.transform = `translate(${x}px, ${y}px)`;
};


// YES click — rainbow on WINDOW (VISIBLE)
yes.onclick = () => {
    const audio = document.getElementById("love-sound");

    // 🎵 Play music
    audio.currentTime = 0;
    audio.play();
    // Stop the letter from bouncing
    const letterWindow = document.getElementById("letter-window");
    letterWindow.classList.remove("bounce");

    // 💃 Switch to slideshow instead of dancing cat
    title.textContent = "Heres some pictures of us together!";
    buttons.style.display = "none";
    finalText.style.display = "block";

    // Array of 14 images for the slideshow
    const slideshowImages = [
        "img1.jpeg", "img2.jpeg", "img3.jpeg", "img4.jpeg", "img5.jpeg", "img6.jpeg",
        "img7.jpeg", "img8.jpeg", "img9.jpeg", "img10.jpeg", "img11.jpeg", "img12.jpeg",
        "img13.jpeg", "img14.jpeg", "img15.jpeg", "img16.jpeg", "img17.jpeg", "img18.jpeg"
    ];

    let index = 0;
    cat.src = slideshowImages[index];
    cat.style.display = "block";

    const slideshowInterval = setInterval(() => {
        index = (index + 1) % slideshowImages.length;
        cat.src = slideshowImages[index];
    }, 10000); // change every 1 second (adjust for smoothness)

    // 🌈 Rainbow while music plays
    const colors = ["#ffb3c6", "#ffd6a5", "#fdffb6", "#caffbf", "#bdb2ff"];
    let i = 0;
    const rainbow = setInterval(() => {
        windowBox.style.backgroundColor = colors[i];
        i = (i + 1) % colors.length;
    }, 500);

    // 💖 Floating hearts
    const heartsContainer = document.getElementById("hearts-container");
    const heartInterval = setInterval(() => {
        const heart = document.createElement("div");
        heart.className = "heart";
        heart.textContent = "💖";
        heart.style.left = Math.random() * 100 + "vw";
        heart.style.animationDuration = 2 + Math.random() * 2 + "s";
        heartsContainer.appendChild(heart);

        setTimeout(() => heart.remove(), 4000);
    }, 300);

    // 🛑 Stop effects WHEN music ends
    // 🛑 Stop effects WHEN music ends
    audio.onended = () => {
        clearInterval(rainbow);
        clearInterval(heartInterval);
        clearInterval(slideshowInterval); // stop slideshow

        // Clear window background
        windowBox.style.backgroundImage = "none";
        windowBox.style.backgroundColor = "#fff"; // optional, white background

        // Hide slideshow image
        cat.style.display = "none";
        title.style.display = "none";

        // Hide final text
        finalText.style.display = "none";

        // Display thank you message
        const thankYou = document.createElement("p");
        thankYou.textContent = "Thank you for accepting to spend Valentine's with me! 💖";
        thankYou.style.fontSize = "28px";
        thankYou.style.textAlign = "center";
        thankYou.style.padding = "20px";
        thankYou.style.color = "#ff4d6d"; // romantic color
        thankYou.style.fontWeight = "bold";

        windowBox.appendChild(thankYou);
    };

};



