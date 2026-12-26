
// Get HTML elements
const $ = (id) => document.getElementById(id);

// Quiz variables
let selectedCategory = "9";
let questions = [];
let currentQuestion = 0;
let score = 0;
let wrongAnswers = 0;
let skippedAnswers = 0;
let userAnswers = [];
let timeLeft = 30;
let timerInterval = null;
let answered = false;
let quizSettings = {};
let loadingId = 0;
let quizActive = false;

const categoryNames = {
    "9": "General Knowledge",
    "18": "Computer Science",
    "programming": "Programming",
    "17": "Science & Nature",
    "21": "Sports",
    "23": "History"
};

// LocalStorage functions
function getStorage(key, defaultValue) {
    try {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : defaultValue;
    } catch (error) {
        return defaultValue;
    }
}

function saveStorage(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
        showToast("Unable to save data on this device.", "error");
    }
}

let quizHistory = getStorage("quizFlowHistory", []);

if (!Array.isArray(quizHistory)) {
    quizHistory = [];
}

// Programming question bank
// Format: Question, correct answer, three wrong answers

const programmingQuestions = {
    easy: [
        ["What does HTML stand for?", "HyperText Markup Language", "HighText Machine Language", "Hyper Transfer Main Language", "Home Tool Markup Language"],
        ["Which language is used to style websites?", "CSS", "Python", "SQL", "Java"],
        ["Which HTML tag creates a paragraph?", "<p>", "<h1>", "<div>", "<img>"],
        ["Which symbol starts a JavaScript single-line comment?", "//", "##", "<!--", "**"],
        ["Which keyword declares a constant?", "const", "var", "let", "static"],
        ["Which HTML tag creates a hyperlink?", "<a>", "<link>", "<href>", "<url>"],
        ["Which CSS property changes text color?", "color", "font-color", "text-style", "background"],
        ["Which HTML tag displays an image?", "<img>", "<picture-img>", "<image>", "<src>"],
        ["Which JavaScript method prints to the console?", "console.log()", "print.log()", "document.log()", "console.print()"],
        ["What is the index of the first array element?", "0", "1", "-1", "2"],
        ["Which HTML tag creates a button?", "<button>", "<btn>", "<click>", "<submit>"],
        ["Which CSS property controls text size?", "font-size", "text-size", "font-weight", "size"],
        ["Which value represents true or false?", "Boolean", "String", "Array", "Object"],
        ["Which file extension is used for JavaScript?", ".js", ".css", ".html", ".java"],
        ["Which operator assigns a value?", "=", "==", "===", "!="],
        ["Which HTML tag creates a line break?", "<br>", "<hr>", "<break>", "<lb>"],
        ["Which CSS property changes background color?", "background-color", "bg-color", "color", "background-style"],
        ["Which keyword declares a function?", "function", "func", "def", "method"],
        ["Which method shows a browser alert?", "alert()", "message()", "popup()", "notify()"],
        ["Which brackets are used to create an array?", "[]", "{}", "()", "<>"]
    ],

    medium: [
        ["What does DOM stand for?", "Document Object Model", "Data Object Method", "Digital Output Model", "Document Order Method"],
        ["Which method selects an element by ID?", "getElementById()", "getElement()", "queryById()", "selectId()"],
        ["Which method adds an item to the end of an array?", "push()", "pop()", "shift()", "slice()"],
        ["Which method removes the last array element?", "pop()", "push()", "unshift()", "map()"],
        ["Which operator checks both value and type?", "===", "==", "=", "!="],
        ["Which method converts JSON text into an object?", "JSON.parse()", "JSON.stringify()", "JSON.convert()", "JSON.object()"],
        ["Which method converts an object into JSON text?", "JSON.stringify()", "JSON.parse()", "JSON.read()", "JSON.write()"],
        ["Which API stores data in the browser across sessions?", "localStorage", "console", "Math", "navigator"],
        ["Which method adds an event handler?", "addEventListener()", "addEvent()", "createEvent()", "listenEvent()"],
        ["Which keyword handles errors in a try block?", "catch", "throw", "return", "break"],
        ["Which CSS display value creates a grid?", "grid", "block", "inline", "hidden"],
        ["Which CSS property controls Flexbox main-axis alignment?", "justify-content", "align-items", "font-align", "text-align"],
        ["Which method returns the number of characters in a string as a property?", "length", "size", "count", "total"],
        ["Which JavaScript method creates a new array by transforming each item?", "map()", "pop()", "push()", "join()"],
        ["Which method selects the first matching CSS selector?", "querySelector()", "querySelectorAll()", "getElementsByClassName()", "getElementsByTagName()"],
        ["Which keyword stops a loop?", "break", "continue", "skip", "stop"],
        ["Which function executes code repeatedly after a delay?", "setInterval()", "setTimeout()", "clearInterval()", "request()"],
        ["Which method removes whitespace from both ends of a string?", "trim()", "slice()", "split()", "replaceAll()"],
        ["What does API stand for?", "Application Programming Interface", "Advanced Program Internet", "Application Process Input", "Automatic Programming Integration"],
        ["Which method prevents a form's default submission?", "preventDefault()", "stopDefault()", "cancelForm()", "preventSubmit()"]
    ],

    hard: [
        ["What does an async function always return?", "A Promise", "A String", "An Array", "Undefined"],
        ["What does await do inside an async function?", "Pauses that function until a promise settles", "Stops the entire browser", "Creates a new thread", "Deletes a promise"],
        ["Which method waits for all promises to fulfill?", "Promise.all()", "Promise.race()", "Promise.any()", "Promise.resolve()"],
        ["What is a closure?", "A function with access to its lexical environment", "A closed browser window", "An empty object", "A loop ending condition"],
        ["What is the result of typeof null?", "object", "null", "undefined", "boolean"],
        ["Which method creates a shallow copy of an array?", "slice()", "pop()", "shift()", "sort()"],
        ["Which keyword has block scope?", "let", "var", "function only", "global"],
        ["What does event bubbling mean?", "An event propagates from a target toward its ancestors", "An event deletes its target", "An event runs only once", "An event stops automatically"],
        ["Which operator provides a fallback for null or undefined?", "??", "&&", "===", "**"],
        ["Which method checks whether a value is an array?", "Array.isArray()", "typeof()", "Array.check()", "isObject()"],
        ["Which method reduces an array to a single accumulated value?", "reduce()", "filter()", "map()", "reverse()"],
        ["What does Object.keys() return?", "An array of own enumerable string keys", "All object values", "A JSON string", "A Boolean"],
        ["Which syntax represents the spread operator?", "...", "=>", "??", "::"],
        ["Which keyword manually raises an exception?", "throw", "catch", "error", "return"],
        ["What does optional chaining use?", "?.", "??", "::", "&&"],
        ["What is the default sort behavior of Array.sort()?", "String-based ordering", "Numeric ascending ordering", "Random ordering", "Numeric descending ordering"],
        ["Which object can cancel a fetch request?", "AbortController", "FetchController", "RequestStopper", "PromiseController"],
        ["What does NaN stand for?", "Not a Number", "Null and None", "New Array Number", "Negative Absolute Number"],
        ["Which method creates an array containing unique values from a Set?", "Array.from()", "Array.join()", "Set.push()", "Object.keys()"],
        ["What is debouncing?", "Delaying execution until repeated calls stop for a period", "Running every call immediately", "Deleting duplicate variables", "Increasing network speed"]
    ]
};

