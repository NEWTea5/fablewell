const textInput = document.getElementById('textInput');
const statsWindow = document.getElementById('statsWindow');

if(textInput) {
    textInput.addEventListener('input', () => {
        const text = textInput.value.trim();
        const words = text === '' ? 0 : text.split(/\s+/).length;
        const minutes = Math.ceil(words / 200);
        statsWindow.textContent = `Words: ${words} | Estimated Reading Time: ${minutes} min`;
    });
}

const filterButtons = document.querySelectorAll('.filter-btn');
const storycontainer = document.querySelectorAll('article');

filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
        const selectedGenre = button.dataset.genre;

        storycontainer.forEach((story)  => {
            if (selectedGenre === 'all' || story.dataset.genre === selectedGenre) {
                story.style.display = 'block';
            } else {
                story.style.display = 'none';
            }
        });
    });
});

const loginForm = document.getElementById('loginForm');
const loginPassword = document.getElementById('loginPassword');
const loginMessage = document.getElementById('loginMessage');

if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();

        if (loginPassword.value.length < 6) {
            loginMessage.textContent = 'Password must be at least 6 characters long.';
            loginMessage.style.color = '#ff8c73';
        } else {
            loginMessage.textContent = 'Login successful!';
            loginMessage.style.color= '#e4e4a9';
        }
    });
}

const signupForm = document.getElementById('signupForm');
const signupPassword = document.getElementById('signupPassword');
const signupMessage = document.getElementById('signupMessage');

if (signupForm) {
    signupForm.addEventListener('submit', (e) => {
        e.preventDefault();

        if (signupPassword.value.length < 6) {
            signupMessage.textContent = 'Password must be at least 6 characters long.';
            signupMessage.style.color = '#ff8c73';
        } else {
            signupMessage.textContent = 'Sign up successful!';
            signupMessage.style.color= '#e4e4a9';
        }
    });
}


















