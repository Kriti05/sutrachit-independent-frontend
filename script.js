document.addEventListener('DOMContentLoaded', () => {
    const generateBtn = document.getElementById('generateBtn');

    generateBtn.addEventListener('click', () => {
        
        const activeCards = document.querySelectorAll('.cloth-card.center-active');
        
        if (activeCards.length === 0) {
            alert("Pehle koi card select karein!");
            return;
        }

        
        generateBtn.disabled = true;
        generateBtn.innerText = "Shuffling... 🔄";

        
        activeCards.forEach(card => {
            card.classList.add('card-spinning');
        });

        
        setTimeout(() => {
            activeCards.forEach(card => {
                
                card.classList.remove('card-spinning');
                
                
                changeCardContent(card);
            });

            
            generateBtn.disabled = false;
            generateBtn.innerText = "Generate Outfit Combo";

        }, 2000); 
    });


    function changeCardContent(card) {
        const topsPool = ['👕 Luxury Tee', '👔 Formal Shirt', '🧥 Winter Jacket', '👚 Casual Top', '🎽 Gym Vest'];
        const bottomsPool = ['👖 Blue Jeans', '🩳 Cargo Shorts', '👟 Sneakers Pro', '👞 Leather Shoes', '汇 Chinos'];
        
        
        if (card.parentElement.id === 'row1') {
            const randomTop = topsPool[Math.floor(Math.random() * topsPool.length)];
            card.innerText = randomTop;
        } 
        
        else if (card.parentElement.id === 'row2') {
            const randomBottom = bottomsPool[Math.floor(Math.random() * bottomsPool.length)];
            card.innerText = randomBottom;
        }
    }

    
    const cards = document.querySelectorAll('.cloth-card');
    cards.forEach(card => {
        card.addEventListener('click', function() {
            
            if (this.classList.contains('card-spinning')) return;

            const siblings = this.parentElement.querySelectorAll('.cloth-card');
            siblings.forEach(sib => sib.classList.remove('center-active'));
            this.classList.add('center-active');
        });
    });
});