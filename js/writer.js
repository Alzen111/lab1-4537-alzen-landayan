// Chat gpt was used to help write this code.
import { Displayer } from "./displayer.js"

class Writer extends Displayer {
    write(key, value) {
        localStorage.setItem(key, value);
    }

    add(initialValue = "", key = null) {
        const box = document.createElement("div");

        const input = document.createElement("input");
        input.type = "text";
        input.value = initialValue;
        input.id = "write-card"

        if (!key) {
            let maxKey = 0;
            for (let i = 0; i < localStorage.length; i++) {
                const k = localStorage.key(i);
                if (!isNaN(k)) maxKey = Math.max(maxKey, parseInt(k, 10));
            }
            key = (maxKey + 1).toString();
        }

        input.dataset.key = key;

        this.write(key, input.value);

        input.addEventListener("input", () => this.write(key, input.value));

        const remove = document.createElement("button");
        remove.textContent = "Remove";
        remove.id = "remove-btn"
        remove.onclick = () => this.remove(box, key);

        box.appendChild(input);
        box.appendChild(remove);

        document.getElementById("writing").appendChild(box);
    }



    remove(box, key) {
        localStorage.removeItem(key);
        box.remove();
    }

    load() {
        const writingDiv = document.getElementById("writing");
        if (!writingDiv) return;

        const inputs = Array.from(writingDiv.querySelectorAll("input"));

        inputs.forEach(input => {
            const key = input.dataset.key;
            if (!localStorage.getItem(key) && document.activeElement !== input && input.value !== "") {
                input.parentElement.remove();
            }
        });

        const keys = [];
        for (let i = 0; i < localStorage.length; i++) {
            const k = localStorage.key(i);
            if (!isNaN(k)) keys.push(k);
        }
        keys.sort((a, b) => parseInt(a) - parseInt(b));

        keys.forEach(key => {
            const value = localStorage.getItem(key);
            const existingInput = writingDiv.querySelector(`input[data-key="${key}"]`);
            if (existingInput) {
                if (existingInput.value !== value && document.activeElement !== existingInput) {
                    existingInput.value = value;
                }
            } else {
                this.add(value, key);
            }
        });
    }

    displayTime() {
        const timeEl = document.getElementById("write-time");
        if (!timeEl) return;

        const now = new Date();
        const hours = String(now.getHours()).padStart(2, '0');
        const minutes = String(now.getMinutes()).padStart(2, '0');
        const seconds = String(now.getSeconds()).padStart(2, '0');

        timeEl.innerText = `Stored at: ${hours}:${minutes}:${seconds}`;
    }
}

window.addEventListener("DOMContentLoaded", () => {
    const writingDiv = document.getElementById("writing");
    let writer;

    if (writingDiv) {
        writer = new Writer();
        writer.displayTime();
        writer.load();


        const addBtn = document.getElementById("add");
        addBtn.id = "add-btn"
        if (addBtn) {
            addBtn.addEventListener("click", () => writer.add());
        }
    }

    if (writer) {
        setInterval(() => {
            writer.displayTime();
            writer.load();
        }, 2000);
    }
});
