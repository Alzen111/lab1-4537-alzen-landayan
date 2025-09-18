// Chat gpt was used to help write this code.
import { Displayer } from "/js/displayer.js";

class Reader extends Displayer {
    load() {
        const outputDiv = document.getElementById("read");
        if (!outputDiv) return;

        outputDiv.innerHTML = "";

        const keys = [];
        for (let i = 0; i < localStorage.length; i++) {
            const k = localStorage.key(i);
            if (!isNaN(k)) keys.push(k);
        }

        keys.sort((a, b) => parseInt(a) - parseInt(b));

        keys.forEach(key => {
            const value = localStorage.getItem(key);
            const p = document.createElement("p");
            p.textContent = value;
            p.id = "read-card"
            outputDiv.appendChild(p);
        });
    }

    displayTime() {
        const timeEl = document.getElementById("read-time");
        if (!timeEl) return;

        const now = new Date();
        const hours = String(now.getHours()).padStart(2, '0');
        const minutes = String(now.getMinutes()).padStart(2, '0');
        const seconds = String(now.getSeconds()).padStart(2, '0');

        timeEl.innerText = `Updated at: ${hours}:${minutes}:${seconds}`;
    }
}

window.addEventListener("DOMContentLoaded", () => {
    const reader = new Reader();
    reader.displayTime();
    reader.load();

    setInterval(() => {
        reader.displayTime();
        reader.load();
    }, 2000);
});