// Shuffle array items
function shuffle(array) {
    const result = [...array];

    for (let i = result.length - 1; i > 0; i--) {
        const randomIndex = Math.floor(Math.random() * (i + 1));

        [result[i], result[randomIndex]] =
            [result[randomIndex], result[i]];
    }

    return result;
}

// Decode special characters from the API
function decodeText(text) {
    const textarea = document.createElement("textarea");
    textarea.innerHTML = text;
    return textarea.value;
}

// Create an element safely
function createElement(tag, className, text) {
    const element = document.createElement(tag);

    if (className) {
        element.className = className;
    }

    if (text !== undefined) {
        element.textContent = text;
    }

    return element;
}

// Show notifications
function showToast(message, type = "success") {
    const toast = createElement("div", `toast ${type}`);

    const icon = createElement(
        "i",
        type === "error"
            ? "fa-solid fa-circle-exclamation"
            : "fa-solid fa-circle-check"
    );

    toast.append(icon, createElement("span", "", message));

    $("toast-container").appendChild(toast);

    setTimeout(() => {
        toast.remove();
    }, 3000);
}

// Switch between screens
function showScreen(screenId) {
    document.querySelectorAll(".screen").forEach((screen) => {
        screen.hidden = true;
    });

    $(screenId).hidden = false;

    document.querySelectorAll(".nav-btn").forEach((button) => {
        button.classList.remove("active");
    });

    if (screenId === "home-screen") {
        $("home-btn").classList.add("active");
    }

    if (screenId === "leaderboard-screen") {
        $("leaderboard-btn").classList.add("active");
    }

    if (screenId === "history-screen") {
        $("history-btn").classList.add("active");
    }

    window.scrollTo(0, 0);
}

