const trickTitle = document.getElementById("trick-title");
const trickContent = document.getElementById("trick-content");
const nxtBtn = document.getElementById("next-btn");

const trickButtons = document.querySelectorAll(".trick-btn");

let currentTrick = null;
let currentStepIndex = 0;

const tricks = {
    trick1: {
        title: "The Number You Can’t Escape",
        steps: [
            "Think of any number. Keep it hidden in your mind.",
            "Double it.",
            "Now add 8.",
            "Cut the result exactly in half.",
            "Finally, subtract the number you first chose."
        ],
        resultNumber: "4",
        resultLine: "You were free to choose any number, yet somehow this was always your destination."
    },

    trick2: {
        title: "The Vanishing Age Trick",
        steps: [
            "Take your age and hold it secretly in your mind.",
            "Double it.",
            "Add 10.",
            "Divide the result by 2.",
            "Now subtract your original age."
        ],
        resultNumber: "5",
        resultLine: "Your real age vanished from the equation, and only this answer survived."
    },

    trick3: {
        title: "The Always-5 Spell",
        steps: [
            "Pick any number you like.",
            "Multiply it by 2.",
            "Add 10.",
            "Divide the result by 2.",
            "Subtract the number you started with."
        ],
        resultNumber: "5",
        resultLine: "No matter how cleverly you began, the trail always bends back to this number."
    },

    trick4: {
        title: "The Birthday Decoder",
        steps: [
            "Take your birth month as a number. January is 1, February is 2, and so on.",
            "Multiply it by 5.",
            "Add 6.",
            "Multiply the result by 4.",
            "Add 9.",
            "Subtract 24."
        ],
        resultNumber: "Your month × 20",
        resultLine: "Your birth month never disappeared. It was hiding in plain sight the whole time."
    },

    trick5: {
        title: "The 1089 Mystery",
        steps: [
            "Choose any 3-digit number where the first and last digits differ by at least 2.",
            "Reverse the digits to make a second number.",
            "Subtract the smaller number from the larger one.",
            "Reverse your new answer.",
            "Now add both numbers together."
        ],
        resultNumber: "1089",
        resultLine: "This number was waiting for you long before you chose your first digit."
    },

    trick6: {
        title: "The Hidden Four",
        steps: [
            "Think of any number and keep it to yourself.",
            "Multiply it by 3.",
            "Add 12.",
            "Divide the result by 3.",
            "Subtract your original number."
        ],
        resultNumber: "4",
        resultLine: "As if every other possibility quietly vanished, the answer settles here again."
    },

    trick7: {
        title: "The Secret Number Trap",
        steps: [
            "Choose any number at all.",
            "Add 15.",
            "Now subtract 7.",
            "Finally, subtract the number you started with."
        ],
        resultNumber: "8",
        resultLine: "You thought you were steering the number, but the path was rigged from the start."
    },

    trick8: {
        title: "The Mirror of Nine",
        steps: [
            "Pick any 2-digit number where both digits are different.",
            "Reverse the digits to create a new number.",
            "Subtract the smaller number from the larger number.",
            "Add the digits of your answer together."
        ],
        resultNumber: "9",
        resultLine: "Reverse it, twist it, subtract it—every road folds back into this number."
    },

    trick9: {
        title: "Calculator Fate",
        steps: [
            "Think of any number.",
            "Multiply it by 10.",
            "Add 50.",
            "Divide the result by 5.",
            "Subtract twice your original number."
        ],
        resultNumber: "10",
        resultLine: "Even with a calculator in your hands, the ending was never yours to control."
    },

    trick10: {
        title: "The Final Reveal",
        steps: [
            "Choose any whole number.",
            "Double it.",
            "Add 6.",
            "Divide the result by 2.",
            "Subtract the original number."
        ],
        resultNumber: "3",
        resultLine: "After all that movement, the illusion collapses into one quiet answer."
    }
};

function startTrick(selectedTrick){
    currentTrick = selectedTrick;
    currentStepIndex = 0;
    trickTitle.innerText = `${currentTrick.title}`;
    trickContent.innerHTML = `Step 1 : ${currentTrick.steps[0]}`;
}

trickButtons.forEach((button) => {
    button.addEventListener("click", () => {
        let trickNo = button.dataset.trick;
        startTrick(tricks[trickNo]);
    });
});

nxtBtn.addEventListener("click", () => {
    if(currentTrick == null){
        return;
    }
    let maxSteps = currentTrick.steps.length;
    if(currentStepIndex < maxSteps-1){
        currentStepIndex++;
        trickContent.innerHTML = `Step ${currentStepIndex+1} : ${currentTrick.steps[currentStepIndex]}`;
    }
    else{
        trickContent.innerHTML = `
            <div class="result-number">${currentTrick.resultNumber}</div>
            <div class="result-line">${currentTrick.resultLine}</div> `;
        currentTrick = null;
    }

})
