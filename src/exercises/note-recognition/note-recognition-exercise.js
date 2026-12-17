import ExerciseElement from "../exercise-element";

export default class NoteRecognitionExercise extends ExerciseElement {
    generateQuestion() {

    }

    drawQuestion(question) {

    }

    checkAnswer(answer) {

    }
}

// register web component
customElements.define("note-recognition", NoteRecognitionExercise);