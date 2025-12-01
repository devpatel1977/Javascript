const quotes = [
    "In the middle of difficulty lies opportunity. – Albert Einstein",
    "The only way to do great work is to love what you do. – Steve Jobs",
    "Life is what happens when you’re busy making other plans. – John Lennon",
    "It always seems impossible until it’s done. – Nelson Mandela",
    "Be yourself; everyone else is already taken. – Oscar Wilde",
    "The future belongs to those who believe in the beauty of their dreams. – Eleanor Roosevelt",
    "To be yourself in a world that is constantly trying to make you something else is the greatest accomplishment. – Ralph Waldo Emerson",
    "Happiness is not something ready-made. It comes from your own actions. – Dalai Lama",
    "Do what you can, with what you have, where you are. – Theodore Roosevelt",
    "Success is not final, failure is not fatal: It is the courage to continue that counts. – Winston Churchill",
    "You miss 100% of the shots you don’t take. – Wayne Gretzky",
    "The only limit to our realization of tomorrow is our doubts of today. – Franklin D. Roosevelt",
    "The best way to predict the future is to create it. – Peter Drucker",
    "A journey of a thousand miles begins with a single step. – Lao Tzu",
    "The purpose of life is not to be happy. It is to be useful, to be honorable, to be compassionate, to have it make some difference that you have lived and lived well. – Ralph Waldo Emerson",
    "The only thing we have to fear is fear itself. – Franklin D. Roosevelt",
    "Do not go where the path may lead, go instead where there is no path and leave a trail. – Ralph Waldo Emerson",
    "The mind is everything. What you think you become. – Buddha",
    "To live is the rarest thing in the world. Most people exist, that is all. – Oscar Wilde",
    "It’s never too late to be what you might have been. – George Eliot"
  ];
    
  const colors = ["lightblue", "lightgreen", "lightcoral", "lightskyblue", "lightyellow", "lightpink"];

    let currentIndex = 0;

    // Function to change background color
    function changeBackgroundColor() {
      document.body.style.backgroundColor = colors[currentIndex];

      // Move to the next color in the array
      currentIndex = (currentIndex + 1) % colors.length;
    }

    setInterval(changeBackgroundColor, 2000);
function dev(){

const n1=document.getElementById('quote');
const index=Math.floor(Math.random()*quotes.length);
n1.textContent=quotes[index];
}
setInterval(dev,1000)