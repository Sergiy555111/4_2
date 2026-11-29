document.addEventListener('DOMContentLoaded', () => {
    const btnOpenModal = document.querySelector('#btnOpenModal');
    const modalBlock = document.querySelector('#modalBlock');
    const closeModal = document.querySelector('#closeModal');
    const questionTitle = document.querySelector('#question');
    const formAnswers = document.querySelector('#formAnswers');
    const nextButton = document.querySelector('#next');
    const prevButton = document.querySelector('#prev');

    const questions = [
        {
            question: "Якого кольору бургер?",
            answers: [
                {
                    title: 'Стандарт',
                    url: './image/burger.png'
                },
                {
                    title: 'Чорний',
                    url: './image/burgerBlack.png'
                }
            ],
            type: 'radio'
        },
        {
            question: "З якого м'яса котлета?",
            answers: [
                {
                    title: 'Курка',
                    url: './image/chickenMeat.png'
                },
                {
                    title: 'Яловичина',
                    url: './image/beefMeat.png'
                },
                {
                    title: 'Свинина',
                    url: './image/porkMeat.png'
                }
            ],
            type: 'radio'
        },
        {
            question: "Додаткові інгредієнти?",
            answers: [
                {
                    title: 'Помідор',
                    url: './image/tomato.png'
                },
                {
                    title: 'Огірок',
                    url: './image/cucumber.png'
                },
                {
                    title: 'Салат',
                    url: './image/salad.png'
                },
                {
                    title: 'Цибуля',
                    url: './image/onion.png'
                }
            ],
            type: 'checkbox'
        },
        {
            question: "Додати соус?",
            answers: [
                {
                    title: 'Часниковий',
                    url: './image/sauce1.png'
                },
                {
                    title: 'Томатний',
                    url: './image/sauce2.png'
                },
                {
                    title: 'Гірчичний',
                    url: './image/sauce3.png'
                }
            ],
            type: 'radio'
        }
    ];

    let numberQuestion = 0;

    const renderAnswers = (index) => {
        questions[index].answers.forEach((answer, answerIndex) => {
            const answerItem = document.createElement('div');
            answerItem.classList.add('answers-item', 'd-flex', 'justify-content-center');

            answerItem.innerHTML = `
                <input type="${questions[index].type}" id="answerItem${answerIndex}" name="answer" class="d-none" value="${answer.title}">
                <label for="answerItem${answerIndex}" class="d-flex flex-column justify-content-between">
                    <img class="answerImg" src="${answer.url}" alt="burger">
                    <span>${answer.title}</span>
                </label>
            `;

            formAnswers.appendChild(answerItem);
        });
    };

    const renderQuestions = (indexQuestion) => {
        formAnswers.innerHTML = '';

        if (numberQuestion === 0) {
            prevButton.classList.add('d-none');
        } else if (numberQuestion > 0) {
            prevButton.classList.remove('d-none');
        }

        if (numberQuestion === questions.length - 1) {
            nextButton.classList.add('d-none');
        } else {
            nextButton.classList.remove('d-none');
        }

        questionTitle.textContent = questions[indexQuestion].question;
        renderAnswers(indexQuestion);
    };

    const playTest = () => {
        numberQuestion = 0;
        renderQuestions(numberQuestion);
    };

    btnOpenModal.addEventListener('click', () => {
        modalBlock.classList.add('d-block');
        playTest();
    });

    closeModal.addEventListener('click', () => {
        modalBlock.classList.remove('d-block');
    });

    nextButton.addEventListener('click', () => {
        if (numberQuestion < questions.length - 1) {
            numberQuestion++;
            renderQuestions(numberQuestion);
        }
    });

    prevButton.addEventListener('click', () => {
        if (numberQuestion > 0) {
            numberQuestion--;
            renderQuestions(numberQuestion);
        }
    });
});