// ========================================
// V-NET MOCK EXAMINATION SYSTEM
// ========================================

// คลังข้อสอบตัวอย่าง
const questionBank = [
    {
        question: "ข้อใดเป็นคุณลักษณะที่สำคัญของผู้ปฏิบัติงานที่ดี",
        options: [
            "ทำงานเฉพาะเมื่อมีคนสั่ง",
            "มีความรับผิดชอบและตรงต่อเวลา",
            "หลีกเลี่ยงการทำงานร่วมกับผู้อื่น",
            "คำนึงถึงประโยชน์ส่วนตนเป็นหลัก"
        ],
        answer: 1,
        explanation: "ความรับผิดชอบและการตรงต่อเวลาเป็นคุณลักษณะสำคัญของผู้ปฏิบัติงาน"
    },
    {
        question: "หากพบปัญหาในการทำงานเป็นทีม ควรปฏิบัติอย่างไร",
        options: [
            "ตำหนิเพื่อนร่วมงานทันที",
            "หยุดทำงานโดยไม่แจ้งใคร",
            "พูดคุยและร่วมกันหาแนวทางแก้ไข",
            "ปล่อยให้ปัญหาเกิดขึ้นต่อไป"
        ],
        answer: 2,
        explanation: "การสื่อสารและร่วมมือกันช่วยให้สามารถแก้ไขปัญหาได้อย่างเหมาะสม"
    },
    {
        question: "ข้อใดเป็นการสื่อสารที่มีประสิทธิภาพ",
        options: [
            "ใช้ถ้อยคำที่สุภาพและชัดเจน",
            "พูดแทรกผู้อื่นอยู่เสมอ",
            "ใช้คำพูดที่คลุมเครือ",
            "ไม่รับฟังความคิดเห็นของผู้อื่น"
        ],
        answer: 0,
        explanation: "การใช้ถ้อยคำสุภาพและชัดเจนช่วยลดความเข้าใจผิดในการสื่อสาร"
    },
    {
        question: "ร้านค้าแห่งหนึ่งขายสินค้าในราคา 250 บาท ลดราคา 20% จะเหลือราคากี่บาท",
        options: [
            "180 บาท",
            "190 บาท",
            "200 บาท",
            "220 บาท"
        ],
        answer: 2,
        explanation: "ส่วนลด 50 บาท ดังนั้นราคาสุทธิเท่ากับ 200 บาท"
    },
    {
        question: "ถ้าทำงานได้ 8 ชิ้นในเวลา 2 ชั่วโมง อัตราการทำงานเฉลี่ยต่อชั่วโมงเท่ากับเท่าใด",
        options: [
            "2 ชิ้น",
            "4 ชิ้น",
            "6 ชิ้น",
            "8 ชิ้น"
        ],
        answer: 1,
        explanation: "8 หาร 2 เท่ากับ 4 ชิ้นต่อชั่วโมง"
    },
    {
        question: "ข้อใดเป็นการปฏิบัติเพื่อความปลอดภัยในการทำงาน",
        options: [
            "ใช้อุปกรณ์โดยไม่ตรวจสอบ",
            "ละเลยป้ายเตือนอันตราย",
            "สวมอุปกรณ์ป้องกันตามลักษณะงาน",
            "ทำงานโดยไม่ปฏิบัติตามขั้นตอน"
        ],
        answer: 2,
        explanation: "การใช้อุปกรณ์ป้องกันที่เหมาะสมช่วยลดความเสี่ยงจากการทำงาน"
    },
    {
        question: "เมื่อได้รับมอบหมายงานที่ไม่เข้าใจ ควรทำอย่างไร",
        options: [
            "คาดเดาและทำงานทันที",
            "สอบถามรายละเอียดจากผู้มอบหมายงาน",
            "ปฏิเสธงานทุกกรณี",
            "มอบหมายให้ผู้อื่นทำแทน"
        ],
        answer: 1,
        explanation: "การสอบถามช่วยให้เข้าใจเป้าหมายและขั้นตอนการทำงานได้ถูกต้อง"
    },
    {
        question: "ข้อใดเป็นการใช้ทรัพยากรอย่างคุ้มค่า",
        options: [
            "เปิดไฟทิ้งไว้ตลอดเวลา",
            "ใช้วัสดุเกินความจำเป็น",
            "นำวัสดุที่เหลือกลับมาใช้ประโยชน์เมื่อเหมาะสม",
            "ทิ้งอุปกรณ์ที่ยังใช้งานได้"
        ],
        answer: 2,
        explanation: "การใช้ทรัพยากรอย่างเหมาะสมช่วยลดค่าใช้จ่ายและลดของเสีย"
    },
    {
        question: "หากมีรายรับ 5,000 บาท และรายจ่าย 3,750 บาท จะเหลือเงินเท่าใด",
        options: [
            "1,000 บาท",
            "1,150 บาท",
            "1,250 บาท",
            "1,500 บาท"
        ],
        answer: 2,
        explanation: "เงินคงเหลือเท่ากับ 5,000 - 3,750 = 1,250 บาท"
    },
    {
        question: "ข้อใดเป็นแนวทางที่เหมาะสมเมื่อพบข้อผิดพลาดในผลงาน",
        options: [
            "ปกปิดข้อผิดพลาด",
            "กล่าวโทษผู้อื่น",
            "ตรวจสอบสาเหตุและปรับปรุงแก้ไข",
            "ละทิ้งงานทันที"
        ],
        answer: 2,
        explanation: "การตรวจสอบสาเหตุและปรับปรุงช่วยป้องกันไม่ให้เกิดข้อผิดพลาดซ้ำ"
    }
];

