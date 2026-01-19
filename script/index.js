const $lenguajes_Used_Container_Button = document.querySelectorAll('.lenguajes_Used_Container button');
const $board_Background = document.querySelectorAll('.board_Background');
const $title_Tecno_Header = document.querySelectorAll('.title_Tecno_Header');
const $item_Logo_Lenguaje = document.querySelectorAll('.item_Logo_Lenguaje')

$lenguajes_Used_Container_Button.forEach((button) => {
 $board_Background.forEach((board) => {
    if(button.textContent === 'Html'){
        button.style.backgroundColor = 'rgb(255, 116, 2)'
        board.style.width = '90%'
    }
    
    if(button.textContent === 'Css'){
        button.style.backgroundColor = 'rgb(33, 82, 247)'
        board.style.width = '80%'
    }

    if(button.textContent === 'JavaScript'){
        button.style.backgroundColor = 'rgba(248, 244, 17, 0.507)'
        board.style.width = '85%'
    }
 })   
})