// Navigation
function navigateTo(screenId) {
    if (quizActive) {
        const leave = confirm(
            "Do you want to leave this quiz? Your progress will be lost."
        );

        if (!leave) {
            return;
        }
    }

    loadingId++;
    quizActive = false;
    clearInterval(timerInterval);

    if (screenId === "home-screen") {
        updateStats();
    }

    if (screenId === "leaderboard-screen") {
        renderLeaderboard();
    }

    if (screenId === "history-screen") {
        renderHistory();
    }

    showScreen(screenId);
}

$("home-btn").addEventListener("click", () => {
    navigateTo("home-screen");
});

$("logo").addEventListener("click", (event) => {
    event.preventDefault();
    navigateTo("home-screen");
});

$("leaderboard-btn").addEventListener("click", () => {
    navigateTo("leaderboard-screen");
});

$("history-btn").addEventListener("click", () => {
    navigateTo("history-screen");
});

$("explore-btn").addEventListener("click", () => {
    $("categories-section").scrollIntoView({
        behavior: "smooth"
    });
});

// Category selection
document.querySelectorAll(".category-card").forEach((card) => {
    card.addEventListener("click", () => {
        document.querySelectorAll(".category-card").forEach((item) => {
            item.classList.remove("selected");
            item.setAttribute("aria-pressed", "false");
        });

        card.classList.add("selected");
        card.setAttribute("aria-pressed", "true");

        selectedCategory = card.dataset.category;

        showToast(`${categoryNames[selectedCategory]} selected`);
    });

    card.setAttribute(
        "aria-pressed",
        String(card.classList.contains("selected"))
    );
});

// Dark and light mode
let theme = getStorage("quizFlowTheme", "dark");

function applyTheme() {
    document.body.classList.toggle("light-mode", theme === "light");

    $("theme-btn").innerHTML = theme === "light"
        ? '<i class="fa-solid fa-moon"></i>'
        : '<i class="fa-solid fa-sun"></i>';

    $("theme-btn").setAttribute(
        "aria-label",
        theme === "light"
            ? "Switch to dark mode"
            : "Switch to light mode"
    );
}

$("theme-btn").addEventListener("click", () => {
    theme = theme === "dark" ? "light" : "dark";

    saveStorage("quizFlowTheme", theme);
    applyTheme();
});

// Get programming questions
function getProgrammingQuestions(amount, difficulty) {
    return shuffle(programmingQuestions[difficulty])
        .slice(0, amount)
        .map((item) => {
            return {
                question: item[0],
                correct: item[1],
                options: shuffle(item.slice(1)),
                difficulty: difficulty
            };
        });
}

// Fetch questions from Open Trivia DB
async function fetchQuestions() {
    if (quizSettings.category === "programming") {
        return getProgrammingQuestions(
            quizSettings.amount,
            quizSettings.difficulty
        );
    }

    const url = new URL("https://opentdb.com/api.php");

    url.searchParams.set("amount", quizSettings.amount);
    url.searchParams.set("category", quizSettings.category);
    url.searchParams.set("difficulty", quizSettings.difficulty);
    url.searchParams.set("type", "multiple");

    const controller = new AbortController();

    const timeout = setTimeout(() => {
        controller.abort();
    }, 15000);

    try {
        const response = await fetch(url, {
            signal: controller.signal
        });

        if (!response.ok) {
            throw new Error("Unable to connect to the quiz API.");
        }

        const data = await response.json();

        if (data.response_code === 1) {
            throw new Error(
                "Not enough questions available. Try fewer questions or another difficulty."
            );
        }

        if (data.response_code === 5) {
            throw new Error(
                "Too many requests. Please wait a few seconds and try again."
            );
        }

        if (data.response_code !== 0 || !data.results.length) {
            throw new Error("Questions are currently unavailable.");
        }

        return data.results.map((item) => {
            const correct = decodeText(item.correct_answer);

            const options = item.incorrect_answers.map((answer) => {
                return decodeText(answer);
            });

            options.push(correct);

            return {
                question: decodeText(item.question),
                correct: correct,
                options: shuffle(options),
                difficulty: item.difficulty
            };
        });

    } finally {
        clearTimeout(timeout);
    }
}