// ข้อสอบที่ใช้จริงในแต่ละรอบ (สุ่มลำดับข้อและลำดับตัวเลือก ใหม่ทุกครั้งที่เริ่มสอบ)
let questions = questionBank;

function shuffleArray(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}

function buildShuffledQuestions() {
    return shuffleArray(questionBank.map((q, id) => id)).map(id => {
        const q = questionBank[id];
        const order = shuffleArray(q.options.map((o, i) => i)); // order[ตำแหน่งใหม่] = ตำแหน่งเดิม
        return {
            id,
            order,
            question: q.question,
            options: order.map(i => q.options[i]),
            answer: order.indexOf(q.answer),
            explanation: q.explanation
        };
    });
}


// ========================================
// ตัวแปรระบบ
// ========================================

let candidate = null;

let currentQuestion = 0;

let userAnswers = [];

// เวลาทำข้อสอบ (นาที) - แก้ตัวเลขนี้ที่เดียวเพื่อเปลี่ยนเวลา
const EXAM_MINUTES = 30;

// ===== ตั้งค่า Google Sheets =====
// วาง URL ของ Web app (ลงท้ายด้วย /exec) จาก Apps Script ที่นี่
// ถ้าเว้นว่างไว้ ระบบจะไม่ส่งข้อมูลไปที่ไหน
const SHEET_URL = "https://script.google.com/macros/s/AKfycbyMM05JryuFy5i2-ZbgJUJiU8uhRxvqp36tOhOOzbxqwo3G66N4Nme1IVGbJpBdgmw7Yw/exec";
// ต้องตรงกับ SECRET ในไฟล์ Code.gs
const SHEET_KEY = "15287452";

let remainingTime = EXAM_MINUTES * 60;

let timerInterval = null;

let examStarted = false;

let examFinished = false;
let attemptId = null;
let maxReached = 0; // ข้อที่ไกลที่สุดที่เคยไปถึง (ย้อนกลับได้ แต่ข้ามไปข้างหน้าไม่ได้)
let examStartTime = 0;
let leaveCount = 0;
let isAway = false;


// ========================================
// หน้าต่างแจ้งเตือนกลางจอ (ใช้แทน alert / confirm)
// ========================================

let dialogOnConfirm = null;

