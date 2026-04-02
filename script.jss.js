class PrintJob {
    constructor(id, name, pages) {
        this.id = id;
        this.name = name;
        this.pages = pages;
        this.time = new Date().toLocaleTimeString();
    }
}

class Queue {
    constructor() {
        this.items = [];
        this.id = 1;
    }

    enqueue(name, pages) {
        const job = new PrintJob(this.id++, name, pages);
        this.items.push(job);
    }

    dequeue() {
        if (this.isEmpty()) return null;
        return this.items.shift();
    }

    isEmpty() {
        return this.items.length === 0;
    }

    size() {
        return this.items.length;
    }
}

const queue = new Queue();

/* UI FUNCTIONS */

function enqueue() {
    const name = document.getElementById("jobName").value.trim();
    const pages = document.getElementById("pages").value;

    if (!name || pages <= 0) {
        setStatus("❌ Invalid input");
        return;
    }

    queue.enqueue(name, pages);
    setStatus("✅ Job added to queue");

    clearInputs();
    render();
}

function dequeue() {
    const job = queue.dequeue();

    if (!job) {
        setStatus("❌ Queue is empty");
        return;
    }

    document.getElementById("currentJob").innerText =
        `Printing: ${job.name} (${job.pages} pages)`;

    setStatus("🖨️ Processing job...");
    render();
}

function render() {
    const list = document.getElementById("queueList");
    const count = document.getElementById("count");
    const empty = document.getElementById("empty");

    list.innerHTML = "";

    if (queue.isEmpty()) {
        empty.style.display = "block";
    } else {
        empty.style.display = "none";

        queue.items.forEach(job => {
            const li = document.createElement("li");
            li.innerHTML = `
                <strong>#${job.id} ${job.name}</strong><br>
                Pages: ${job.pages} | Added: ${job.time}
            `;
            list.appendChild(li);
        });
    }

    count.innerText = queue.size();
}

/* Helpers */
function setStatus(msg) {
    document.getElementById("status").innerText = msg;
}

function clearInputs() {
    document.getElementById("jobName").value = "";
    document.getElementById("pages").value = "";
}