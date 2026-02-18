let timer;

function calculateAge() {
    clearInterval(timer);

    const start = new Date(startDate.value);
    const end = new Date(endDate.value || new Date());

    const diff = end - start;

    const sec = Math.floor(diff / 1000);
    const min = Math.floor(sec / 60);
    const hr  = Math.floor(min / 60);
    const day = Math.floor(hr / 24);
    const week = Math.floor(day / 7);
    const month = Math.floor(day / 30);
    const year = Math.floor(day / 365);

    update(year, month, week, day, hr, min, sec);

    timer = setInterval(() => {
        const now = new Date();
        const liveSec = Math.floor((now - start) / 1000);
        update(year, month, week, day, hr, min, liveSec);
    }, 1000);
}

function update(y, m, w, d, h, mi, s) {
    result.innerHTML = `
        <b>Years:</b> ${y}<br>
        <b>Months:</b> ${m}<br>
        <b>Weeks:</b> ${w}<br>
        <b>Days:</b> ${d}<br>
        <b>Hours:</b> ${h}<br>
        <b>Minutes:</b> ${mi}<br>
        <b>Seconds (Live):</b> ${s}
    `;
}
