
    function submitResult(){

       
        let score=0;
        let totalQuestions = 3
      const answers = {
        second: 'Hyper Text Markup Language',
        fourth :'Style',
        third:'font-size',
     
      }
       console.log(document.getElementById('q4').checked)
        if (document.getElementById('q4').checked) {
            score++
            document.getElementById('q1-result'). innerText = 'Correct!';
    }
    else{
        document.getElementById('q1-result'). innerText = 'Incorrect!'; 
    }
    if (document.getElementById('q5').checked) {
            score++
            document.getElementById('q2-result'). innerText = 'Correct!';}
          else{ 
        document.getElementById('q2-result'). innerText = 'Incorrect!'; 
    }
 if (document.getElementById('q6').checked) {
            score++
            document.getElementById('q3-result'). innerText = 'Correct!';}
          else{ 
        document.getElementById('q3-result'). innerText = 'Incorrect!';

}

parseInt(document.getElementById('Final-results').innerText=value = score/(0.03) + '%')

if (document.getElementById('Final-results').value >= 60 + '%')
  {
document.getElementById('pass').innerText='You passed the Quiz';
}
else{
  document.getElementById('pass').innerText='You failed the Quiz';
}}
    
   