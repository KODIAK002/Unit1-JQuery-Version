/*-----------------------------------------------------------------------------------------------------------------------------------*/
                                                    //Nav Logic (jQuery version)

const $practiceQuiz = $('.practice-quiz');
const practiceText = $practiceQuiz.text();
$practiceQuiz.on('mouseenter', function() {
    $(this).text("Practice Quiz - Bird Knowledge");
});

$practiceQuiz.on('mouseleave', function() {
    $(this).text(practiceText);
});

const $quiz1Hover = $('.quiz1');
const quiz1Text = $quiz1Hover.text();
$quiz1Hover.on('mouseenter', function() {
    $(this).text("Quiz 1 - Halo Lore");
});

$quiz1Hover.on('mouseleave', function() {
    $(this).text(quiz1Text);
});

const $quiz3Hover = $('.quiz3');
const quiz3Text = $quiz3Hover.text();
$quiz3Hover.on('mouseenter', function() {
    $(this).text("Quiz 3 - History");
});

$quiz3Hover.on('mouseleave', function() {
    $(this).text(quiz3Text);
});


/*-----------------------------------------------------------------------------------------------------------------------------------*/
                                                    //Page Logic (jQuery version)


const $backButton = $('#back');
const $nextButton = $('#next');
const $box1 = $('.quiz-box');
const $box2 = $('.quiz-box2');
const $box3 = $('.quiz-box3');
const $box4 = $('.quiz-box-score');
const $buttonBox = $('.buttons');


let activePage = 0;
function pageIndex() {
    if (activePage === 0) {
        $box1.show();
        $box2.hide();
        $box3.hide();
        $box4.hide();
        $backButton.show();
    } else if (activePage === 1) {
        $box1.hide();
        $box2.show();
        $box3.hide();
        $box4.hide();
    } else if (activePage === 2) {
        $box1.hide();
        $box2.hide();
        $box3.show();
        $box4.hide();
        $nextButton.show();
    } else if (activePage === 3) {
        $box1.hide();
        $box2.hide();
        $box3.hide();
        $box4.show();
        $nextButton.hide();
    } else {
        $box1.hide();
        $box2.hide();
        $box3.hide();
        $box4.hide();
        $backButton.hide();
        console.log("Error Paged To Far");
    }
}
pageIndex();

$buttonBox.on('click', function(event) {
    if ($(event.target).attr('id') === 'next') {
        activePage = activePage + 1;
        pageIndex();
        console.log(activePage);
    } else if ($(event.target).attr('id') === 'back') {
        activePage = activePage - 1;
        pageIndex();
        console.log(activePage);
    }
});


/*-----------------------------------------------------------------------------------------------------------------------------------*/
                                                    //Quiz Logic (jQuery version)

let correctScore = 0;
let wrongScore = 0;
const $scoreDisplay = $('.score');
const $answearChoices = $('.page1, .page2, .page3');

$answearChoices.on('click', function(event) {
    const $quiz = $(this);
    const $quizAnswears = $quiz.find('button');
    const $correctAnswear = $quiz.find('.true');

    if ($(event.target).hasClass('true')) {
        correctScore += 1;
        $correctAnswear.css('background-color', 'green');
    } else {
        wrongScore += 1;
        $quizAnswears.css('background-color', 'red');
        $correctAnswear.css('background-color', 'green');
    }

    $scoreDisplay.text(`Correct ${correctScore} vs Wrong ${wrongScore}`);

    $correctAnswear.addClass('correct');
    $quizAnswears.each(function() {
        if (!$(this).hasClass('true')) {
            $(this).addClass('wrong');
        }
        $(this).prop('disabled', true);
    });
});