// Read quiz settings
$("start-quiz-btn").addEventListener("click", () => {
    const name = $("player-name").value.trim();

    if (!name) {
        showToast("Please enter your name.", "error");
        $("player-name").focus();
        return;
    }

    quizSettings = {
        name: name,
        category: selectedCategory,
        difficulty: $("difficulty").value,
        amount: Number($("question-count").value),
        time: Number($("time-limit").value)
    };

    saveStorage("quizFlowSettings", quizSettings);

    startQuiz();
});

// Start a new quiz
async function startQuiz() {
    clearInterval(timerInterval);

    const requestId = ++loadingId;

    quizActive = false;
    currentQuestion = 0;
    score = 0;
    wrongAnswers = 0;
    skippedAnswers = 0;
    userAnswers = [];
    questions = [];
    answered = false;

    $("review-section").hidden = true;

    showScreen("loading-screen");

    try {
        const newQuestions = await fetchQuestions();

        if (requestId !== loadingId) {
            return;
        }

        questions = newQuestions;

        if (!questions.length) {
            throw new Error("No questions found.");
        }

        quizActive = true;

        $("quiz-category").textContent =
            categoryNames[quizSettings.category];

        showScreen("quiz-screen");

        displayQuestion();

    } catch (error) {
        if (requestId !== loadingId) {
            return;
        }

        $("error-message").textContent =
            error.name === "AbortError"
                ? "Request timed out. Please try again."
                : error.message;

        showScreen("error-screen");
    }
}

// Display current question
function displayQuestion() {
    clearInterval(timerInterval);

    answered = false;

    const question = questions[currentQuestion];

    $("question-number").textContent =
        `Question ${currentQuestion + 1} of ${questions.length}`;

    $("question-text").textContent = question.question;

    $("question-difficulty").textContent =
        question.difficulty.charAt(0).toUpperCase() +
        question.difficulty.slice(1);

    $("live-score").textContent = `Score: ${score}`;

    $("quiz-progress").style.width =
        `${(currentQuestion / questions.length) * 100}%`;

    $("options-container").replaceChildren();

    $("answer-feedback").hidden = true;
    $("answer-feedback").className = "answer-feedback";

    $("next-btn").disabled = true;
    $("skip-btn").disabled = false;

    $("next-btn").innerHTML =
        currentQuestion === questions.length - 1
            ? 'View Results <i class="fa-solid fa-flag-checkered"></i>'
            : 'Next Question <i class="fa-solid fa-arrow-right"></i>';

    const letters = ["A", "B", "C", "D"];

    question.options.forEach((option, index) => {
        const button = createElement("button", "option-btn");

        const letter = createElement(
            "span",
            "option-letter",
            letters[index]
        );

        const optionText = createElement(
            "span",
            "option-text",
            option
        );

        button.append(letter, optionText);

        button.addEventListener("click", () => {
            checkAnswer(option);
        });

        $("options-container").appendChild(button);
    });

    startTimer();
}

// Countdown timer
function startTimer() {
    clearInterval(timerInterval);

    timeLeft = quizSettings.time;

    $("timer-box").classList.remove("warning");

    if (timeLeft === 0) {
        $("timer").textContent = "No Limit";
        return;
    }

    $("timer").textContent = `${timeLeft}s`;

    const endTime = Date.now() + timeLeft * 1000;

    timerInterval = setInterval(() => {
        timeLeft = Math.max(
            0,
            Math.ceil((endTime - Date.now()) / 1000)
        );

        $("timer").textContent = `${timeLeft}s`;

        if (timeLeft <= 5) {
            $("timer-box").classList.add("warning");
        }

        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            checkAnswer(null, "timeout");
        }
    }, 200);
}