// แสดงหน้าต่างกลางจอ
// - ใส่ cancelText เมื่อต้องการให้มีปุ่มยกเลิก (แบบถามยืนยัน)
// - onConfirm คือฟังก์ชันที่จะทำเมื่อกดปุ่มยืนยัน
function showDialog({
    title = "แจ้งเตือน",
    message,
    confirmText = "ตกลง",
    cancelText = null,
    onConfirm = null
}) {

    document.getElementById("dialogTitle").textContent = title;

    document.getElementById("dialogMessage").textContent = message;

    const confirmButton = document.getElementById("dialogConfirm");

    const cancelButton = document.getElementById("dialogCancel");

    confirmButton.textContent = confirmText;

    cancelButton.textContent = cancelText || "";

    cancelButton.hidden = !cancelText;

    dialogOnConfirm = onConfirm;

    document.getElementById("dialogModal").hidden = false;

    confirmButton.focus();

}

// แจ้งข้อความสั้น ๆ มีปุ่ม "ตกลง" ปุ่มเดียว
function showNotice(message) {

    showDialog({ message });

}

function closeDialog() {

    document.getElementById("dialogModal").hidden = true;

    dialogOnConfirm = null;

}

function confirmDialog() {

    const action = dialogOnConfirm;

    closeDialog();

    if (action) {
        action();
    }

}

// คลิกพื้นหลังเพื่อปิดหน้าต่าง
document.getElementById("dialogModal").addEventListener(
    "click",
    event => {

        if (event.target.id === "dialogModal") {
            closeDialog();
        }

    }
);


// ========================================
// ระบบเมนูนำทาง
// ========================================

function showPage(pageId) {

    const protectedPages = [
        "instructionPage",
        "examPage",
        "resultPage",
        "reviewPage"
    ];

    // ต้องลงทะเบียนก่อน
    if (protectedPages.includes(pageId) && !candidate) {
        showNotice("กรุณาลงทะเบียนผู้เข้าสอบก่อน");
        pageId = "registerPage";
    }

    // ต้องอ่านคำชี้แจงและเริ่มสอบก่อน
    if (pageId === "examPage" && !examStarted) {
        showNotice("กรุณาอ่านคำชี้แจงก่อนเริ่มทำข้อสอบ");
        pageId = "instructionPage";
    }

    // ห้ามย้อนเข้าข้อสอบหลังส่งแล้ว
    if (pageId === "examPage" && examFinished) {
        showNotice("คุณได้ส่งข้อสอบเรียบร้อยแล้ว");
        pageId = "resultPage";
    }

    // ผลสอบและเฉลยต้องสอบเสร็จแล้ว
    if (
        (pageId === "resultPage" || pageId === "reviewPage")
        && !examFinished
    ) {
        showNotice("กรุณาทำแบบทดสอบให้เสร็จก่อน");
        pageId = candidate ? "instructionPage" : "registerPage";
    }

    // ห้ามเปลี่ยนข้อมูลผู้เข้าสอบระหว่างสอบ
    if (pageId === "registerPage" && examStarted && !examFinished) {
        showNotice("ไม่สามารถเปลี่ยนข้อมูลระหว่างทำข้อสอบได้");
        pageId = "examPage";
    }
 
    if (examStarted && !examFinished && pageId !== "examPage") {
    showNotice("ไม่สามารถออกจากหน้าสอบได้ระหว่างทำข้อสอบ");
    pageId = "examPage";
    }
    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    document.getElementById(pageId).classList.add("active");

    // เปลี่ยนสถานะเมนู
    document.querySelectorAll(".nav-link").forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.page === pageId
        );
    });

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


// คลิกเมนูด้านบน
document.querySelectorAll(".nav-link").forEach(button => {

    button.addEventListener("click", () => {

        showPage(button.dataset.page);

    });

});


// ========================================
// ระบบลงทะเบียนผู้เข้าสอบ
// ========================================

