// Navigation confirmation popup
function confirmNavigation(section) {
    const overlay = document.getElementById('popup-overlay');
    const popupText = document.getElementById('popup-text');
    
    popupText.textContent = `Are you absolutely, completely, and utterly certain that you want to navigate to ${section}? This action will require additional confirmation steps.`;
    overlay.classList.remove('hidden');
    
    // Use direct onclick assignments for better reliability
    const yesBtn = document.getElementById('popup-yes');
    const noBtn = document.getElementById('popup-no');
    
    yesBtn.onclick = () => {
        overlay.classList.add('hidden');
        setTimeout(() => {
            alert('Navigation request has been submitted for processing. Please allow 3-5 business days for approval.');
        }, 1000);
    };
    
    noBtn.onclick = () => {
        overlay.classList.add('hidden');
    };
}