// Check the selected answer
function checkAnswer(selectedAnswer, reason = "answer") {
    if (answered || !quizActive) {
        return;
    }

    answered = true;

    clearInterval(timerInterval);

    const question = questions[currentQuestion];

    const isCorrect = selectedAnswer === question.correct;

    let status;

    if (selectedAnswer === null) {
        skippedAnswers++;
        status = "skipped";
    } else if (isCorrect) {
        score++;
        status = "correct";
    } else {
        wrongAnswers++;
        status = "incorrect";
    }

    userAnswers.push({
        question: question.question,
        selected: selectedAnswer,
        correct: question.correct,
        status: status,
        reason: reason
    });

    document.querySelectorAll(".option-btn").forEach((button, index) => {
        button.disabled = true;

        const option = question.options[index];

        if (option === question.correct) {
            button.classList.add("correct");

            button.appendChild(
                createElement("i", "fa-solid fa-circle-check")
            );
        } else if (option === selectedAnswer) {
            button.classList.add("incorrect");

            button.appendChild(
                createElement("i", "fa-solid fa-circle-xmark")
            );
        }
    });

    const feedback = $("answer-feedback");

    feedback.hidden = false;
    feedback.className = `answer-feedback ${status}`;

    if (isCorrect) {
        feedback.textContent = "Correct answer! Well done.";
    } else if (reason === "timeout") {
        feedback.textContent =
            `Time is up! Correct answer: ${question.correct}`;
    } else if (reason === "skip") {
        feedback.textContent =
            `Question skipped. Correct answer: ${question.correct}`;
    } else {
        feedback.textContent =
            `Incorrect! Correct answer: ${question.correct}`;
    }

    $("live-score").textContent = `Score: ${score}`;

    $("quiz-progress").style.width =
        `${((currentQuestion + 1) / questions.length) * 100}%`;

    $("next-btn").disabled = false;
    $("skip-btn").disabled = true;
}

// Next question
$("next-btn").addEventListener("click", () => {
    if (!answered || !quizActive) {
        return;
    }

    currentQuestion++;

    if (currentQuestion < questions.length) {
        displayQuestion();
    } else {
        finishQuiz();
    }
});

// Skip question
$("skip-btn").addEventListener("click", () => {
    checkAnswer(null, "skip");
});

// Quit quiz
$("quit-btn").addEventListener("click", () => {
    navigateTo("home-screen");
});

// Calculate final result
function finishQuiz() {
    if (!quizActive) {
        return;
    }

    quizActive = false;

    clearInterval(timerInterval);

    const percentage = Math.round(
        (score / questions.length) * 100
    );

    $("final-percentage").textContent = `${percentage}%`;

    $("score-circle").style.setProperty(
        "--score",
        `${percentage}%`
    );

    $("result-total").textContent = questions.length;
    $("result-correct").textContent = score;
    $("result-wrong").textContent = wrongAnswers;
    $("result-skipped").textContent = skippedAnswers;

    let message;

    if (percentage === 100) {
        message = "Perfect score! Outstanding performance.";
    } else if (percentage >= 80) {
        message = "Excellent work! Keep it up.";
    } else if (percentage >= 60) {
        message = "Great job! You are improving.";
    } else if (percentage >= 40) {
        message = "Good effort! Keep practicing.";
    } else {
        message = "Keep learning and try again!";
    }

    $("result-message").textContent =
        `${quizSettings.name}, ${message}`;

    const result = {
        id: Date.now(),
        name: quizSettings.name,
        category: categoryNames[quizSettings.category],
        difficulty: quizSettings.difficulty,
        total: questions.length,
        correct: score,
        wrong: wrongAnswers,
        skipped: skippedAnswers,
        percentage: percentage,
        date: new Date().toISOString()
    };

    quizHistory.unshift(result);

    saveStorage("quizFlowHistory", quizHistory);

    updateStats();
    renderReview();

    showScreen("result-screen");

    showToast("Quiz completed successfully!");
}

// Review all answers
function renderReview() {
    const container = $("review-container");

    container.replaceChildren();

    userAnswers.forEach((answer, index) => {
        const card = createElement(
            "div",
            `review-card ${answer.status}`
        );

        const title = createElement(
            "h3",
            "",
            `${index + 1}. ${answer.question}`
        );

        let selectedText = answer.selected;

        if (selectedText === null) {
            selectedText = answer.reason === "timeout"
                ? "Time expired"
                : "Skipped";
        }

        const selected = createElement(
            "p",
            answer.status === "correct"
                ? "correct-answer"
                : "wrong-answer",
            `Your answer: ${selectedText}`
        );

        const correct = createElement(
            "p",
            "correct-answer",
            `Correct answer: ${answer.correct}`
        );

        card.append(title, selected, correct);

        container.appendChild(card);
    });
}

$("review-btn").addEventListener("click", () => {
    const section = $("review-section");

    section.hidden = !section.hidden;

    if (!section.hidden) {
        section.scrollIntoView({
            behavior: "smooth"
        });
    }
});

