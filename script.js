const sleepSlider = document.querySelector('#sleepInput');
console.log(sleepSlider);

const sleepValue = document.querySelector('#sleepValue');

const screenSlider = document.querySelector('#screenInput');
const screenValue = document.querySelector('#screenValue');

sleepSlider.addEventListener('input', function() {
    sleepValue.textContent = sleepSlider.value + 'ч';
});

screenSlider.addEventListener('input', function() {
    screenValue.textContent = screenSlider.value + 'ч';
});
const moodLabels = {
    1: 'лошо',
    2: 'послабо',
    3: 'добро',
    4: 'многу добро',
    5: 'одлично',
};
const moodButtons = document.querySelectorAll('.mood-btn');
let selectedMood = '🙂';
let selectedMoodScore = 3;

moodButtons.forEach(function(button) {
    button.addEventListener('click', function() {
        moodButtons.forEach(function(btn) {
            btn.classList.remove('active');
        });
        button.classList.add('active');
        selectedMood = button.textContent;
        selectedMoodScore = Number(button.dataset.score);
    });
});


const todayIndex = new Date().getDay();
const allDayCards = document.querySelectorAll('.day-card');
let todayCard = null;

allDayCards.forEach(function(card) {
    const cardDay = card.dataset.day;
    if (Number(cardDay) === todayIndex) {
        card.classList.add('is-today');
        todayCard = card;
    } else {
        card.querySelector('.day-mood').textContent = '–';
        card.querySelector('.day-sleep').textContent = 'нема внес';
    }
});

const weekInsight = document.querySelector('#weekInsight');
weekInsight.textContent = 'Сè уште немаш внесено податоци оваа недела. Пополни ја формата и кликни „Зачувај“ за да започнеш.';

const saveButton = document.querySelector('.primary');
let hasSavedToday = false;
const progressCount = document.querySelector('#progressCount');
const progressFill = document.querySelector('#progressFill');

function updateProgress() {
    const enteredDays = hasSavedToday ? 1 : 0;
    const totalDays = 7;

    progressCount.textContent = `${enteredDays}/${totalDays}`;
    progressFill.style.width = (enteredDays / totalDays * 100) + '%';
}

updateProgress();

saveButton.addEventListener('click', function() {
    const todayMood = todayCard.querySelector('.day-mood');
    const todaySleep = todayCard.querySelector('.day-sleep');

    todayMood.textContent = selectedMood;
    todaySleep.textContent = sleepSlider.value + 'ч';

    const sleepHours = Number(sleepSlider.value);
    const screenHours = Number(screenSlider.value);

    if (selectedMoodScore <= 2 && sleepHours < 7) {
        weekInsight.textContent = `Внесено: ${sleepHours}ч сон, ${screenHours}ч екран, и ${moodLabels[selectedMoodScore]} расположение. Малку сон често оди рака под рака со послабо расположение — обиди се вечерва порано да легнеш.`;
    } else if (selectedMoodScore >= 4 && sleepHours >= 8) {
        weekInsight.textContent = `Внесено: ${sleepHours}ч сон, ${screenHours}ч екран, и ${moodLabels[selectedMoodScore]} расположение. Одличен ден — добриот сон очигледно си остава трага!`;
    } else if (selectedMoodScore <= 2) {
        weekInsight.textContent = `Внесено: ${sleepHours}ч сон, ${screenHours}ч екран, и ${moodLabels[selectedMoodScore]} расположение. И покрај солидниот сон, расположението не е најдобро — можеби вреди да си посветиш малку време за нешто што те радува денес.`;
    } else if (sleepHours < 7 && screenHours > 2) {
        weekInsight.textContent = `Внесено: ${sleepHours}ч сон и ${screenHours}ч екран навечер. Обиди се телефонот да го оставиш настрана порано.`;
    } else {
        weekInsight.textContent = `Внесено: ${sleepHours}ч сон, ${screenHours}ч екран, и ${moodLabels[selectedMoodScore]} расположение. Солидно, со малку простор за подобрување.`;
    }
    hasSavedToday = true;
    updateProgress();
});