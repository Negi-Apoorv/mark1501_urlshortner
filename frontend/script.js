/**********************************************************
 * UI STATE
 **********************************************************/
let currentState = "home"; 
// "home" | "shorten" | "open"

const shortenSection = document.getElementById("shortenSection");
const openSection = document.getElementById("openSection");

const shortenArrow = document.getElementById("shortenArrow");
const openArrow = document.getElementById("openArrow");

/**********************************************************
 * SECTION CLICKS (HOME ONLY)
 **********************************************************/
shortenSection.addEventListener("click", () => {
    if (currentState === "home") {
        expandShorten();
    }
});

openSection.addEventListener("click", () => {
    if (currentState === "home") {
        expandOpen();
    }
});

/**********************************************************
 * ARROW CLICKS
 **********************************************************/
shortenArrow.addEventListener("click", (e) => {
    e.stopPropagation();

    if (currentState === "home") {
        expandShorten();
    } else if (currentState === "shorten") {
        expandOpen();
    }
});

openArrow.addEventListener("click", (e) => {
    e.stopPropagation();

    if (currentState === "home") {
        expandOpen();
    } else if (currentState === "open") {
        expandShorten();
    }
});

/**********************************************************
 * STATE TRANSITIONS
 **********************************************************/
function expandShorten() {
    shortenSection.classList.add("expanded");
    shortenSection.classList.remove("collapsed");

    openSection.classList.add("collapsed");
    openSection.classList.remove("expanded");

    shortenArrow.textContent = "←";
    openArrow.textContent = "←";

    currentState = "shorten";
}

function expandOpen() {
    openSection.classList.add("expanded");
    openSection.classList.remove("collapsed");

    shortenSection.classList.add("collapsed");
    shortenSection.classList.remove("expanded");

    openArrow.textContent = "→";
    shortenArrow.textContent = "→";

    currentState = "open";
}

/**********************************************************
 * BACKEND INTEGRATION (NO CORS)
 **********************************************************/

// POST /api/shorten
function shortenUrl() {
    const input = document.getElementById("urlInput");
    const result = document.getElementById("shortenResult");

    const longUrl = input.value.trim();

    if (!longUrl) {
        result.innerHTML = "<span style='color:red'>Please enter a URL</span>";
        result.style.display = "block";
        return;
    }

    fetch("/api/shorten", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ original: longUrl })
    })
    .then(res => res.json())
    .then(data => {
        if (data.error) {
            result.innerHTML = `<span style="color:red">${data.error}</span>`;
        } else {
            result.innerHTML = `
                Short URL:
                <a href="${data.short_url}" target="_blank">
                    ${data.short_url}
                </a>
            `;
        }
        result.style.display = "block";
    })
    .catch((err) => {
        console.error(err);
        result.innerHTML = "<span style='color:red'>Server error</span>";
        result.style.display = "block";
    });
}

// GET /<pipiurl>
function openUrl() {
    const input = document.getElementById("shortUrlInput");
    const shortUrl = input.value.trim();

    if (!shortUrl) {
        alert("Please enter a short URL");
        return;
    }

    window.open(shortUrl, "_blank");
}
