let overlay = null;

export function openErrorPopup(errMsg, reload = false) {
    overlay = document.createElement('div');
    overlay.classList = 'errorOverlay active';
    overlay.innerHTML = `
        <div class="error-popup">
            <h2>Fehler</h2>

            <p id="errorMessage">${errMsg}</p>

            <div class="error-popup-footer">
                <button class="btn-secondary" id="Okay">Okay</button>
            </div>
        </div>
    `;

    document.body.appendChild(overlay);

    const okayBtn = document.getElementById("Okay");

    const closePopup = () => {
        overlay.remove();
    };

    overlay.querySelector('#Okay').addEventListener('click', closePopup);

    overlay.addEventListener('click', (event) => {
        if (event.target === overlay) {
            closePopup();
        }
    });

    okayBtn.addEventListener('click', () => {
        closePopup();
        if (reload){
            locations.reload();
        }
    })

}
