let conversationHistory = [];
let tediousData = {};
let userTediumInput = [];
let clickCount = 0;
let currentFormStep = 1;
let totalFormSteps = 47;

// Load tedium dictionary
async function loadTediumDictionary() {
    try {
        const response = await fetch('tedium-dictionary.json');
        tediousData = await response.json();
    } catch (error) {
        console.error('Failed to load tedium dictionary:', error);
        // Fallback data
        tediousData = {
            adjectives: ['tedious', 'boring', 'monotonous', 'repetitive'],
            nouns: ['paperwork', 'forms', 'procedures', 'documentation'],
            activities: ['filling out forms', 'waiting in queues', 'reading fine print'],
            phrases: ['as previously mentioned', 'in accordance with', 'pursuant to'],
            bureaucratic_terms: ['administrative overhead', 'procedural compliance'],
            time_wasters: ['mandatory waiting periods', 'processing delays']
        };
    }
}

// Extremely slow loading simulation
async function initializeTediousWebsite() {
    const loadingScreen = document.getElementById('loading-screen');
    const progressFill = document.querySelector('.progress-fill');
    const percentage = document.querySelector('.loading-percentage');
    const details = document.querySelectorAll('.loading-details p');
    
    // Simulate extremely slow loading (45 seconds)
    for (let i = 0; i <= 100; i++) {
        await new Promise(resolve => setTimeout(resolve, 450)); // 450ms per percent
        progressFill.style.width = i + '%';
        percentage.textContent = i + '%';
        
        // Update loading details at specific intervals
        if (i === 25) {
            details[0].style.opacity = '1';
            details[0].textContent = 'Loading dictionary of tedium... Please wait...';
        }
        if (i === 50) {
            details[1].style.opacity = '1';
            details[1].textContent = 'Preparing repetitive content algorithms...';
        }
        if (i === 75) {
            details[2].style.opacity = '1';
            details[2].textContent = 'Calibrating boredom maximization protocols...';
        }
        if (i === 90) {
            details[3].style.opacity = '1';
            details[3].textContent = 'Finalizing tedious user experience...';
        }
    }
    
    await new Promise(resolve => setTimeout(resolve, 2000));
    loadingScreen.style.display = 'none';
    
    // Start background music
    const music = document.getElementById('background-music');
    music.volume = 0.3;
    music.play().catch(e => console.log('Music autoplay blocked'));
}

// Navigation confirmation popup
function confirmNavigation(section) {
    const overlay = document.getElementById('popup-overlay');
    const popupText = document.getElementById('popup-text');
    
    popupText.textContent = `Are you absolutely, completely, and utterly certain that you want to navigate to ${section}? This action will require additional confirmation steps.`;
    overlay.classList.remove('hidden');
    
    // Remove any existing event listeners to prevent duplicates
    const yesBtn = document.getElementById('popup-yes');
    const noBtn = document.getElementById('popup-no');
    
    yesBtn.onclick = null;
    noBtn.onclick = null;
    
    yesBtn.addEventListener('click', () => {
        overlay.classList.add('hidden');
        setTimeout(() => {
            alert('Navigation request has been submitted for processing. Please allow 3-5 business days for approval.');
        }, 1000);
    });
    
    noBtn.addEventListener('click', () => {
        overlay.classList.add('hidden');
    });
}

// Form validation with excessive requirements
function setupFormValidation() {
    const form = document.getElementById('tedious-form');
    const continueButton = document.getElementById('form-continue');
    const inputs = form.querySelectorAll('input');
    
    inputs.forEach(input => {
        // Character counters
        const counter = input.nextElementSibling;
        if (counter && counter.classList.contains('char-counter')) {
            input.addEventListener('input', () => {
                const minLength = input.getAttribute('minlength') || 0;
                counter.textContent = `${input.value.length}/${minLength}`;
                checkFormValidity();
            });
        }
        
        input.addEventListener('input', checkFormValidity);
        input.addEventListener('blur', validateIndividualField);
    });
    
    function validateIndividualField(e) {
        const field = e.target;
        const value = field.value;
        
        // Extremely picky validation
        if (field.id === 'birth-date') {
            const dateRegex = /^(0[1-9]|1[0-2])\/(0[1-9]|[12][0-9]|3[01])\/\d{4}$/;
            if (!dateRegex.test(value)) {
                alert('Date format is incorrect. Please use exactly MM/DD/YYYY format with leading zeros.');
                field.focus();
                return false;
            }
        }
        
        if (field.id === 'birth-time') {
            const timeRegex = /^(0?[1-9]|1[0-2]):[0-5][0-9]:[0-5][0-9] (AM|PM)$/;
            if (!timeRegex.test(value)) {
                alert('Time format is incorrect. Please use HH:MM:SS AM/PM format exactly.');
                field.focus();
                return false;
            }
        }
        
        return true;
    }
    
    function checkFormValidity() {
        let allValid = true;
        inputs.forEach(input => {
            if (!input.checkValidity() || input.value.length < (input.getAttribute('minlength') || 0)) {
                allValid = false;
            }
        });
        
        continueButton.disabled = !allValid;
        
        if (allValid) {
            continueButton.textContent = 'Continue to Step 2 (Processing...)';
            setTimeout(() => {
                continueButton.textContent = 'Continue to Step 2';
            }, 3000);
        }
    }
    
    continueButton.addEventListener('click', () => {
        if (checkFormValidity()) {
            proceedToNextFormStep();
        }
    });
}