// Update home statistics
function updateStats() {
    const totalQuizzes = quizHistory.length;

    const totalCorrect = quizHistory.reduce((total, quiz) => {
        return total + quiz.correct;
    }, 0);

    const totalQuestions = quizHistory.reduce((total, quiz) => {
        return total + quiz.total;
    }, 0);

    const bestScore = quizHistory.reduce((best, quiz) => {
        return Math.max(best, quiz.percentage);
    }, 0);

    const averageScore = totalQuestions
        ? Math.round((totalCorrect / totalQuestions) * 100)
        : 0;

    $("total-quizzes").textContent = totalQuizzes;
    $("best-score").textContent = `${bestScore}%`;
    $("average-score").textContent = `${averageScore}%`;
    $("total-correct").textContent = totalCorrect;
}

// Display leaderboard
function renderLeaderboard() {
    const tableBody = $("leaderboard-body");

    tableBody.replaceChildren();

    const sortedScores = [...quizHistory].sort((a, b) => {
        return b.percentage - a.percentage ||
            b.correct - a.correct ||
            b.id - a.id;
    });

    const topScores = sortedScores.slice(0, 10);

    $("leaderboard-empty").hidden = topScores.length > 0;

    topScores.forEach((quiz, index) => {
        const row = document.createElement("tr");

        const rankCell = document.createElement("td");

        const rank = createElement(
            "span",
            index === 0 ? "rank-badge gold" : "rank-badge",
            index + 1
        );

        rankCell.appendChild(rank);

        row.append(
            rankCell,
            createElement("td", "", quiz.name),
            createElement("td", "", quiz.category),
            createElement("td", "", quiz.difficulty),
            createElement("td", "score-badge", `${quiz.percentage}%`)
        );

        tableBody.appendChild(row);
    });
}

// Display quiz history
function renderHistory() {
    const container = $("history-container");

    container.replaceChildren();

    $("history-empty").hidden = quizHistory.length > 0;

    $("clear-history-btn").disabled =
        quizHistory.length === 0;

    quizHistory.forEach((quiz) => {
        const card = createElement("div", "history-card");

        const info = createElement("div", "history-info");

        const date = new Date(quiz.date).toLocaleString("en-IN");

        info.append(
            createElement("h3", "", quiz.category),
            createElement(
                "p",
                "",
                `${quiz.name} • ${quiz.difficulty} • ${quiz.total} Questions`
            ),
            createElement("p", "", date)
        );

        const result = createElement("div", "history-score");

        result.append(
            createElement("h3", "", `${quiz.percentage}%`),
            createElement(
                "p",
                "",
                `${quiz.correct}/${quiz.total} Correct`
            )
        );

        card.append(info, result);

        container.appendChild(card);
    });
}

// Clear history
$("clear-history-btn").addEventListener("click", () => {
    if (!quizHistory.length) {
        return;
    }

    const confirmed = confirm(
        "Clear all quiz history, statistics and leaderboard scores?"
    );

    if (!confirmed) {
        return;
    }

    quizHistory = [];

    saveStorage("quizFlowHistory", quizHistory);

    updateStats();
    renderHistory();

    showToast("Quiz history cleared.");
});

// Result and error screen buttons
$("play-again-btn").addEventListener("click", startQuiz);

$("retry-btn").addEventListener("click", startQuiz);

$("result-home-btn").addEventListener("click", () => {
    navigateTo("home-screen");
});

$("error-home-btn").addEventListener("click", () => {
    navigateTo("home-screen");
});

// Restore previous quiz settings
function restoreSettings() {
    const settings = getStorage("quizFlowSettings", null);

    if (!settings) {
        return;
    }

    $("player-name").value = settings.name || "";

    $("difficulty").value = settings.difficulty || "easy";

    $("question-count").value = String(settings.amount || 10);

    $("time-limit").value = String(settings.time ?? 30);

    selectedCategory = categoryNames[settings.category]
        ? settings.category
        : "9";

    document.querySelectorAll(".category-card").forEach((card) => {
        const selected = card.dataset.category === selectedCategory;

        card.classList.toggle("selected", selected);

        card.setAttribute("aria-pressed", String(selected));
    });
}

// Initialize application
function initialize() {
    applyTheme();
    restoreSettings();
    updateStats();
    showScreen("home-screen");
}

initialize();
