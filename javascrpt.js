// Part 2: JavaScript Functions - Scope, Parameters & Return Values

// Global variables
const globalMessage = "This is a global variable";

// Function to calculate area with parameters and return value
function calculateArea(length, width) {
    // Input validation
    if (isNaN(length) || isNaN(width) || length <= 0 || width <= 0) {
        return {
            value: 0,
            unit: "sq units",
            error: "Please enter valid positive numbers",
            toString: function() {
                return this.error;
            }
        };
    }
    
    // Local variables - these are only accessible within this function
    const unit = "sq units";
    
    // Calculate area
    const area = length * width;
    
    // Return an object with the result and unit
    return {
        value: area,
        unit: unit,
        toString: function() {
            return `${this.value} ${this.unit}`;
        }
    };
}

// Function to reverse a string
function reverseString(text) {
    // Input validation
    if (typeof text !== 'string' || text.trim() === '') {
        return "Please enter some text";
    }
    
    // Using local scope variable
    let reversed = '';
    
    // Reverse the string using a loop
    for (let i = text.length - 1; i >= 0; i--) {
        reversed += text[i];
    }
    
    return reversed;
}

// Function demonstrating closure
function createCounter() {
    // This variable is private to the createCounter function
    let count = 0;
    
    // Return an object with methods that have access to count
    return {
        increment: function() {
            count++;
            return count;
        },
        decrement: function() {
            count--;
            return count;
        },
        getValue: function() {
            return count;
        },
        reset: function() {
            count = 0;
            return count;
        }
    };
}

// Part 3: Combining CSS Animations with JavaScript

// Function to toggle animation class
function toggleAnimation(elementId, className) {
    const element = document.getElementById(elementId);
    if (element) {
        element.classList.toggle(className);
    }
}

// Function to flip card
function flipCard(cardId) {
    const card = document.getElementById(cardId);
    if (card) {
        card.classList.toggle('flipped');
    }
}

// Function to show modal with animation
function showModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('active');
    }
}

// Function to hide modal with animation
function hideModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('active');
    }
}

// DOM Content Loaded event
document.addEventListener('DOMContentLoaded', function() {
    // Part 2: JavaScript Function Demonstrations
    
    // Calculate area button event
    const calculateBtn = document.getElementById('calculate-btn');
    if (calculateBtn) {
        calculateBtn.addEventListener('click', function() {
            // Get input values
            const lengthInput = document.getElementById('length-input');
            const widthInput = document.getElementById('width-input');
            
            const length = parseFloat(lengthInput.value) || 0;
            const width = parseFloat(widthInput.value) || 0;
            
            // Call function with parameters and get return value
            const area = calculateArea(length, width);
            
            // Display result
            const areaResult = document.getElementById('area-result');
            if (areaResult) {
                areaResult.textContent = area.toString();
                areaResult.style.color = area.error ? 'red' : 'green';
            }
        });
    }
    
    // Reverse text button event
    const reverseBtn = document.getElementById('reverse-btn');
    if (reverseBtn) {
        reverseBtn.addEventListener('click', function() {
            const textInput = document.getElementById('text-input');
            const text = textInput.value;
            
            // Call function and display result
            const reversedText = reverseString(text);
            const textResult = document.getElementById('text-result');
            if (textResult) {
                textResult.textContent = reversedText;
                textResult.style.color = reversedText === "Please enter some text" ? 'red' : 'green';
            }
        });
    }
    
    // Input validation for numbers only
    const lengthInput = document.getElementById('length-input');
    const widthInput = document.getElementById('width-input');
    
    if (lengthInput && widthInput) {
        lengthInput.addEventListener('input', function() {
            this.value = this.value.replace(/[^0-9.]/g, '');
        });
        
        widthInput.addEventListener('input', function() {
            this.value = this.value.replace(/[^0-9.]/g, '');
        });
    }
    
    // Demonstrate closure with counter
    const counter = createCounter();
    console.log("Counter value after creation:", counter.getValue());
    console.log("After increment:", counter.increment());
    console.log("After second increment:", counter.increment());
    console.log("After decrement:", counter.decrement());
    console.log("After reset:", counter.reset());
    
    // Part 3: Combined CSS and JavaScript
    
    // Animate box button
    const animateBoxBtn = document.getElementById('animate-box-btn');
    if (animateBoxBtn) {
        animateBoxBtn.addEventListener('click', function() {
            toggleAnimation('animated-box', 'animated');
        });
    }
    
    // Reset box button
    const resetBoxBtn = document.getElementById('reset-box-btn');
    if (resetBoxBtn) {
        resetBoxBtn.addEventListener('click', function() {
            const animatedBox = document.getElementById('animated-box');
            if (animatedBox) {
                animatedBox.classList.remove('animated');
            }
        });
    }
    
    // Flip card button
    const flipCardBtn = document.getElementById('flip-card-btn');
    if (flipCardBtn) {
        flipCardBtn.addEventListener('click', function() {
            flipCard('flip-card');
        });
    }
    
    // Open modal button
    const openModalBtn = document.getElementById('open-modal-btn');
    if (openModalBtn) {
        openModalBtn.addEventListener('click', function() {
            showModal('demo-modal');
        });
    }
    
    // Close modal button
    const closeModalBtn = document.querySelector('.close-modal');
    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', function() {
            hideModal('demo-modal');
        });
    }
    
    // Close modal when clicking outside
    const modal = document.getElementById('demo-modal');
    if (modal) {
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                hideModal('demo-modal');
            }
        });
    }
    
    // Log global variable to demonstrate scope
    console.log("Global message:", globalMessage);
    
    // Try to access local variable from calculateArea (will be undefined)
    // This demonstrates function scope
    try {
        console.log("Trying to access local variable 'unit':", unit);
    } catch (e) {
        console.log("Error accessing local variable 'unit':", e.message);
    }
});