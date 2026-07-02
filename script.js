const selectMenu = document.querySelectorAll('select');
const content = document.querySelector('.content');
const currentTime = document.querySelector('h1');
const setAlarmBtn = document.querySelector('button');

let alarmTime = null;
let isAlarmSet = false;
const ringtone = new Audio('./alarm.mp3');

for (let i = 12; i > 0; i--) {
    const formatted = i < 10 ? "0" + i : i;
    const option = `<option value='${formatted}'>${formatted}</option>`;
    selectMenu[0].firstElementChild.insertAdjacentHTML('afterend', option);
}

for (let i = 59; i >= 0; i--) {
    const formatted = i < 10 ? "0" + i : i;
    const option = `<option value='${formatted}'>${formatted}</option>`;
    selectMenu[1].firstElementChild.insertAdjacentHTML('afterend', option);
}

["AM", "PM"].forEach(period => {
    const option = `<option value='${period}'>${period}</option>`;
    selectMenu[2].firstElementChild.insertAdjacentHTML('afterend', option);
});

setInterval(() => {
    const date = new Date();

    let hour = date.getHours();
    let minute = date.getMinutes();
    let second = date.getSeconds();
    let period = "AM";

    if (hour >= 12) {
        period = "PM";
        hour -= 12;
    }

    if (hour === 0) hour = 12;

    hour = hour < 10 ? "0" + hour : hour;
    minute = minute < 10 ? "0" + minute : minute;
    second = second < 10 ? "0" + second : second;

    currentTime.innerText = `${hour}:${minute}:${second} ${period}`;

    if (isAlarmSet && alarmTime === `${hour}:${minute} ${period}`) {
        ringtone.play();
        ringtone.loop = true;
    }

}, 1000);

function setAlarm() {
    if (isAlarmSet) {
        alarmTime = null;
        isAlarmSet = false;

        ringtone.pause();
        ringtone.currentTime = 0;
        ringtone.loop = false;

        content.classList.remove('disable');
        setAlarmBtn.innerText = "Set Alarm";
        return;
    }

    const hour = selectMenu[0].value;
    const minute = selectMenu[1].value;
    const ampm = selectMenu[2].value;

    if (hour.includes("Hour") || minute.includes("Minute") || ampm.includes("AM/PM")) {
        alert("Please select a valid time to set the alarm!");
        return;
    }

    alarmTime = `${hour}:${minute} ${ampm}`;
    isAlarmSet = true;

    content.classList.add('disable');
    setAlarmBtn.innerText = "Clear Alarm";
}

setAlarmBtn.addEventListener('click', setAlarm);