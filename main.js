/* =====================================================
AMAN | Main JavaScript
Assessment Quiz + Mobile Menu
===================================================== */

document.addEventListener("DOMContentLoaded", function () {

/* =================================================
   MOBILE MENU
   يعمل في جميع صفحات الموقع
================================================= */

const menuToggle =
    document.getElementById("menuToggle");

const mainNav =
    document.querySelector(".main-nav");


if (menuToggle && mainNav) {

    menuToggle.addEventListener(
        "click",
        function () {

            const isOpen =
                mainNav.classList.toggle("open");


            menuToggle.classList.toggle(
                "active",
                isOpen
            );


            menuToggle.setAttribute(
                "aria-expanded",
                isOpen
            );

        }
    );


    /* إغلاق القائمة عند الضغط على رابط */

    const navLinks =
        mainNav.querySelectorAll("a");


    navLinks.forEach(
        function (link) {

            link.addEventListener(
                "click",
                function () {

                    mainNav.classList.remove(
                        "open"
                    );


                    menuToggle.classList.remove(
                        "active"
                    );


                    menuToggle.setAttribute(
                        "aria-expanded",
                        "false"
                    );

                }
            );

        }
    );

}


/* =================================================
   CHECK ASSESSMENT PAGE
================================================= */

const questionText =
    document.getElementById("questionText");

const answersContainer =
    document.getElementById("answers");

const nextButton =
    document.getElementById("nextQuestion");

const questionNumber =
    document.getElementById("questionNumber");

const scoreDisplay =
    document.getElementById("scoreDisplay");

const quiz =
    document.getElementById("quiz");

const resultSection =
    document.getElementById("resultSection");

const finalScore =
    document.getElementById("finalScore");

const resultMessage =
    document.getElementById("resultMessage");

const resultLevel =
    document.getElementById("resultLevel");

const restartButton =
    document.getElementById("restartQuiz");


/* =================================================
   إذا لم تكن صفحة التقييم
   نوقف كود الاختبار فقط
   ولا نوقف القائمة
================================================= */

if (
    !questionText ||
    !answersContainer ||
    !nextButton ||
    !questionNumber ||
    !scoreDisplay ||
    !quiz ||
    !resultSection ||
    !finalScore ||
    !resultMessage ||
    !resultLevel ||
    !restartButton
) {

    return;

}


/* =================================================
   QUESTIONS
================================================= */

const questions = [

    {
        question:
            "ما الهدف الأساسي من أمن المعلومات؟",

        answers: [
            "حماية المعلومات والأنظمة من الوصول أو التعديل أو التعطيل غير المصرح به",
            "زيادة سرعة الإنترنت",
            "زيادة مساحة التخزين",
            "تحسين أداء الشاشة"
        ],

        correct: 0
    },


    {
        question:
            "ما المكونات الثلاثة الأساسية لنموذج CIA في أمن المعلومات؟",

        answers: [
            "السرية والسلامة والتوافر",
            "السرعة والدقة والأداء",
            "المصادقة والتشفير والنسخ الاحتياطي",
            "الشبكات والخوادم وقواعد البيانات"
        ],

        correct: 0
    },


    {
        question:
            "ماذا تعني Confidentiality في أمن المعلومات؟",

        answers: [
            "منع الأشخاص غير المصرح لهم من الوصول إلى المعلومات",
            "ضمان توفر النظام دائمًا",
            "ضمان عدم تغيير المعلومات",
            "تسريع معالجة البيانات"
        ],

        correct: 0
    },


    {
        question:
            "ماذا تعني Integrity؟",

        answers: [
            "الحفاظ على صحة المعلومات ومنع تعديلها بطريقة غير مصرح بها",
            "منع المستخدم من تسجيل الدخول",
            "تشفير جميع الملفات",
            "زيادة سرعة الشبكة"
        ],

        correct: 0
    },


    {
        question:
            "ماذا تعني Availability؟",

        answers: [
            "أن تكون المعلومات والأنظمة متاحة للمستخدمين المصرح لهم عند الحاجة",
            "أن تكون المعلومات سرية فقط",
            "أن تكون جميع البيانات مشفرة",
            "أن يتم حذف البيانات القديمة"
        ],

        correct: 0
    },


    {
        question:
            "وصلتك رسالة تطلب منك تسجيل الدخول من خلال رابط غير معتاد. ما التصرف الأكثر أمانًا؟",

        answers: [
            "عدم الضغط على الرابط والتحقق من الجهة المرسلة من مصدر موثوق",
            "فتح الرابط وإدخال كلمة المرور بسرعة",
            "إعادة إرسال الرابط للأصدقاء",
            "تعطيل برنامج الحماية"
        ],

        correct: 0
    },


    {
        question:
            "أي من التالي يُعد مثالًا على المصادقة متعددة العوامل MFA؟",

        answers: [
            "كلمة مرور بالإضافة إلى رمز يصل إلى جهاز موثوق",
            "استخدام كلمة مرور طويلة فقط",
            "استخدام اسم المستخدم وكلمة المرور فقط",
            "كتابة كلمة المرور مرتين"
        ],

        correct: 0
    },


    {
        question:
            "لماذا يُنصح باستخدام كلمة مرور مختلفة لكل حساب؟",

        answers: [
            "حتى لا يؤدي اختراق حساب واحد إلى تعريض الحسابات الأخرى للخطر",
            "لزيادة سرعة تسجيل الدخول",
            "لمنع تحديث النظام",
            "لتقليل مساحة التخزين"
        ],

        correct: 0
    },


    {
        question:
            "ما الفرق الأساسي بين التشفير Encryption والتجزئة Hashing؟",

        answers: [
            "التشفير مصمم لاستعادة البيانات بالمفتاح المناسب، بينما التجزئة تنتج قيمة يصعب عكسها إلى الأصل",
            "كلاهما يقومان بنفس الوظيفة تمامًا",
            "التجزئة تستخدم فقط لتسريع الإنترنت",
            "التشفير لا علاقة له بحماية البيانات"
        ],

        correct: 0
    },


    {
        question:
            "ما المقصود بمبدأ أقل صلاحية Least Privilege؟",

        answers: [
            "منح المستخدم أو النظام أقل قدر من الصلاحيات اللازمة لتنفيذ المهمة",
            "منح جميع المستخدمين صلاحيات المدير",
            "منع جميع المستخدمين من الوصول إلى النظام",
            "منح الصلاحيات بشكل دائم دون مراجعة"
        ],

        correct: 0
    },


    {
        question:
            "ما أفضل وصف للبرمجيات الخبيثة Malware؟",

        answers: [
            "برمجيات صُممت لتنفيذ نشاط ضار أو غير مرغوب فيه",
            "أي برنامج مجاني",
            "برنامج لتحرير الصور",
            "نظام تشغيل مفتوح المصدر"
        ],

        correct: 0
    },


    {
        question:
            "ما الهدف الأساسي من النسخ الاحتياطي Backup؟",

        answers: [
            "إمكانية استعادة البيانات عند فقدانها أو تلفها أو تعرضها لحادث أمني",
            "زيادة سرعة المعالج",
            "منع جميع أنواع الهجمات",
            "استبدال برامج مكافحة الفيروسات"
        ],

        correct: 0
    },


    {
        question:
            "ما المقصود بالتصيد الاحتيالي Phishing؟",

        answers: [
            "محاولة خداع المستخدم للحصول على معلومات حساسة من خلال رسالة أو موقع أو وسيلة مزيفة",
            "طريقة لتشفير الملفات",
            "نوع من النسخ الاحتياطي",
            "أداة لتحسين أداء الشبكة"
        ],

        correct: 0
    },


    {
        question:
            "إذا اكتشفت مؤسسة ثغرة أمنية في أحد برامجها، فما الإجراء الأكثر مناسبة؟",

        answers: [
            "تقييم الثغرة وتطبيق التحديث أو التصحيح الأمني المناسب في أقرب وقت",
            "تجاهلها إذا كان النظام يعمل",
            "نشر تفاصيل الثغرة للجميع قبل إصلاحها",
            "إيقاف جميع أنظمة المؤسسة إلى الأبد"
        ],

        correct: 0
    },


    {
        question:
            "أي سيناريو يمثل خرقًا لمبدأ السرية Confidentiality؟",

        answers: [
            "موظف غير مصرح له يطلع على ملف يحتوي على بيانات سرية",
            "توقف خادم عن العمل",
            "تعديل بيانات بطريقة غير صحيحة",
            "بطء شبكة المؤسسة"
        ],

        correct: 0
    }

];


/* =================================================
   VARIABLES
================================================= */

let questionIndex = 0;

let score = 0;

let selectedAnswer = null;

let quizQuestions = [];


/* =================================================
   SHUFFLE
================================================= */

function shuffleArray(array) {

    for (
        let i = array.length - 1;
        i > 0;
        i--
    ) {

        const j =
            Math.floor(
                Math.random() * (i + 1)
            );


        [
            array[i],
            array[j]
        ] = [
            array[j],
            array[i]
        ];

    }

    return array;

}


/* =================================================
   PREPARE QUIZ
================================================= */

function prepareQuiz() {

    quizQuestions =
        questions.map(
            function (question) {

                const answers =
                    question.answers.map(
                        function (
                            answer,
                            index
                        ) {

                            return {

                                text: answer,

                                correct:
                                    index ===
                                    question.correct

                            };

                        }
                    );


                shuffleArray(answers);


                return {

                    question:
                        question.question,

                    answers:
                        answers

                };

            }
        );


    shuffleArray(quizQuestions);

}


/* =================================================
   DISPLAY QUESTION
================================================= */

function displayQuestion() {

    const question =
        quizQuestions[questionIndex];


    selectedAnswer = null;


    /* رقم السؤال */

    questionNumber.textContent =
        "السؤال " +
        (questionIndex + 1) +
        " من " +
        quizQuestions.length;


    /* النقاط */

    scoreDisplay.textContent =
        "النقاط: " + score;


    /* السؤال */

    questionText.textContent =
        question.question;


    /* حذف الإجابات القديمة */

    answersContainer.innerHTML = "";


    /* إنشاء الإجابات */

    question.answers.forEach(
        function (answer) {

            const button =
                document.createElement(
                    "button"
                );


            button.type = "button";


            button.className =
                "btn btn-secondary quiz-option";


            button.textContent =
                answer.text;


            button.addEventListener(
                "click",
                function () {

                    selectAnswer(
                        button,
                        answer.correct
                    );

                }
            );


            answersContainer.appendChild(
                button
            );

        }
    );


    /* تعطيل التالي حتى يتم اختيار إجابة */

    nextButton.disabled = true;


    /* تغيير نص الزر في السؤال الأخير */

    if (
        questionIndex ===
        quizQuestions.length - 1
    ) {

        nextButton.innerHTML =
            'إنهاء الاختبار <span>✓</span>';

    }

    else {

        nextButton.innerHTML =
            'السؤال التالي <span>←</span>';

    }

}


/* =================================================
   SELECT ANSWER
================================================= */

function selectAnswer(
    button,
    isCorrect
) {

    const buttons =
        answersContainer.querySelectorAll(
            ".quiz-option"
        );


    buttons.forEach(
        function (item) {

            item.classList.remove(
                "selected"
            );

        }
    );


    button.classList.add(
        "selected"
    );


    selectedAnswer =
        isCorrect;


    nextButton.disabled = false;

}


/* =================================================
   NEXT QUESTION
================================================= */

nextButton.addEventListener(
    "click",
    function () {

        if (
            selectedAnswer === null
        ) {

            return;

        }


        /* حساب النقطة */

        if (
            selectedAnswer === true
        ) {

            score++;

        }


        /* الانتقال للسؤال التالي */

        if (
            questionIndex <
            quizQuestions.length - 1
        ) {

            questionIndex++;

            displayQuestion();

        }

        else {

            showResult();

        }

    }
);


/* =================================================
   SHOW RESULT
================================================= */

function showResult() {

    quiz.style.display =
        "none";


    resultSection.style.display =
        "block";


    const percentage =
        Math.round(
            (score /
            quizQuestions.length) *
            100
        );


    finalScore.textContent =
        score +
        " / " +
        quizQuestions.length +
        " — " +
        percentage +
        "%";


    if (percentage >= 90) {

        resultLevel.textContent =
            "ممتاز";

        resultMessage.textContent =
            "لديك أساس قوي جدًا في أمن المعلومات. استمر في تطوير معرفتك ومهاراتك.";

    }

    else if (percentage >= 75) {

        resultLevel.textContent =
            "جيد جدًا";

        resultMessage.textContent =
            "لديك معرفة جيدة جدًا بالمفاهيم الأمنية الأساسية، ويمكنك الانتقال إلى موضوعات أكثر تقدمًا.";

    }

    else if (percentage >= 60) {

        resultLevel.textContent =
            "جيد";

        resultMessage.textContent =
            "لديك أساس جيد، لكن ما زالت هناك بعض المفاهيم التي تحتاج إلى مراجعة.";

    }

    else {

        resultLevel.textContent =
            "يحتاج إلى تطوير";

        resultMessage.textContent =
            "ابدأ من أساسيات أمن المعلومات في صفحة التعلّم، ثم أعد الاختبار مرة أخرى.";

    }

}


/* =================================================
   RESTART QUIZ
================================================= */

restartButton.addEventListener(
    "click",
    function () {

        questionIndex = 0;

        score = 0;

        selectedAnswer = null;


        prepareQuiz();


        resultSection.style.display =
            "none";


        quiz.style.display =
            "block";


        displayQuestion();

    }
);


/* =================================================
   START QUIZ
================================================= */

prepareQuiz();

displayQuestion();

});