document.getElementById("registerForm").addEventListener(
    "submit",
    function(event) {

        event.preventDefault();

        const name =
            document.getElementById("studentName").value.trim();

        const prefix = document.getElementById("studentPrefix").value;

        const age =
            Number(document.getElementById("studentAge").value);

        const school =
            document.getElementById("studentSchool").value.trim();

        const level =
            document.getElementById("studentLevel").value;

        const email =
            document.getElementById("studentEmail").value.trim();

        // ตรวจสอบข้อมูล
        if (!prefix || !name || !school || !level || !email) {
            showNotice("กรุณากรอกข้อมูลให้ครบถ้วน");
            return;
        }

        if (!Number.isInteger(age) || age < 1 || age > 100) {
            showNotice("กรุณากรอกอายุให้ถูกต้อง");
            return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            showNotice("กรุณากรอกอีเมลให้ถูกต้อง");
            return;
        }

        // บันทึกข้อมูลผู้เข้าสอบ
        // (เก็บไว้ในเบราว์เซอร์จนกว่าจะกดออกจากระบบ)
        setCandidate({
            name: prefix + name,
            prefix: prefix,
            age,
            school,
            level,
            email
        });

        showPage("instructionPage");

    }
);


// ป้องกันข้อความจากผู้ใช้ถูกตีความเป็น HTML
function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}


// ========================================
// จัดเก็บข้อมูลผู้เข้าสอบ (จนกว่าจะกดออกจากระบบ)
// ========================================

const STORAGE_KEY = "vnetCandidate";

// ตั้งค่าข้อมูลผู้เข้าสอบ แสดงผลบนหน้าเว็บ และบันทึกลงเบราว์เซอร์
function setCandidate(data) {

    candidate = data;

    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(candidate));
    } catch (error) {
        // ถ้าเบราว์เซอร์ไม่อนุญาตให้บันทึก ระบบยังใช้งานได้ตามปกติ
        // เพียงแต่ข้อมูลจะหายเมื่อรีเฟรชหน้า
    }

    // แสดงชื่อผู้เข้าสอบ
    document.getElementById("userStatus").textContent =
        "ผู้เข้าสอบ: " + candidate.name;

    document.getElementById("logoutBtn").hidden = false;

    // แสดงข้อมูลในหน้าคำชี้แจง
    document.getElementById("candidateInfo").innerHTML = `
        <strong>ข้อมูลผู้เข้าสอบ</strong><br>
        ชื่อ: ${escapeHTML(candidate.name)}<br>
        อายุ: ${candidate.age} ปี<br>
        สถานศึกษา: ${escapeHTML(candidate.school)}<br>
        ระดับการศึกษา: ${escapeHTML(candidate.level)}<br>
        อีเมล: ${escapeHTML(candidate.email)}
    `;

    // เติมข้อมูลกลับในฟอร์มลงทะเบียน
    const pre = candidate.prefix || "";
    document.getElementById("studentPrefix").value = pre;
    document.getElementById("studentName").value = candidate.name.slice(pre.length);
    document.getElementById("studentAge").value = candidate.age;
    document.getElementById("studentSchool").value = candidate.school;
    document.getElementById("studentLevel").value = candidate.level;
    document.getElementById("studentEmail").value = candidate.email;

}

// เรียกข้อมูลที่เคยบันทึกไว้กลับมาเมื่อเปิดหรือรีเฟรชหน้าเว็บ
function restoreCandidate() {

    let saved = null;

    try {
        saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    } catch (error) {
        return;
    }

    // ตรวจว่าข้อมูลครบและถูกต้องก่อนนำมาใช้
    if (
        saved
        && typeof saved.name === "string"
        && typeof saved.school === "string"
        && typeof saved.level === "string"
        && typeof saved.email === "string"
        && Number.isInteger(saved.age)
    ) {
        setCandidate(saved);
    }

}

