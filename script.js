// THEME CHANGE

document.getElementById("theme").addEventListener("change", function() {
    document.body.setAttribute("data-theme", this.value);
});


// FONT CHANGE

document.getElementById("font").addEventListener("change", function() {
    document.body.style.fontFamily = this.value;
});


// THREE LANGUAGE SUPPORT

const translations = {

    en: {
        home: "Home",
        characters: "Characters",
        videos: "Videos",
        game: "Game",
        welcome: "Welcome to Shinchan Fun World!",
        description: "Enjoy funny characters, cartoon videos, voices and exciting games!",
        explore: "Explore Characters",
        characterTitle: "⭐ Cartoon Characters",
        videoTitle: "🎬 Cartoon Video Zone"
    },

    ta: {
        home: "முகப்பு",
        characters: "கதாபாத்திரங்கள்",
        videos: "வீடியோக்கள்",
        game: "விளையாட்டு",
        welcome: "ஷின்சான் உலகத்திற்கு வரவேற்கிறோம்!",
        description: "கதாபாத்திரங்கள், வீடியோக்கள், குரல்கள் மற்றும் விளையாட்டுகளை மகிழுங்கள்!",
        explore: "கதாபாத்திரங்களைப் பாருங்கள்",
        characterTitle: "⭐ கார்ட்டூன் கதாபாத்திரங்கள்",
        videoTitle: "🎬 கார்ட்டூன் வீடியோ பகுதி"
    },

    hi: {
        home: "होम",
        characters: "पात्र",
        videos: "वीडियो",
        game: "खेल",
        welcome: "शिनचैन की दुनिया में आपका स्वागत है!",
        description: "कार्टून पात्र, वीडियो, आवाज़ और मजेदार खेलों का आनंद लें!",
        explore: "पात्र देखें",
        characterTitle: "⭐ कार्टून पात्र",
        videoTitle: "🎬 कार्टून वीडियो"
    }
};

document.getElementById("language").addEventListener("change", function() {

    const t = translations[this.value];

    document.querySelectorAll("nav a").forEach((link, index) => {
        link.textContent = [
            t.home, t.characters, t.videos, t.game
        ][index];
    });

    document.getElementById("welcome").textContent = t.welcome;
    document.getElementById("description").textContent = t.description;
    document.getElementById("explore").textContent = t.explore;
    document.getElementById("characterTitle").textContent = t.characterTitle;
    document.getElementById("videoTitle").textContent = t.videoTitle;

});


// CHARACTER DETAILS

const characters = {
    shinchan: "Shinchan is a funny and naughty five-year-old boy.",
    himawari: "Himawari is Shinchan's younger sister.",
    misae: "Misae is Shinchan and Himawari's mother.",
    hiroshi: "Hiroshi is Shinchan's father.",
    shiro: "Shiro is the Nohara family's pet dog.",
    kazama: "Kazama is one of Shinchan's friends."
};

function showCharacter(name) {

    document.getElementById("characterInfo").innerHTML =
        "<h2>" + name.toUpperCase() + "</h2><p>" +
        characters[name] + "</p>";
}


// VOICE PLAYBACK

function speak(text) {

    if (!("speechSynthesis" in window)) {
        alert("Voice is not supported in this browser.");
        return;
    }

    speechSynthesis.cancel();

    const voice = new SpeechSynthesisUtterance(text);

    voice.lang = document.getElementById("language").value === "ta"
        ? "ta-IN"
        : document.getElementById("language").value === "hi"
        ? "hi-IN"
        : "en-US";

    voice.rate = 0.9;

    speechSynthesis.speak(voice);
}


// SHINCHAN GAME

let playerPosition = 45;
let score = 0;
let gameRunning = false;
let gameInterval;
let snacks = [];

const gameArea = document.getElementById("gameArea");
const player = document.getElementById("player");

function movePlayer(direction) {

    if (!gameRunning) return;

    playerPosition += direction * 5;
    playerPosition = Math.max(0, Math.min(88, playerPosition));

    player.style.left = playerPosition + "%";
}

document.addEventListener("keydown", function(e) {

    if (e.key === "ArrowLeft") movePlayer(-1);
    if (e.key === "ArrowRight") movePlayer(1);

});

function startGame() {

    if (gameRunning) return;

    score = 0;
    snacks.forEach(s => s.remove());
    snacks = [];

    document.getElementById("score").textContent = score;

    playerPosition = 45;
    player.style.left = "45%";

    gameRunning = true;

    gameInterval = setInterval(() => {

        const snack = document.createElement("div");

        snack.className = "snack";
        snack.textContent = "🍪";
        snack.style.left = Math.random() * 90 + "%";

        gameArea.appendChild(snack);
        snacks.push(snack);

        let position = 0;

        const fall = setInterval(() => {

            if (!gameRunning) {
                clearInterval(fall);
                snack.remove();
                return;
            }

            position += 5;
            snack.style.top = position + "px";

            const snackX = snack.offsetLeft;
            const playerX = player.offsetLeft;

            if (position > 240 &&
                position < 280 &&
                Math.abs(snackX - playerX) < 55) {

                score += 10;

                document.getElementById("score").textContent = score;

                clearInterval(fall);
                snack.remove();
                snacks = snacks.filter(s => s !== snack);

            }

            if (position > 300) {
                clearInterval(fall);
                snack.remove();
                snacks = snacks.filter(s => s !== snack);
            }

        }, 60);

    }, 1200);

    setTimeout(() => {

        gameRunning = false;
        clearInterval(gameInterval);

        alert("Game Over! Your Score: " + score);

    }, 30000);

}


// QUIZ

function checkAnswer(answer) {

    const result = document.getElementById("quizResult");

    if (answer === "Himawari") {
        result.textContent = "🎉 Correct Answer!";
    } else {
        result.textContent = "❌ Try Again!";
    }

}