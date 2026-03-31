// Meat Grilling Timing Game Logic

class MeatGrillingGame {
    constructor() {
        this.meatTypes = ['chicken', 'beef', 'pork', 'fish'];
        this.timing = {
            chicken: 10, // in minutes
            beef: 15,
            pork: 12,
            fish: 8
        };
        this.isGrilling = false;
        this.grillStartTime = null;
    }

    startGrilling(meat) {
        if (!this.meatTypes.includes(meat)) {
            console.log('Invalid meat type.');
            return;
        }

        this.isGrilling = true;
        this.grillStartTime = new Date();
        console.log(`Grilling ${meat}. It will take ${this.timing[meat]} minutes.`);

        setTimeout(() => {
            this.finishGrilling(meat);
        }, this.timing[meat] * 60000);
    }

    finishGrilling(meat) {
        this.isGrilling = false;
        const grillEndTime = new Date();
        console.log(`Finished grilling ${meat} at ${grillEndTime.toLocaleTimeString()}.`);
    }

    checkGrillingStatus() {
        if (this.isGrilling) {
            const currentTime = new Date();
            const elapsed = Math.floor((currentTime - this.grillStartTime) / 60000);
            console.log(`Grilling in progress. Elapsed time: ${elapsed} minutes.`);
        } else {
            console.log('No meat is currently grilling.');
        }
    }
}

// Example usage:
const game = new MeatGrillingGame();

// Start grilling a meat type
// game.startGrilling('chicken');

// Check status
// game.checkGrillingStatus();

// After some time, finish grilling
// game.finishGrilling('chicken');