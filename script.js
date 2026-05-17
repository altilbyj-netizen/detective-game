let score = 0;
let clues = [];
let investigated = { ahmed: false, sarah: false, ali: false };

const screen = document.getElementById('display-screen');
const scoreDisplay = document.getElementById('score');
const clueCountDisplay = document.getElementById('clue-count');

function updateStats() {
    scoreDisplay.innerText = score;
    clueCountDisplay.innerText = clues.length;
}

function investigateAhmed() {
    screen.innerHTML = `
        <strong>🕵️‍♂️ التحقيق مع أحمد:</strong><br>
        أحمد يقول: "كنت أعمل في مكتبي الساعة 9 مساءً."<br><br>
        <button class="btn choice-btn" onclick="handleAhmed(1)">صدّق أحمد</button>
        <button class="btn choice-btn" onclick="handleAhmed(2)">شك في أحمد</button>
    `;
}

function handleAhmed(choice) {
    if (choice === 2) {
        screen.innerHTML = "<strong>✅ أحسنت التفكير أيها المحقق!</strong><br>بدا أحمد متوتراً جداً أثناء الاستجواب وتم تسجيل الدليل.";
        if (!investigated.ahmed) {
            clues.push("بدا أحمد متوتراً جداً أثناء الاستجواب.");
            score += 10;
            investigated.ahmed = true;
        }
    } else {
        screen.innerHTML = "<strong>⚠️ لقد وثقت بأحمد!</strong><br>ولم تلاحظ أي شيء يثير الريبة.";
    }
    updateStats();
}

function investigateSarah() {
    screen.innerHTML = `
        <strong>🕵️‍♂️ التحقيق مع سارة:</strong><br>
        سارة تقول: "رأيت علي بالقرب من غرفة المدير."<br><br>
        <button class="btn choice-btn" onclick="handleSarah(1)">اسألها عن تفاصيل إضافية</button>
        <button class="btn choice-btn" onclick="handleSarah(2)">تجاهل شهادتها</button>
    `;
}

function handleSarah(choice) {
    if (choice === 1) {
        screen.innerHTML = "<strong>✅ تفصيل مهم!</strong><br>قالت سارة أن علي كان يحمل حقيبة مشبوهة.";
        if (!investigated.sarah) {
            clues.push("شوهد علي وهو يحمل حقيبة مشبوهة.");
            score += 10;
            investigated.sarah = true;
        }
    } else {
        screen.innerHTML = "<strong>⚠️ قمت بتجاهل كلام سارة.</strong><br>قد تكون ضيعت خيطاً مهماً للحل.";
    }
    updateStats();
}

function investigateAli() {
    screen.innerHTML = `
        <strong>🕵️‍♂️ التحقيق مع علي:</strong><br>
        علي يقول: "كنت في الكافيتريا وقت حدوث السرقة (9 مساءً)."<br><br>
        <button class="btn choice-btn" onclick="handleAli(1)">تأكد من صحة كلامه</button>
        <button class="btn choice-btn" onclick="handleAli(2)">صدّق علي</button>
    `;
}

function handleAli(choice) {
    if (choice === 1) {
        screen.innerHTML = "<strong>🔍 كشف الحقيقة!</strong><br>الكافيتريا كانت مغلقة تماماً الساعة 9 مساءً! علي يكذب بشكل صريح.";
        if (!investigated.ali) {
            clues.push("علي كذب بشأن تواجد في الكافيتريا وقت السرقة.");
            score += 10;
            investigated.ali = true;
        }
    } else {
        screen.innerHTML = "<strong>⚠️ وثقت بعلي!</strong><br>دون التأكد من صحة كلامه.";
    }
    updateStats();
}

function showClues() {
    if (clues.length === 0) {
        screen.innerHTML = "<p class='system-msg'>لم يتم جمع أي أدلة حتى الآن! ابدأ بالتحقيق مع المشتبه بهم.</p>";
    } else {
        let cluesHTML = "<strong>📋 قائمة الأدلة المجمعة:</strong><br>";
        clues.forEach((clue, index) => {
            cluesHTML += `<div class='clue-item'>${index + 1}- ${clue}</div>`;
        });
        screen.innerHTML = cluesHTML;
    }
}

function showGuessMenu() {
    screen.innerHTML = `
        <strong>🚨 التخمين النهائي: من هو المجرم؟</strong><br><br>
        <button class="btn choice-btn" onclick="finalGuess(1)">أحمد</button>
        <button class="btn choice-btn" onclick="finalGuess(2)">سارة</button>
        <button class="btn choice-btn" onclick="finalGuess(3)">علي</button>
    `;
}

function finalGuess(guess) {
    if (guess === 3) {
        screen.innerHTML = `
            <strong style="color: #00ffcc;">🎉 مبروك أيها المحقق الذكي! 🎉</strong><br>
            لقد حللت اللغز بنجاح! <strong>علي هو المجرم</strong>.<br>
            مجموع نقاطك النهائي هو: <strong>${score} من 30</strong>.
        `;
    } else {
        screen.innerHTML = `
            <strong style="color: #ff4444;">❌ اختيار خاطئ! ❌</strong><br>
            لقد هرب المجرم الحقيقي واستطاع الإفلات بفعلته.<br>
            حاول مجدداً! نقاطك: <strong>${score}</strong>.
        `;
    }
}
