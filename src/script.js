console.log("VexFlow loaded:", typeof VexFlow);

async function main() {
    // Load notation fonts
    await VexFlow.loadFonts('Bravura', 'Academico');
    VexFlow.setFonts('Bravura', 'Academico');

    console.log("VexFlow version:", VexFlow.BUILD);

    const { Renderer, Stave, Formatter, StaveNote, Voice } = VexFlow;
    const div = document.getElementById("output");

    // Create renderer
    const renderer = new Renderer(
        div,
        Renderer.Backends.SVG
    );

    renderer.resize(500, 200);
    const context = renderer.getContext();

    // Create stave
    const stave = new Stave(10, 40, 450);

    stave.addClef("treble")
        .addTimeSignature("4/4");

    stave.setContext(context).draw();


    const notes = [
        new StaveNote({ keys:["c/4"], duration:"q"})
    ];

    const voice = new Voice({numBeats: 1, beatValue: 4});
    voice.addTickables(notes);

    new Formatter().joinVoices([voice]).format([voice], 350);
    voice.draw(context, stave);
}

main().catch(console.error);