document.addEventListener('DOMContentLoaded', () => {
    const modeRadios = document.querySelectorAll('input[name="mode"]');
    const proportionInputsDiv = document.getElementById('proportion-inputs');
    const simplifyInputsDiv = document.getElementById('simplify-inputs');
    const solveBtn = document.getElementById('solveBtn');
    const outputBox = document.getElementById('outputBox');
    const outputHeading = document.getElementById('outputHeading');

    function handleModeChange() {
        if (document.getElementById('modeProportion').checked) {
            proportionInputsDiv.classList.remove('d-none');
            simplifyInputsDiv.classList.add('d-none');
            solveBtn.textContent = 'Solve Proportion';
        } else {
            proportionInputsDiv.classList.add('d-none');
            simplifyInputsDiv.classList.remove('d-none');
            solveBtn.textContent = 'Simplify Ratio';
        }
      
        outputHeading.textContent = '';
        outputHeading.classList.remove('text-primary', 'text-danger');
    }

    modeRadios.forEach(radio => radio.addEventListener('change', handleModeChange));
    solveBtn.addEventListener('click', handleSolve);

    function handleSolve() {
        if (document.getElementById('modeProportion').checked) {
            solveProportion();
        } else {
            simplifyRatio();
        }
    }

    function solveProportion() {
        const inputs = {
            a: document.getElementById('a').value.trim(),
            b: document.getElementById('b').value.trim(),
            c: document.getElementById('c').value.trim(),
            d: document.getElementById('d').value.trim()
        };

        outputHeading.textContent = '';
        outputHeading.classList.remove('text-primary', 'text-danger');

        const values = Object.values(inputs);
        const questionMarkCount = values.filter(val => val === '?').length;

        if (questionMarkCount !== 1) {
            outputHeading.textContent = "Please enter exactly three values and one question mark (?).";
            outputHeading.classList.add('text-danger');
            return;
        }

        const cleanInputs = {};
        let unknownVariable = '';

        for (const key in inputs) {
            if (inputs[key] === '?') {
                unknownVariable = key;
            } else {
                const parsedValue = parseFloat(inputs[key]);
                if (isNaN(parsedValue)) {
                    outputHeading.textContent = `Invalid input for value "${key}". Please enter a number.`;
                    outputHeading.classList.add('text-danger');
                    return;
                }
                cleanInputs[key] = parsedValue;
            }
        }
        
        let result;

        switch (unknownVariable) {
            case 'a':
                // a/b = c/d  => a = (b * c) / d
                if (cleanInputs.d === 0) {
                    outputHeading.textContent = "Cannot divide by zero. Please check your inputs.";
                    outputHeading.classList.add('text-danger');
                    return;
                }
                result = (cleanInputs.b * cleanInputs.c) / cleanInputs.d;
                break;
            case 'b':
                // a/b = c/d  => b = (a * d) / c
                if (cleanInputs.c === 0) {
                    outputHeading.textContent = "Cannot divide by zero. Please check your inputs.";
                    outputHeading.classList.add('text-danger');
                    return;
                }
                result = (cleanInputs.a * cleanInputs.d) / cleanInputs.c;
                break;
            case 'c':
                // a/b = c/d  => c = (a * d) / b
                if (cleanInputs.b === 0) {
                    outputHeading.textContent = "Cannot divide by zero. Please check your inputs.";
                    outputHeading.classList.add('text-danger');
                    return;
                }
                result = (cleanInputs.a * cleanInputs.d) / cleanInputs.b;
                break;
            case 'd':
               
                if (cleanInputs.a === 0) {
                    outputHeading.textContent = "Cannot divide by zero. Please check your inputs.";
                    outputHeading.classList.add('text-danger');
                    return;
                }
                result = (cleanInputs.b * cleanInputs.c) / cleanInputs.a;
                break;
            default:
                outputHeading.textContent = "An unexpected error occurred.";
                outputHeading.classList.add('text-danger');
                return;
        }

        outputHeading.textContent = `Result: ${unknownVariable} = ${result}`;
        outputHeading.classList.add('text-primary');
    }

    function simplifyRatio() {
        const ratioInput = document.getElementById('ratioInput').value.trim();
        outputHeading.textContent = '';
        outputHeading.classList.remove('text-primary', 'text-danger');

        const numbers = ratioInput.split(',').map(s => parseFloat(s.trim()));

        if (numbers.length < 2) {
            outputHeading.textContent = "Please enter at least two numbers separated by commas.";
            outputHeading.classList.add('text-danger');
            return;
        }

        if (numbers.some(isNaN)) {
            outputHeading.textContent = "Invalid input. Please enter only numbers.";
            outputHeading.classList.add('text-danger');
            return;
        }

        
        function gcd(a, b) {
            a = Math.abs(a);
            b = Math.abs(b);
            while (b) {
                [a, b] = [b, a % b];
            }
            return a;
        }

        let commonDivisor = numbers[0];
        for (let i = 1; i < numbers.length; i++) {
            commonDivisor = gcd(commonDivisor, numbers[i]);
        }

        if (commonDivisor === 0) {
            outputHeading.textContent = "Cannot simplify a ratio containing zero.";
            outputHeading.classList.add('text-danger');
            return;
        }

        const simplifiedNumbers = numbers.map(num => num / commonDivisor);
        outputHeading.textContent = `Result: ${simplifiedNumbers.join(' : ')}`;
        outputHeading.classList.add('text-primary');
    }

   
    handleModeChange();
});