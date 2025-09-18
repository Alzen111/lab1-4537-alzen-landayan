import { TITLE, NAME } from "../lang/messages/en/user.js";

export class Displayer {
    display() {
        const titleEl = document.getElementById("title");
        const nameEl = document.getElementById("name");

        if (titleEl) titleEl.innerText = TITLE;
        if (nameEl) nameEl.innerText = NAME;
    }

    load() {
        throw new Error("Abstract method");
    }

    displayTime() {
        throw new Error("Abstract method");
    }
}

window.addEventListener("DOMContentLoaded", () => {
    const displayer = new Displayer();
    displayer.display();
});
