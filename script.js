document.addEventListener('DOMContentLoaded', () => {
    
    const form = document.getElementById('grade-form');
    const inputs = document.querySelectorAll('.mark-input');
    const resultsPanel = document.getElementById('results-panel');
    const displayTotal = document.getElementById('display-total');
    const displayAverage = document.getElementById('display-average');
    const displayGrade = document.getElementById('display-grade');
    const resetBtn = document.getElementById('reset-btn');

    
    const validateInput = (input) => {
        const value = input.value.trim();
        const errorMsg = input.nextElementSibling;
        
        if (value === '') {
            showError(input, errorMsg, 'Mark is required');
            return false;
        }

        const numValue = Number(value);
        
        if (isNaN(numValue) || numValue < 0 || numValue > 100) {
            showError(input, errorMsg, 'Must be between 0 and 100');
            return false;
        }

        clearError(input, errorMsg);
        return true;
    };

    const showError = (input, errorEl, message) => {
        input.classList.add('invalid');
        errorEl.textContent = message;
        errorEl.classList.add('show');
    };

   
    const clearError = (input, errorEl) => {
        input.classList.remove('invalid');
        errorEl.textContent = '';
        errorEl.classList.remove('show');
    };

    inputs.forEach(input => {
        input.addEventListener('input', () => {
             validateInput(input);
        });
        
        input.addEventListener('focus', () => clearError(input, input.nextElementSibling));
    });

    form.addEventListener('submit', (e) => {
        e.preventDefault(); 

        let isValid = true;
        let totalMarks = 0;
        let count = 0;

        inputs.forEach(input => {
            if (!validateInput(input)) {
                isValid = false;
            } else {
                totalMarks += Number(input.value);
                count++;
            }
        });

        if (!isValid) return;

        const average = totalMarks / count;
        
        let grade = '';
        let gradeClass = '';
        
        if (average >= 90) {
            grade = 'A';
            gradeClass = 'A';
        } else if (average >= 75) {
            grade = 'B';
            gradeClass = 'B';
        } else if (average >= 60) {
            grade = 'C';
            gradeClass = 'C';
        } else if (average >= 40) {
            grade = 'D';
            gradeClass = 'D';
        } else {
            grade = 'Fail';
            gradeClass = 'Fail';
        }

        displayTotal.textContent = totalMarks;
        displayAverage.textContent = average.toFixed(1) + '%';
        displayGrade.textContent = grade;
        
        displayGrade.className = 'value grade';
        displayGrade.classList.add(gradeClass);

        resultsPanel.classList.remove('hidden');
        
        resultsPanel.style.animation = 'none';
        void resultsPanel.offsetHeight;
    });

    resetBtn.addEventListener('click', () => {
        inputs.forEach(input => clearError(input, input.nextElementSibling));
        
        resultsPanel.classList.add('hidden');
    });
});
