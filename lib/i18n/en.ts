// The English text of the site. ko.ts has to have the same shape.
export const en = {
  title: 'GoViz: see what your goroutines are waiting for',
  description:
    'A free desktop app that replays a Go execution trace one event at a time, next to your source code. Try it in the browser.',
  otherLang: '한국어',
  hero: {
    title: 'See what your goroutines are waiting for',
    lead: 'GoViz replays a Go execution trace one event at a time. See who waited at which line, and who woke them, right next to your source code.',
    download: 'Download for Mac',
    facts: 'Free and open source · Apple Silicon Macs · traces from Go 1.22 or newer',
  },
  demo: {
    title: 'GoViz, showing a goroutine leak',
    hint: 'This is the app itself, not a video. Play it, pause it, switch views, or press → to go from event to event.',
    hintSmall: 'This is the app itself, made smaller. On a bigger screen your code is next to the picture.',
  },
  bug: {
    title: 'The answer is right. Six goroutines never finished.',
    lead: 'The program in the demo asks three servers at once and takes the first answer. It does that three times, and nothing looks wrong.',
    code: {
      title: 'The code looks fine',
      body: 'Whoever answers first wins. The result is correct, so a test that checks it passes.',
    },
    picture: {
      title: 'Play it, and you see it',
      body: 'Each round leaves two goroutines that cannot hand over their answer. At the end, six red crosses are still there.',
      alt: 'The end of the run in the sequence view: six lines of goroutines end in a red cross',
    },
    fix: {
      title: 'And you see which line',
      body: 'They wait at line 24, for good. Give the channel room for three, and all of them finish.',
      stuck: 'stuck here',
    },
  },
  questions: {
    title: 'Four questions you can ask about any run',
    lead: 'Each view answers one of them. Pick a question, and the demo above answers it with a fitting example.',
    show: 'Show me:',
    items: {
      sequence: {
        view: 'Sequence',
        title: 'Who woke whom?',
        body: 'Time runs down. Follow an arrow to see where a value or a signal went.',
        alt: 'Vertical lines for goroutines and channels, with arrows between them',
      },
      metro: {
        view: 'Metro map',
        title: 'Where do they queue?',
        body: 'Every goroutine is a line. Where lines pile up, they wait for the same lock or channel.',
        alt: 'Colored lines that move between bands for a lock, the run queue and the CPU',
      },
      critical: {
        view: 'Critical path',
        title: 'Why did it take this long?',
        body: 'It walks back from the end and finds the path that the time went by with.',
        alt: 'One bright path through the rows of several goroutines',
      },
      ring: {
        view: '3D',
        title: 'What does it look like?',
        body: 'Every goroutine is a pillar. Turn the program around and see its shape.',
        alt: 'Pillars that stand in a circle, with arrows across it',
      },
    },
  },
  start: {
    title: 'See your own program',
    record: {
      title: 'Record a trace',
      body: 'Go can already do it. For a test:',
      server: 'For a running server that has net/http/pprof:',
    },
    open: {
      title: 'Open it in GoViz',
      body: 'Unzip the download, start the app and choose “Open trace…”. The code shows up by itself when the source is where the program was built.',
    },
    play: {
      title: 'Go from event to event',
      body: 'Press → for the next event and Space to play. Every event has a sentence that says what happened.',
    },
    copy: 'Copy',
    copied: 'Copied',
    first: {
      title: 'The first time you open it',
      body: 'GoViz is not notarized by Apple, so macOS stops it once. Try to open it, then go to System Settings → Privacy & Security and click “Open Anyway”.',
      link: 'Apple’s guide',
    },
  },
  honest: {
    title: 'What it cannot know',
    body: 'A Go trace says that one goroutine woke another, but not through which channel. GoViz works out the names and arrows from your source code. When the source leaves a doubt, it shows no name rather than a wrong one.',
  },
  footer: { releases: 'Releases', issues: 'Issues', license: 'MIT License' },
};

export type Dict = typeof en;
