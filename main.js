/* Complète le code ci-dessous */

    // Récupérer les div qui contiennent les boutons du drumpad
const keys = document.querySelectorAll('.key');

    // Récupérer les balises audio qui contiennent les sons
const audios = document.querySelectorAll('audio');


    // Récupère l'évènement quand une touche est cliquée 
window.addEventListener('keydown', function(e) {

    // if (e.repeat) return;

    audios.forEach(audio => {
        if (e.keyCode == audio.getAttribute('data-key')) { 
            
            // audio.currentTime = 0;
            audio.play();   // joue le son
        }
    })
    
    keys.forEach(key => {
        if (e.keyCode == key.getAttribute('data-key')) {

            key.classList.add('playing');

            key.addEventListener('transitionend', function() {
                key.classList.remove('playing');
            })
        }
    })

})


// Ici on déclare une fonction asynchrone pour lancer un beat
async function beatBox() {
    function simulateKey(key) {
        var boxkey = new Event('keydown', {
            bubbles : true
        });
        boxkey.keyCode = key
        window.dispatchEvent(boxkey)
    }

    function playBeat(time, key) {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                resolve(simulateKey(key));
            }, time)
        })
    }

    // À répéter 5 ou 6 fois
    await playBeat(50, 90)
    await playBeat(400, 83)
    await playBeat(50, 67)
    await playBeat(420, 83)
    await playBeat(420, 83)
    await playBeat(420, 83)
}
