

export default class ExerciseElement extends HTMLElement {
    // template id must be the same as in the html file
    static templateId = null;
    
    constructor() {
        super();
        // required for webcomponent
        this.attachShadow({mode: 'open'});
        this.score = {correct: 0, total: 0};
    }

    // called when first connected to DOM
    connectedCallback() {
        this.render();
        this.nextQuestion(); // automatically start exercise
    }

    disconnectedCallback() {
        // cleanup
    }

    get template() {throw new Error("Subclass must define template")};
    generateQuestion() {throw new Error("Subclass is missing method generateQuestion")};
    drawQuestion(question) {throw new Error("Subclass is missing method drawQuestion")};
    checkAnswer(answer) {throw new Error("Subclass is missing method checkAnswer")};

    render() {
        // draw custom DOM
        this.shadowRoot.innerHTML = this.template;
    }

    nextQuestion() {
        this.currentQuestion = this.generateQuestion();
        this.drawQuestion(this.currentQuestion);
    }

    submit(answer) {
        const correct = this.checkAnswer(answer);
        this.score.total++;
        if (correct) this.score.correct++;

        this.dispatchEvent(new CustomEvent('exercise-answered', {
            bubbles: true,
            detail: {correct, score: this.score}
        }));
        return correct;
    }

}