// ออกจากระบบ: ลบข้อมูลผู้เข้าสอบทั้งหมด
function logout() {

    // ===== เพิ่มใหม่ =====
    if (examStarted && !examFinished) {
        showNotice("ไม่สามารถออกจากระบบได้ระหว่างทำข้อสอบ");
        return;
    }
    // ===== จบส่วนที่เพิ่ม =====

    let message = "ออกจากระบบและลบข้อมูลที่กรอกไว้หรือไม่?";

    showDialog({
        title: "ออกจากระบบ",
        message: message,
        confirmText: "ออกจากระบบ",
        cancelText: "ยกเลิก",
        onConfirm: () => {

            try {
                localStorage.removeItem(STORAGE_KEY);
            } catch (error) {
                // ไม่ต้องทำอะไร
            }

            // โหลดหน้าใหม่เพื่อล้างสถานะทั้งหมด
            location.reload();

        }
    });

}

// กลับหน้าแรก: ล้างผลการสอบ แต่ยังเก็บข้อมูลผู้เข้าสอบไว้
function goHome() {

    if (examStarted && !examFinished) {
        showNotice("ไม่สามารถออกจากหน้าสอบได้ระหว่างทำข้อสอบ");
        return;
    }
    document.body.classList.remove("exam-locked");

    clearInterval(timerInterval);

    examStarted = false;
    examFinished = false;
    currentQuestion = 0;
    userAnswers = [];
    remainingTime = EXAM_MINUTES * 60;

    updateTimer();

    document.getElementById("reviewArea").innerHTML = "";

    showPage("homePage");

}


// ========================================
// เริ่มต้นการสอบ
// ========================================

function startExam() {

    if (!candidate) {
        showNotice("กรุณาลงทะเบียนก่อนเข้าสอบ");
        showPage("registerPage");
        return;
    }

    if (examStarted) {
        return;
    }

    examStarted = true;
    document.body.classList.add("exam-locked");
    attemptId = makeId();
    examStartTime = Date.now();
    maxReached = 0;

    currentQuestion = 0;

    questions = buildShuffledQuestions();

    userAnswers = new Array(questions.length).fill(null);

    remainingTime = EXAM_MINUTES * 60;

    examFinished = false;

    showPage("examPage");

    renderQuestion();

    renderQuestionNumbers();

    updateProgress();

    updateTimer();

    sendProgress();

    clearInterval(timerInterval);

    timerInterval = setInterval(() => {

        remainingTime--;

        updateTimer();

        if (remainingTime <= 0) {
            finishExam(true);
        }

    }, 1000);

}


// ========================================
// แสดงข้อสอบ
// ========================================

function renderQuestion() {

    const question = questions[currentQuestion];

    document.getElementById("questionNumber").textContent =
        `ข้อที่ ${currentQuestion + 1} จาก ${questions.length}`;

    document.getElementById("questionText").textContent =
        question.question;

    const optionsArea =
        document.getElementById("optionsArea");

    optionsArea.innerHTML = "";

    question.options.forEach((option, index) => {

        const label = document.createElement("label");

        label.className = "option";

        if (userAnswers[currentQuestion] === index) {
            label.classList.add("selected");
        }

        const radio = document.createElement("input");

        radio.type = "radio";

        radio.name = "answer";

        radio.value = index;

        radio.checked =
            userAnswers[currentQuestion] === index;

        radio.addEventListener("change", () => {

            if (examFinished) return;

            userAnswers[currentQuestion] = index;

            renderQuestion();

            renderQuestionNumbers();

            updateProgress();

        });

        const text = document.createElement("span");

        text.textContent =
            `${String.fromCharCode(65 + index)}. ${option}`;

        label.appendChild(radio);

        label.appendChild(text);

        optionsArea.appendChild(label);

    });

    // ตอบทีละข้อ ย้อนกลับและข้ามข้อไม่ได้
    const isLast = currentQuestion === questions.length - 1;
    const nextBtn = document.getElementById("nextBtn");

    nextBtn.disabled = userAnswers[currentQuestion] === null;

    const prevBtn = document.getElementById("prevBtn");
    prevBtn.disabled = currentQuestion === 0;

    nextBtn.textContent = isLast ? "ส่งข้อสอบ" : "ข้อถัดไป →";

}