function proceedToNextFormStep() {
    currentFormStep++;
    
    if (currentFormStep <= totalFormSteps) {
        alert(`Congratulations! You have completed step ${currentFormStep - 1} of ${totalFormSteps}. Please wait while we prepare step ${currentFormStep}...`);
        
        setTimeout(() => {
            alert(`Step ${currentFormStep} is now ready. This step requires you to verify your previous entries by re-entering them exactly.`);
            // In a real tedious website, this would show another form
            if (currentFormStep === 5) {
                document.getElementById('registration-form').classList.add('hidden');
                document.getElementById('content-area').classList.remove('hidden');
                generateTediousContent();
            }
        }, 3000);
    }
}

// Generate AI-powered tedious content
async function generateTediousContent() {
    const contentArea = document.getElementById('tedium-content');
    contentArea.innerHTML = '<p>Generating supremely tedious content using advanced AI algorithms...</p>';
    
    try {
        // Prepare conversation context with tedium dictionary and user input
        const systemMessage = {
            role: "system",
            content: `You are an expert generator of the most tedious, boring, repetitive, and mind-numbingly dull content possible. Your goal is to create content that is maximally tedious while still being coherent.

Use this dictionary of tedious terms: ${JSON.stringify(tediousData)}

User's previous tedious interactions: ${JSON.stringify(userTediumInput)}

Create content that is:
1. Extremely repetitive and circular
2. Overly bureaucratic and formal
3. Filled with unnecessary details
4. Mind-numbingly boring
5. Contains multiple redundant statements
6. Uses the most tedious words and phrases possible
7. Includes pointless lists and enumerations
8. References non-existent forms and procedures

Generate a paragraph of supremely tedious content about mundane office procedures.`
        };
        
        conversationHistory.push({
            role: "user",
            content: "Generate the most tedious content possible about filling out forms and bureaucratic procedures"
        });
        
        const completion = await websim.chat.completions.create({
            messages: [systemMessage, ...conversationHistory.slice(-5)],
        });
        
        const tediousContent = completion.content;
        conversationHistory.push(completion);
        userTediumInput.push('Generated tedious content request');
        
        // Display content with tedious typing effect
        displayTediousContent(tediousContent);
        
    } catch (error) {
        console.error('Error generating tedious content:', error);
        displayTediousContent(generateFallbackTediousContent());
    }
}

function displayTediousContent(content) {
    const contentArea = document.getElementById('tedium-content');
    contentArea.innerHTML = '';
    
    let index = 0;
    const typeChar = () => {
        if (index < content.length) {
            contentArea.innerHTML += content[index];
            index++;
            // Extremely slow typing effect
            setTimeout(typeChar, 100 + Math.random() * 200);
        } else {
            // Add more tedious elements after typing
            setTimeout(() => {
                contentArea.innerHTML += `
                    <br><br>
                    <div style="border: 2px solid #ccc; padding: 20px; margin: 20px 0; background: #f9f9f9;">
                        <h4>Additional Required Reading:</h4>
                        <p>The above content must be read in its entirety before proceeding. Failure to thoroughly comprehend each and every word may result in the necessity to restart the entire process from the beginning, including but not limited to the re-completion of all previously submitted forms and documentation.</p>
                    </div>
                    <div style="font-size: 0.8em; color: #666; margin: 20px 0;">
                        <p><strong>Legal Notice:</strong> By reading this content, you acknowledge that you have voluntarily subjected yourself to an experience of unparalleled tedium and agree to hold harmless the creators of this website from any mental anguish, boredom-related injuries, or loss of will to live that may result from prolonged exposure to this supremely tedious material.</p>
                    </div>
                `;
                
                document.getElementById('interactive-tedium').classList.remove('hidden');
            }, 2000);
        }
    };
    
    typeChar();
}

function generateFallbackTediousContent() {
    const randomAdjective = () => tediousData.adjectives[Math.floor(Math.random() * tediousData.adjectives.length)];
    const randomNoun = () => tediousData.nouns[Math.floor(Math.random() * tediousData.nouns.length)];
    const randomActivity = () => tediousData.activities[Math.floor(Math.random() * tediousData.activities.length)];
    const randomPhrase = () => tediousData.phrases[Math.floor(Math.random() * tediousData.phrases.length)];
    
    return `In accordance with the ${randomAdjective()} ${randomNoun()} outlined in subsection 47.3.2.1 of the ${randomAdjective()} administrative guidelines, all users must complete the ${randomAdjective()} process of ${randomActivity()} before proceeding to the next ${randomAdjective()} phase of ${randomActivity()}. ${randomPhrase()}, it is necessary to thoroughly review each ${randomAdjective()} item in the ${randomAdjective()} ${randomNoun()} to ensure complete compliance with the ${randomAdjective()} regulatory framework. This ${randomAdjective()} procedure, while admittedly ${randomAdjective()}, serves the important purpose of maintaining the ${randomAdjective()} standards required by the ${randomAdjective()} oversight committee for the ${randomAdjective()} management of ${randomAdjective()} ${randomNoun()}.`;
}

