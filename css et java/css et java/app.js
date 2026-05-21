$('.m-nav-toggle').click(function(e){
    e.preventDefault();
    $('.m-right').toggleClass('is-open');
    $('.m-nav-toggle').toggleClass('is-open');
})

/*pour la bande d'annonce*/
document.addEventListener("DOMContentLoaded", function() {
    var textOverlay = document.getElementById("text-overlay");

    // Afficher le texte au chargement de la page
    textOverlay.classList.remove("hidden");

    // Enlever le texte après un certain délai (par exemple, 5 secondes)
    setTimeout(function() {
        textOverlay.classList.add("hidden");
    }, 4000); // 5000 millisecondes = 5 secondes
});

/*pour le quizz*/
const quizData = [
    {
        question: "Qui est l'adversaire de Rocky ?",
        a: "Drago",
        b: "Drako",
        c: "Drasko",
        d: "Dragho",
        correct: "a",
    },
    {
        question: "Où se déroule le combat final  ?",
        a: "Saint-Petersbourg",
        b: "Moscou",
        c: "Russie",
        d: "Kiev",
        correct: "b",
    },
    {
        question: "Quel événement tragique arrive à Rocky?",
        a: "La mort de sa femme",
        b: "Une défaite",
        c: "La mort de son meilleur ami",
        d: "La mort de son fils",
        correct: "c",
    },
    {
        question: "Quel acteur célèbre joue Rocky ?",
        a: "Brad pitt",
        b: "Leonardo Dicaprio",
        c: "Tom cruise",
        d: "Sylvester Stalone",
        correct: "d",
       
    },
    {
        question: "Quel cadeau est offert à paulie  ?",
        a: "une maison",
        b: "Une voiture",
        c: "Une montre",
        d: "Un robot",
        correct: "d",
       
    },
    
]
const quiz= document.getElementById('quiz')
const answerEls = document.querySelectorAll('.answer')
const questionEl= document.getElementById('question')
const a_text= document.getElementById('a_text')
const b_text= document.getElementById('b_text')
const c_text= document.getElementById('c_text')
const d_text= document.getElementById('d_text')
const submitBtn = document.getElementById('submit')

let currentQuiz = 0
let score= 0 

loadQuiz()
 function loadQuiz() {
    deselectAnswers()
    const currentQuizData = quizData[currentQuiz]
    questionEl.innerText = currentQuizData.question
    a_text.innerText = currentQuizData.a
    b_text.innerText = currentQuizData.b
    c_text.innerText = currentQuizData.c
    d_text.innerText = currentQuizData.d
    
 }

 function deselectAnswers(){
    answerEls.forEach(answerEl => answerEl.checked = false)
 }
 function getSelected() {
    let answer = undefined; // Déclaration explicite de la variable
    answerEls.forEach(answerEl => { // Utilisation de forEach sur answerEls, et correction du nom de la variable dans la boucle
        if (answerEl.checked) { // Utilisation de answerEl.checked pour vérifier si l'élément est coché
            answer = answerEl.id;
        }
    });
    return answer;
}

 submitBtn.addEventListener('click', () => {
    const answer = getSelected();
    if (answer) {
        if (answer === quizData[currentQuiz].correct) {
            score++;
        }
        
        currentQuiz++;
        
        if (currentQuiz < quizData.length) {
            loadQuiz();
        } else {
            quiz.innerHTML = `<h2> tu as ${score}/${quizData.length} de réponse trouvé</h2>`;
            quiz.innerHTML += `<button onclick="location.reload()">Recommencer</button>`;
        }
    }
});


/*parti perso*/
$(document).ready(function(){
    $('.container .card-wrapper').each(function(){
               $(this).css({'transform' : 'rotate('+(Math.random()*10)+'15deg)'});
            });
  
   $('.card').on('click', function(){
       var rNum = (Math.random()*4)-2;

        if($(this).hasClass('click')){
            $(this).removeClass('click');
            $('.container .card-wrapper').each(function(){
               $(this).css({'z-index': parseInt(Math.random()*100) + 1,
                           });
            });
        }
       else{
           $(this).addClass('click'); 
       }
   });
});


/*lieux*/
var app = angular.module('main',[]); 

app.controller('mainCntr',function($scope){
  $scope.theme={name:'city'};
 $scope.themes = [
   {name:'abstract'},
{name:'animals'},
{name:'business'},
{name:'cats'},
{name:'city'},
{name:'food'},
{name:'nightlife'},
{name:'fashion'},
{name:'people'},
{name:'nature'},
{name:'sports'},
{name:'technics'}];
});

app.directive('card', function () {
    return {
        restrict: 'AC',
        link: function (scope, element, attrs) {
        scope.$watch(attrs.delay, function (value) {
          element.css('-webkit-animation-delay','-'+attrs.delay+'s'); 
              element.css('-moz-animation-delay','-'+attrs.delay+'s'); 
           });                      
        }
    }
});