// ========================================
// เปลี่ยนข้อสอบ
// ========================================

function nextQuestion() {

    if (!examStarted || examFinished) return;

    // ต้องตอบข้อนี้ก่อนจึงจะไปข้อต่อไปได้
    if (userAnswers[currentQuestion] === null) {
        showNotice("กรุณาตอบข้อนี้ก่อนไปข้อถัดไป");
        return;
    }

    if (currentQuestion < questions.length - 1) {

        currentQuestion++;

        const isNew = currentQuestion > maxReached;
        if (isNew) maxReached = currentQuestion;

        renderQuestion();

        renderQuestionNumbers();

        if (isNew) sendProgress();

    } else {

        confirmSubmit();

    }

}


// ย้อนกลับไปดู/แก้คำตอบข้อก่อนหน้า
function previousQuestion() {

    if (!examStarted || examFinished) return;

    if (currentQuestion > 0) {

        currentQuestion--;

        renderQuestion();

        renderQuestionNumbers();

    }

}


// ========================================
// รายการหมายเลขข้อสอบ
// ========================================

function renderQuestionNumbers() {

    const container =
        document.getElementById("questionNumbers");

    container.innerHTML = "";

    questions.forEach((question, index) => {

        const button = document.createElement("button");

        button.className = "number-btn";

        button.textContent = index + 1;

        if (userAnswers[index] !== null) {
            button.classList.add("answered");
        }

        if (index === currentQuestion) {
            button.classList.add("current");
        }

        if (index > maxReached) {

            // ยังไม่ถึงข้อนี้ กดข้ามไม่ได้
            button.disabled = true;
            button.classList.add("locked");

        } else {

            // ข้อที่ผ่านมาแล้วกดย้อนไปดู/แก้ได้
            button.addEventListener("click", () => {

                if (examFinished) return;

                currentQuestion = index;

                renderQuestion();

                renderQuestionNumbers();

            });

        }

        container.appendChild(button);

    });

}


// ========================================
// ความคืบหน้าการทำข้อสอบ
// ========================================

function updateProgress() {

    const answered = userAnswers.filter(
        answer => answer !== null
    ).length;

    const percent =
        (answered / questions.length) * 100;

    document.getElementById("progressText").textContent =
        `${answered} / ${questions.length}`;

    document.getElementById("progressBar").style.width =
        `${percent}%`;

}


// ========================================
// ระบบจับเวลา
// ========================================

