
const surpriseButton = document.getElementById('surpriseButton');
const surprisePopup = document.getElementById('surprisePopup');
const closeSurprise = document.getElementById('closeSurprise');
const jumpscareSound = document.getElementById('jumpscareSound');


// Tombol Let's Start
const startButton = document.getElementById('startButton');

startButton.addEventListener('click', () => {
    document.getElementById('jumpscare').scrollIntoView({
        behavior: 'smooth'
    });
});


surpriseButton.addEventListener('click', () => {
    // Tampilkan popup
    surprisePopup.classList.add('show');

    // Putar suara jumpscare
    jumpscareSound.currentTime = 0;
    jumpscareSound.play().catch(error => {
        console.log('Audio tidak dapat diputar:', error);
    });
});

closeSurprise.addEventListener('click', () => {
    // Tutup popup
    surprisePopup.classList.remove('show');

    // Hentikan suara
    jumpscareSound.pause();
    jumpscareSound.currentTime = 0;

    // Scroll ke bagian surat
    document.getElementById('letter').scrollIntoView({
        behavior: 'smooth'
    });
});


// LETTER POPUP

const openLetterButton = document.getElementById('openLetterButton');
const letterPopup = document.getElementById('letterPopup');
const closeLetter = document.getElementById('closeLetter');

openLetterButton.addEventListener('click', () => {
    letterPopup.classList.add('show');
});

// Fungsi menutup surat dan lanjut ke halaman berikutnya
function closeAndContinue() {
    letterPopup.classList.remove('show');

    setTimeout(() => {
        document.getElementById('memories').scrollIntoView({
            behavior: 'smooth'
        });
    }, 300);
}

closeLetter.addEventListener('click', closeAndContinue);

// Klik area gelap juga menutup surat
letterPopup.addEventListener('click', (event) => {
    if (event.target === letterPopup) {
        closeAndContinue();
    }
});

