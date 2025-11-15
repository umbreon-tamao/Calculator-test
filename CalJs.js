const display = document.getElementById('display');

function appendToDisplay(value) {
    display.value += value;

}

function clearDisplay() {
    display.value = '';
}               

function calculateResult() {
    try {
        display.value = eval(display.value);
    } catch (error) {
        display.value = 'Error';
        display.style.color = 'red';
    }                               
} 

function burstScreen() {
    confetti({
        particleCount: 200, 
        spread: 180,        
        origin: { y: 0.6 }  
    });

    setTimeout(() => {
        confetti({
            particleCount: 100,
            spread: 100,
            origin: { y: 0.6, x: 0.2 }
        });
    }, 100); 
}