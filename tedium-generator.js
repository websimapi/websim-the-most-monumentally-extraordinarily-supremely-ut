    // Setup popup button event listeners
    document.getElementById('popup-yes').addEventListener('click', () => {
        const overlay = document.getElementById('popup-overlay');
        overlay.classList.add('hidden');
        userTediumInput.push('Confirmed navigation request');
        setTimeout(() => {
            alert('Navigation request has been submitted for processing. Please allow 3-5 business days for approval.');
        }, 500);
    });

