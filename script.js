document.addEventListener('DOMContentLoaded', () => {
    const generateBtn = document.getElementById('generateBtn');

    generateBtn.addEventListener('click', () => {
        // 1. Pehle check karein ki screen par active cards hain ya nahi
        const activeCards = document.querySelectorAll('.cloth-card.center-active');
        
        if (activeCards.length === 0) {
            alert("Pehle koi card select karein!");
            return;
        }

        // Button ko disable karein animation ke dauran
        generateBtn.disabled = true;
        generateBtn.innerText = "Shuffling... 🔄";

        // 2. Sirf jo highlighted cards hain unpar spinning class lagayein
        activeCards.forEach(card => {
            card.classList.add('card-spinning');
        });

        // 3. 2 seconds ke baad spin rokein aur naya kapda dikhayein
        setTimeout(() => {
            activeCards.forEach(card => {
                // Spinning band karein
                card.classList.remove('card-spinning');
                
                // Kapda badalne ke liye hum abhi text change kar rahe hain
                // Real project me aap yahan image ka src change kar sakte hain
                changeCardContent(card);
            });

            // Button normal karein
            generateBtn.disabled = false;
            generateBtn.innerText = "Generate Outfit Combo";

        }, 2000); // 2 seconds spin time
    });

    // Dummy logic kapda change karne ke liye (Aap isse apne data se replace kar sakte ho)
    function changeCardContent(card) {
        const topsPool = ['👕 Luxury Tee', '👔 Formal Shirt', '🧥 Winter Jacket', '👚 Casual Top', '🎽 Gym Vest'];
        const bottomsPool = ['👖 Blue Jeans', '🩳 Cargo Shorts', '👟 Sneakers Pro', '👞 Leather Shoes', '汇 Chinos'];
        
        // Agar card row1 (Tops) ka hai
        if (card.parentElement.id === 'row1') {
            const randomTop = topsPool[Math.floor(Math.random() * topsPool.length)];
            card.innerText = randomTop;
        } 
        // Agar card row2 (Bottoms) ka hai
        else if (card.parentElement.id === 'row2') {
            const randomBottom = bottomsPool[Math.floor(Math.random() * bottomsPool.length)];
            card.innerText = randomBottom;
        }
    }

    // Manual click selection
    const cards = document.querySelectorAll('.cloth-card');
    cards.forEach(card => {
        card.addEventListener('click', function() {
            // Agar card ghoom raha hai toh click na ho
            if (this.classList.contains('card-spinning')) return;

            const siblings = this.parentElement.querySelectorAll('.cloth-card');
            siblings.forEach(sib => sib.classList.remove('center-active'));
            this.classList.add('center-active');
        });
    });
});