function updateTimer() {

    const minutes = Math.floor(remainingTime / 60);

    const seconds = remainingTime % 60;

    document.getElementById("timer").textContent =
        `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;

}


// ========================================
// ส่งข้อสอบ
// ========================================

// กดปุ่ม "ส่งข้อสอบ" ครั้งแรก: แสดงหน้าต่างเตือนให้ตรวจคำตอบอีกครั้ง
function confirmSubmit() {

    if (!examStarted || examFinished) return;

    const unanswered = userAnswers.filter(
        answer => answer === null
    ).length;

    const unansweredText =
        document.getElementById("submitUnanswered");

    if (unanswered > 0) {
        unansweredText.textContent =
            `คุณยังไม่ได้ตอบ ${unanswered} ข้อ`;
        unansweredText.hidden = false;
    } else {
        unansweredText.hidden = true;
    }

    document.getElementById("submitModal").hidden = false;

}

function closeSubmitModal() {

    document.getElementById("submitModal").hidden = true;

}

// กดปุ่มยืนยันในหน้าต่างเตือน: ส่งคำตอบจริง
function submitAnswers() {

    finishExam(false);

}

// กด Esc หรือคลิกพื้นหลังเพื่อกลับไปตรวจข้อสอบ
document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

        const dialog = document.getElementById("dialogModal");

        // ถ้ามีหน้าต่างแจ้งเตือนเปิดอยู่ ให้ปิดอันนั้นก่อน
        if (!dialog.hidden) {
            closeDialog();
        } else {
            closeSubmitModal();
        }

    }

});

document.getElementById("submitModal").addEventListener(
    "click",
    event => {

        if (event.target.id === "submitModal") {
            closeSubmitModal();
        }

    }
);


// ========================================
// คำนวณคะแนนและแสดงผล
// ========================================

function finishExam(timeUp = false) {

    if (examFinished) return;

    examFinished = true;

    document.body.classList.remove("exam-locked");

    clearInterval(timerInterval);

    closeSubmitModal();

    let correct = 0;

    questions.forEach((question, index) => {

        if (userAnswers[index] === question.answer) {
            correct++;
        }

    });

    const wrong = questions.length - correct;

    const percentage = Math.round(
        (correct / questions.length) * 100
    );

    document.getElementById("resultName").textContent =
        `ผู้เข้าสอบ: ${candidate.name}`;

    document.getElementById("scoreText").textContent =
        `${correct}/${questions.length}`;

    document.getElementById("correctCount").textContent =
        correct;

    document.getElementById("wrongCount").textContent =
        wrong;

    document.getElementById("percentText").textContent =
        `${percentage}%`;

    let message = "";

    if (percentage >= 80) {
        message = "ผลการทดสอบอยู่ในระดับดีมาก";
    } else if (percentage >= 60) {
        message = "ผลการทดสอบอยู่ในระดับดี";
    } else {
        message = "ควรทบทวนเนื้อหาและฝึกฝนเพิ่มเติม";
    }

    if (timeUp) {
        message += " (ระบบส่งข้อสอบอัตโนมัติเมื่อหมดเวลา)";
    }

    document.getElementById("resultMessage").textContent =
        message;

    showPage("resultPage");

    sendResultToSheet({
        score: correct,
        total: questions.length,
        percent: percentage,
        status: timeUp ? "หมดเวลา" : "ส่งแล้ว"
    });

}


// ========================================
// ระบบตรวจสอบเฉลย
// ========================================

function showReview() {

    if (!examFinished) {
        showNotice("กรุณาทำข้อสอบให้เสร็จก่อน");
        return;
    }

    const reviewArea =
        document.getElementById("reviewArea");

    reviewArea.innerHTML = "";

    questions.forEach((question, index) => {

        const userAnswer = userAnswers[index];

        const correctAnswer = question.answer;

        const isCorrect = userAnswer === correctAnswer;

        const item = document.createElement("div");

        item.className = "review-item";

        const heading = document.createElement("h3");

        heading.textContent =
            `ข้อ ${index + 1}. ${question.question}`;

        const userText = document.createElement("p");

        userText.textContent =
            userAnswer === null
                ? "คำตอบของคุณ: ไม่ได้ตอบ"
                : `คำตอบของคุณ: ${String.fromCharCode(65 + userAnswer)}. ${question.options[userAnswer]}`;

        userText.className =
            isCorrect ? "correct-answer" : "wrong-answer";

        const correctText = document.createElement("p");

        correctText.className = "correct-answer";

        correctText.textContent =
            `คำตอบที่ถูกต้อง: ${String.fromCharCode(65 + correctAnswer)}. ${question.options[correctAnswer]}`;

        const explanation = document.createElement("p");

        explanation.textContent =
            `คำอธิบาย: ${question.explanation}`;

        item.appendChild(heading);

        item.appendChild(userText);

        item.appendChild(correctText);

        item.appendChild(explanation);

        reviewArea.appendChild(item);

    });

    showPage("reviewPage");

}


// ========================================
// เริ่มต้นระบบ: เรียกข้อมูลผู้เข้าสอบที่เคยบันทึกไว้
// ========================================

// ===== บันทึกผลลง Google Sheets =====

const PENDING_KEY = "vnetPendingResults";
let flushing = false;

function makeId() {
    return Date.now().toString(36) + "-" +
        Math.random().toString(36).slice(2, 8);
}

function readPending() {
    try {
        const list = JSON.parse(localStorage.getItem(PENDING_KEY) || "[]");
        return Array.isArray(list) ? list : [];
    } catch (e) {
        return [];
    }
}

function writePending(list) {
    try {
        localStorage.setItem(PENDING_KEY, JSON.stringify(list));
    } catch (e) {}
}

function sendResultToSheet(result) {

    if (!SHEET_URL || !candidate) return;

    const payload = {
        secret: SHEET_KEY,
        attemptId: attemptId || makeId(),
        name: candidate.name,
        age: candidate.age,
        level: candidate.level,
        school: candidate.school,
        email: candidate.email,
        score: result.score,
        total: result.total,
        percent: result.percent,
        status: result.status,
        durationSec: examStartTime
        
            ? Math.round((Date.now() - examStartTime) / 1000)
            : 0,
        answers: userAnswers.map((a, i) => (questions[i].id + 1) + ":" + (a === null ? "-" : String.fromCharCode(65 + questions[i].order[a]))).join(",")
    };

    const list = readPending();
    list.push(payload);
    writePending(list);

    flushPending();
}

// ส่งความคืบหน้า (ใครเริ่มสอบ/ถึงข้อไหน) ไปที่แท็บ "กำลังสอบ" แบบไม่รอผล
function sendProgress(event = "progress") {

    if (!SHEET_URL || !candidate || !attemptId) return;

    const payload = {
        secret: SHEET_KEY,
        action: "progress",
        attemptId: attemptId,
        name: candidate.name,
        school: candidate.school,
        questionNo: currentQuestion + 1,
        answered: userAnswers.filter(a => a !== null).length,
        event: event,
        leaveCount: leaveCount,
    };

    try {
        fetch(SHEET_URL, {
            method: "POST",
            mode: "no-cors",
            keepalive: true,
            headers: { "Content-Type": "text/plain;charset=utf-8" },
            body: JSON.stringify(payload)
        }).catch(() => {});
    } catch (e) {}
}

async function flushPending() {

    if (!SHEET_URL || flushing) return;

    flushing = true;

    try {
        let list = readPending();

        while (list.length) {

            const item = list[0];

            try {
                // no-cors: อ่านผลตอบกลับไม่ได้ จึงถือว่าสำเร็จเมื่อไม่มี network error
                await fetch(SHEET_URL, {
                    method: "POST",
                    mode: "no-cors",
                    headers: { "Content-Type": "text/plain;charset=utf-8" },
                    body: JSON.stringify(item)
                });
            } catch (e) {
                break; // ออฟไลน์ ไว้ลองใหม่ภายหลัง
            }

            list = readPending().filter(x => x.attemptId !== item.attemptId);
            writePending(list);
        }
    } finally {
        flushing = false;
    }
}

window.addEventListener("online", flushPending);

if (SHEET_URL) {
    const pt = document.getElementById("privacyText");
    if (pt) {
        pt.textContent =
            "ข้อมูลที่กรอก (ชื่อ-นามสกุล อายุ สถานศึกษา อีเมล) และผลสอบจะถูกบันทึกในเบราว์เซอร์ของคุณ และส่งไปเก็บใน Google Sheets ของผู้จัดสอบเพื่อใช้ในการประเมินผลเท่านั้น";
    }
}
function reportAway() {
    if (!examStarted || examFinished || isAway) return;
    isAway = true;
    leaveCount++;
    sendProgress("leave");
}
function reportBack() {
    if (!isAway) return;
    isAway = false;
    sendProgress("return");
    if (examStarted && !examFinished) {
        showNotice("ระบบบันทึกว่าคุณออกจากหน้าสอบ " + leaveCount + " ครั้ง");
    }
}
document.addEventListener("visibilitychange", () => {
    document.hidden ? reportAway() : reportBack();
});
window.addEventListener("blur", reportAway);
window.addEventListener("focus", reportBack);
window.addEventListener("beforeunload", e => {
    if (examStarted && !examFinished) { reportAway(); e.preventDefault(); e.returnValue = ""; }
});

restoreCandidate();
flushPending();