// Tedious clicking game
function setupClickGame() {
    const clickButton = document.getElementById('click-counter-btn');
    const clickCountDisplay = document.getElementById('click-count');
    const progressBar = document.getElementById('click-progress');
    
    clickButton.addEventListener('click', () => {
        clickCount++;
        clickCountDisplay.textContent = `Clicks: ${clickCount} / 1000`;
        progressBar.style.width = (clickCount / 1000) * 100 + '%';
        
        userTediumInput.push(`User clicked button (click ${clickCount})`);
        
        // Extremely tedious confirmations at intervals
        if (clickCount % 100 === 0 && clickCount < 1000) {
            setTimeout(() => {
                alert(`Congratulations! You have clicked ${clickCount} times. Only ${1000 - clickCount} more clicks to go! Your dedication to tedium is commendable.`);
            }, 500);
        }
        
        if (clickCount === 500) {
            setTimeout(() => {
                alert('Halfway there! Your persistence in this mind-numbingly repetitive task is truly remarkable. Please continue clicking to demonstrate your commitment to tedium.');
            }, 500);
        }
        
        if (clickCount === 999) {
            setTimeout(() => {
                alert('One more click! You are so close to completing this monumentally tedious task. Prepare yourself for the final click.');
            }, 500);
        }
        
        if (clickCount >= 1000) {
            clickButton.disabled = true;
            clickButton.textContent = 'Mission Accomplished!';
            setTimeout(() => {
                alert('Congratulations! You have successfully completed the most tedious clicking exercise in the history of the internet. Your reward is... the satisfaction of knowing you have achieved peak tedium.');
                generateMoreTediousContent();
            }, 1000);
        }
    });
}

async function generateMoreTediousContent() {
    try {
        const completion = await websim.chat.completions.create({
            messages: [
                {
                    role: "system",
                    content: `Generate an extremely tedious and bureaucratic "completion certificate" text for someone who just clicked a button 1000 times. Make it as formal, repetitive, and mind-numbingly official as possible. Include lots of unnecessary legal language and bureaucratic jargon.`
                },
                {
                    role: "user",
                    content: "Create a tedious completion certificate"
                }
            ],
        });
        
        const certificateText = completion.content;
        
        const certificateDiv = document.createElement('div');
        certificateDiv.style.cssText = `
            background: #f0f0f0;
            border: 5px solid #999;
            padding: 30px;
            margin: 30px 0;
            text-align: center;
            font-size: 0.9em;
            line-height: 1.8;
        `;
        certificateDiv.innerHTML = `
            <h3>OFFICIAL CERTIFICATE OF TEDIOUS COMPLETION</h3>
            <hr style="margin: 20px 0;">
            ${certificateText}
            <hr style="margin: 20px 0;">
            <p style="font-size: 0.8em; color: #666;">This certificate is not valid for any purpose whatsoever and has no legal standing in any jurisdiction.</p>
        `;
        
        document.getElementById('interactive-tedium').appendChild(certificateDiv);
        
    } catch (error) {
        console.error('Error generating certificate:', error);
    }
}

// Initialize everything when the page loads
document.addEventListener('DOMContentLoaded', async () => {
    await loadTediumDictionary();
    await initializeTediousWebsite();
    
    // Setup all the tedious interactions
    setupFormValidation();
    setupClickGame();
    
    // Setup navigation links with proper event listeners
    const navLinks = document.querySelectorAll('.tedious-nav a');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const section = link.textContent;
            confirmNavigation(section);
        });
    });
    
    // Start registration button
    document.getElementById('start-registration').addEventListener('click', () => {
        document.getElementById('welcome-section').classList.add('hidden');
        document.getElementById('registration-form').classList.remove('hidden');
        userTediumInput.push('Started registration process');
    });
    
    // Generate more content button
    document.getElementById('generate-more').addEventListener('click', () => {
        userTediumInput.push('Requested more tedious content');
        generateTediousContent();
    });
    
    // Add random tedious popups
    setInterval(() => {
        if (Math.random() < 0.1) { // 10% chance every 30 seconds
            setTimeout(() => {
                alert('Reminder: You are currently experiencing peak tedium. Please continue to browse this website for maximum boredom efficiency.');
            }, Math.random() * 5000);
        }
    }, 30000);
});

// Track user's tedious journey
function trackTediumMetrics() {
    const metrics = {
        timeOnSite: Date.now(),
        clicksPerformed: clickCount,
        formsStarted: currentFormStep > 1 ? 1 : 0,
        tediousActionsCompleted: userTediumInput.length,
        boredomLevel: 'MAXIMUM'
    };
    
    console.log('Current Tedium Metrics:', metrics);
    return metrics;
}

// Export for potential future tedium analysis
window.tediousWebsite = {
    generateContent: generateTediousContent,
    trackMetrics: trackTediumMetrics,
    userInput: userTediumInput,
    tediousData: tediousData
};