// Gamified single-purpose "test / benchmark" tools (CPS test, reaction time,
// keyboard tester). Kept in their own registry module — like conversions.ts and
// image-formats.ts — so registry.ts stays lean and this viral, low-competition
// cluster can grow (spacebar counter, aim trainer, typing test) in one place.
import { MousePointerClickIcon, ZapIcon, KeyboardIcon, SpaceIcon, GaugeIcon, MouseIcon } from "lucide-react";

import type { DevTool } from "./registry";

export const gameTools: DevTool[] = [
  {
    slug: "cps-test",
    name: "CPS Test (Click Speed Test)",
    tagline: "Measure your clicks per second — how fast can you click?",
    description:
      "Free CPS test — measure your click speed in clicks per second. Choose 1, 5, or 10 seconds, beat your high score, and see your click-per-second rating.",
    keywords: [
      "cps test",
      "click speed test",
      "clicks per second",
      "click test",
      "cps",
      "click counter",
      "how fast can you click",
    ],
    icon: MousePointerClickIcon,
    intro:
      "Find out how fast you can click. Start clicking inside the box and the timer begins automatically — when it runs out you get your CPS (clicks per second), total clicks, and a speed rating. Pick a 1, 5, or 10-second challenge, then try to beat your high score. Everything runs in your browser.",
    steps: [
      "Pick a duration (5 seconds is the classic click speed test).",
      "Click as fast as you can inside the box — the timer starts on your first click.",
      "When time's up, read your CPS and total clicks, then click Try again to beat your best.",
    ],
    faqs: [
      {
        q: "What is a good CPS score?",
        a: "Most people click around 5–7 CPS in a 5-second test. Above 8 CPS is fast, and consistent scores over 10–12 CPS usually mean a special clicking technique (like jitter or butterfly clicking).",
      },
      {
        q: "What is CPS?",
        a: "CPS stands for clicks per second — the number of times you click your mouse in one second. It's calculated by dividing your total clicks by the length of the test.",
      },
      {
        q: "Does this count auto-clicker clicks?",
        a: "It counts every click your browser receives, so an auto-clicker will register — but scores far above human range (roughly 15+ CPS) are a giveaway. This test is meant for measuring your own natural clicking speed.",
      },
      {
        q: "How can I click faster?",
        a: "Common techniques are jitter clicking (tensing your arm to vibrate your finger) and butterfly clicking (alternating two fingers on one button). Warm up first, and use a mouse with light, responsive switches.",
      },
      {
        q: "Which test length should I use — 1, 5 or 10 seconds?",
        a: "5 seconds is the standard click speed test and the fairest to compare with friends. The 1-second test measures your burst speed, so it usually gives your highest CPS but varies a lot between tries. The 10-second test shows endurance — most people's CPS drops a little as their hand tires.",
      },
      {
        q: "What is the fastest CPS possible?",
        a: "With normal clicking most people top out around 8–10 CPS. Jitter clicking can reach roughly 10–14 CPS, and butterfly clicking can register 20 or more because two fingers share the work. Records vary by test length and method, so compare scores from the same test length.",
      },
    ],
    updated: "2026-10-31",
    explainer: {
      heading: "How is CPS calculated, and why do short tests score higher?",
      body: "CPS is your total clicks divided by the length of the test in seconds: 32 clicks in a 5-second test is 6.4 CPS. The timer starts on your first click, so reaction time doesn't count against you. Short tests score higher because you can hold your top speed for a second or two, but not for ten — that's why a 1-second result is a burst score and a 10-second result is closer to your sustained speed. For a fair comparison, always compare results from the same test length.",
    },
    related: ["reaction-time-test", "keyboard-tester", "stopwatch"],
  },
  {
    slug: "reaction-time-test",
    name: "Reaction Time Test",
    tagline: "Test your reflexes — how fast can you react to the green?",
    description:
      "Free online reaction time test — wait for green, then click as fast as you can. Measure your reflexes in milliseconds and beat your best score.",
    keywords: [
      "reaction time test",
      "reaction test",
      "reflex test",
      "reaction speed test",
      "click reaction time",
      "how fast are your reflexes",
    ],
    icon: ZapIcon,
    intro:
      "Test your reflexes: when the box turns red, wait — and the instant it turns green, click as fast as you can. You'll see your reaction time in milliseconds, your average over your last few tries, and your all-time best. Click too early and you'll have to start again. Runs entirely in your browser.",
    steps: [
      "Click the box to start, then wait — it will turn red.",
      "The moment it turns green, click as fast as you can.",
      "Read your reaction time in milliseconds and try again to lower your average.",
    ],
    faqs: [
      {
        q: "What is a good reaction time?",
        a: "The average human reaction time to a visual cue is about 250 milliseconds. Anything under 200 ms is excellent, and top gamers and athletes often land in the 150–200 ms range.",
      },
      {
        q: "Why did it say I clicked too soon?",
        a: "If you click while the box is still red — before it turns green — the test counts it as a false start and resets. This stops you from guessing the timing instead of actually reacting.",
      },
      {
        q: "What affects my reaction time?",
        a: "Sleep, caffeine, focus, age, and even your screen's refresh rate and input lag all play a part. Testing several times and taking your average gives the most reliable result.",
      },
      {
        q: "Is this the same test used in benchmarks?",
        a: "It uses the same wait-for-green method as popular reaction benchmarks, measured with your browser's high-resolution timer for accuracy.",
      },
    ],
    related: ["cps-test", "keyboard-tester", "stopwatch"],
  },
  {
    slug: "keyboard-tester",
    name: "Keyboard Tester",
    tagline: "Check every key on your keyboard — find dead or stuck keys.",
    description:
      "Free online keyboard tester — press any key to check it works. Instantly find dead, stuck, or ghosting keys on a visual keyboard. Nothing is recorded.",
    keywords: [
      "keyboard tester",
      "keyboard test",
      "key test",
      "test keyboard keys",
      "check keyboard online",
      "dead key test",
    ],
    icon: KeyboardIcon,
    intro:
      "Check whether every key on your keyboard works. Press any key and it lights up on the on-screen keyboard — keys you've tested stay highlighted, so it's easy to spot ones that don't respond. Perfect for finding dead, stuck, or unregistered keys on a new or second-hand keyboard. Keys are detected only in your browser and nothing you type is recorded or sent anywhere.",
    steps: [
      "Click the keyboard below to activate it, then press any key.",
      "Watch each key light up — tested keys stay highlighted so you can track your progress.",
      "Press every key in turn; any that never light up are likely dead or not registering.",
    ],
    faqs: [
      {
        q: "How do I test if a key is broken?",
        a: "Press it and watch the on-screen keyboard. If the matching key doesn't light up, that key isn't registering — it may be dead, dirty, or disconnected. Left and right Shift, Ctrl, and Alt are shown separately so you can test each one.",
      },
      {
        q: "Is what I type recorded?",
        a: "No. Key detection happens entirely in your browser — nothing you press is stored, logged, or sent to any server. It's completely private.",
      },
      {
        q: "Why don't F5, F11, or F12 register?",
        a: "Some keys are reserved by your browser or operating system (for refresh, full screen, or developer tools) and can't be captured by a web page. That's expected and doesn't mean the key is faulty.",
      },
      {
        q: "Can I test key ghosting or rollover?",
        a: "Yes — hold several keys at once. Keys currently held down are shown with a brighter highlight, so if you press three keys and only two respond, your keyboard may have a rollover (ghosting) limit.",
      },
    ],
    related: ["cps-test", "reaction-time-test", "online-notepad"],
  },
  {
    slug: "spacebar-counter",
    name: "Spacebar Counter & Speed Test",
    tagline: "Count your spacebar presses — or see how many you can hit in 1 to 60 seconds.",
    description:
      "Free spacebar counter and spacebar speed test. Count presses, or take a 1, 5, 10, 15, 30 or 60-second test and get your presses per second. Also spots a double-firing spacebar.",
    keywords: [
      "spacebar counter",
      "spacebar speed test",
      "space bar counter",
      "spacebar test",
      "how many times can you press spacebar",
      "spacebar presses per second",
    ],
    icon: SpaceIcon,
    intro:
      "Count how many times you press the spacebar, or race the clock. Pick Just count to tally presses with no time limit, or a 1, 5, 10, 15, 30 or 60-second test: the timer starts on your first press and you get your total, your presses per second, and your fastest gap between two presses. Holding the key down doesn't count — only real presses do. If two presses arrive faster than a finger can move, the page warns you that your spacebar may be double-firing. Your best score for each test length is kept in your own browser, and on a phone you can tap the pad instead. Nothing is sent anywhere.",
    steps: [
      "Choose Just count, or a timed test from 1 to 60 seconds (5 seconds is the usual challenge).",
      "Click the pad once to focus it, then press the spacebar as fast as you can — or tap the pad on a phone.",
      "When time's up, read your presses per second and fastest gap, then Try again or copy your result to challenge a friend.",
    ],
    faqs: [
      {
        q: "How does the spacebar counter work?",
        a: "Every press of the spacebar adds one. In a timed test the clock starts on your first press and stops by itself, then shows your total, your presses per second (total ÷ seconds), and the shortest gap between two presses. Holding the key down is ignored, because keyboards repeat a held key automatically and that isn't you pressing it.",
      },
      {
        q: "What is a good spacebar speed?",
        a: "This page rates a timed result like this: under 3.5 presses per second is warming up, 3.5–5 is average, 5–7 is fast, 7–9 is very fast, 9–12 is insane, and 12 or more is superhuman. Compare results from the same test length — a 1-second burst always scores higher than a 60-second run.",
      },
      {
        q: "Which test length should I pick?",
        a: "5 seconds is the usual challenge and the fairest to compare with friends. 1 second measures pure burst speed and varies a lot between tries. 30 and 60 seconds test stamina — most people slow down as their hand tires. Just count has no timer at all, for when you only want a tally.",
      },
      {
        q: "How can I press the spacebar faster?",
        a: "Rest your hand so the press comes from the finger or thumb, not the arm, and keep the movement small — the key only needs to travel far enough to register. Some people alternate both thumbs, or drum two or three fingers across the bar. Warm up with a few short tests before trying for a best score.",
      },
      {
        q: "Can this test tell if my spacebar is faulty?",
        a: "It can catch one common fault. If two presses land less than 25 milliseconds apart — quicker than anyone can lift and press a key again — the page warns that the key may be double-firing (key chatter). To check, switch to Just count and press slowly ten times: the counter should read exactly 10. If it jumps by two on single presses, clean under the keycap or contact the keyboard maker.",
      },
      {
        q: "Does it work on a phone?",
        a: "Yes. Phones don't have a spacebar, so tap the pad instead — each tap counts as one press. Results on a touchscreen aren't comparable with a keyboard, so compare phone scores with phone scores.",
      },
      {
        q: "Is my score saved?",
        a: "Your best presses-per-second for each test length is saved in your own browser (local storage) so you can try to beat it later. Nothing is uploaded and there is no account or leaderboard. Copy result puts a one-line summary on your clipboard to share.",
      },
    ],
    updated: "2026-12-02",
    explainer: {
      heading: "How is spacebar speed measured, and why do short tests score higher?",
      body: "Spacebar speed is your number of presses divided by the length of the test: 40 presses in a 5-second test is 8 presses per second. The timer starts on your first press, so how quickly you react to starting doesn't count against you. Short tests score higher because you can hold your top speed for a second or two but not for a minute, which is why a 1-second result is a burst score and a 60-second result is closer to your steady pace. Only real presses count: when you hold a key, the keyboard repeats it automatically, and those repeats are ignored. The page also records the gap between every pair of presses. The shortest one is shown as your fastest gap, and any gap under 25 milliseconds is flagged, because that is faster than a finger can lift and press the same key again — a sign the switch is double-firing rather than a sign of speed. Everything happens in your browser.",
    },
    related: ["cps-test", "typing-speed-test", "keyboard-tester"],
  },
  {
    slug: "double-click-test",
    name: "Mouse Double Click Test",
    tagline: "Find out if your mouse double-clicks on its own — and which button.",
    description:
      "Free mouse double click test for all 5 buttons. See the gap between clicks in ms; a second click under 80 ms is flagged as a faulty, double-clicking switch.",
    keywords: [
      "mouse double click test",
      "double click test",
      "mouse double clicking",
      "mouse button test",
      "test mouse clicks",
      "mouse switch test",
    ],
    icon: MouseIcon,
    intro:
      "Check whether your mouse registers one click as two. Click inside the box with each button — left, right, middle, back and forward — then click one button normally twenty or thirty times. Every press is timed against the previous press of the same button, and any second press that arrives faster than the threshold (80 ms by default, adjustable from 30 to 150) is flagged as a likely unintended double click. The log shows the gap and how long you held each click, and each button shows its count and shortest gap, so you can see exactly which switch is misfiring. The right-click menu and Back/Forward are disabled inside the box so they don't interrupt the test. Everything runs in your browser.",
    steps: [
      "Click once inside the box with each mouse button to check they all register.",
      "Pick the button you suspect and click it normally, one click at a time, 20–30 times.",
      "Look for amber Suspect rows in the log: a second press under the threshold, when you only clicked once, means the switch is double-firing.",
    ],
    faqs: [
      {
        q: "How does the double click test detect a faulty mouse?",
        a: "It times every press against the previous press of the same button. A worn switch bounces, so one physical click produces two presses only a few milliseconds apart — far quicker than a person double-clicks on purpose. Any gap under the threshold (80 ms by default) is marked Suspect. Gaps under 500 ms are shown as a normal double click, and longer gaps as single clicks.",
      },
      {
        q: "What threshold should I use?",
        a: "Keep the default of 80 ms for a normal test. If you click very fast on purpose — jitter or butterfly clicking can put clicks less than 80 ms apart — lower it to 50 or 60 ms so real fast clicks aren't flagged. Raise it only if you want to be stricter. Changing the threshold re-checks the clicks you've already made.",
      },
      {
        q: "Why does my mouse double click when I click once?",
        a: "Usually the micro-switch under the button is wearing out. Inside a mechanical switch, a metal contact closes when you press; as it ages or oxidises, it can bounce open and shut, and the computer sees two clicks. Dust, a damaged spring, or a mouse whose firmware ignores bounces for too short a time can cause the same symptom.",
      },
      {
        q: "How do I fix a mouse that double clicks?",
        a: "Start with the easy steps: blow compressed air around the button, update the mouse's firmware, and check its software — some gaming mice let you increase the debounce time, which tells the mouse to ignore bounces. If the mouse is under warranty, a double-clicking switch is a common reason for a replacement. Otherwise the switch can be replaced with a soldering iron, or you can replace the mouse.",
      },
      {
        q: "Will changing the Windows double-click speed fix it?",
        a: "No. That setting (500 ms by default) only decides how close two clicks must be to count as a double click, for example to open a file. It doesn't stop a faulty switch from sending two clicks, so a mouse that double-fires will keep doing it whatever the setting.",
      },
      {
        q: "Is it the mouse or the computer?",
        a: "Plug the mouse into another computer, or another mouse into this one, and run the test again. If the double clicks follow the mouse, it's the hardware. If they only happen on one computer, look at that computer's mouse software, macros, or any auto-clicker running in the background.",
      },
      {
        q: "Can I test right-click and the side buttons?",
        a: "Yes. All five standard buttons are tested: left, middle (pressing the wheel), right, back and forward. Inside the test box the right-click menu is blocked and the side buttons won't navigate the page, so you can press them freely. Some mice have extra buttons that send keystrokes instead of mouse buttons; those won't show here.",
      },
    ],
    updated: "2026-12-02",
    explainer: {
      heading: "What counts as an unintended double click, and how is it measured?",
      body: "When you press a mouse button, two metal contacts inside the switch close. In a healthy switch they close once; in a worn one they can bounce, so the computer receives two presses from a single click. Those two presses arrive only a few milliseconds apart, while a deliberate double click by a person usually takes well over 80 milliseconds. This test uses that difference. Each press is timestamped by your browser and compared with the previous press of the same button; if the gap is under the threshold, 80 ms by default, the press is flagged as Suspect. Gaps under 500 ms, the default double-click time in Windows, are listed as an ordinary double click, and anything longer as a single click. The log also shows how long each click was held. A failing switch often misfires only now and then, so click twenty or thirty times before deciding the mouse is fine. Nothing leaves your browser.",
    },
    related: ["cps-test", "keyboard-tester", "spacebar-counter"],
  },
  {
    slug: "typing-speed-test",
    name: "Typing Speed Test (WPM)",
    tagline: "Measure your typing speed in words per minute.",
    description:
      "Free typing speed test — measure your typing speed in words per minute (WPM) and accuracy. Take a 15 to 120-second test, a word-count run, or a quote, and beat your best score.",
    keywords: [
      "typing test",
      "typing speed test",
      "wpm test",
      "words per minute test",
      "typing speed",
      "how fast can i type",
    ],
    icon: GaugeIcon,
    intro:
      "Find out how fast you type. Start typing and the timer begins — your live WPM updates as you go, and at the end you get your speed in words per minute (WPM), accuracy, raw speed, consistency, a character breakdown, and a WPM-over-time graph. Choose a timed test (15–120s), a fixed word count, or a real quote, and add punctuation and numbers for a harder run. Press Tab, Enter, or Escape to restart. Everything runs in your browser and nothing you type is sent anywhere; only your best score is kept in your own browser.",
    steps: [
      "Pick a mode — timed, a set number of words, or a quote — and optionally turn on punctuation and numbers.",
      "Click the box and start typing; the timer starts on your first keystroke and your live WPM ticks up.",
      "When you finish, review your WPM, accuracy, consistency, and graph — then press Tab to try again.",
    ],
    faqs: [
      {
        q: "What is a good typing speed?",
        a: "The average typing speed is around 40 WPM. 60–80 WPM is fast, and professional typists often exceed 100 WPM. Accuracy matters just as much as raw speed.",
      },
      {
        q: "How is WPM calculated?",
        a: "One 'word' is standardized as five characters. Your WPM is the number of correctly typed characters divided by five, divided by the time in minutes — so mistakes lower your score.",
      },
      {
        q: "What's the difference between WPM and raw WPM?",
        a: "Raw WPM counts everything you type; WPM (net) counts only the characters you typed correctly. The gap between the two is your accuracy.",
      },
      {
        q: "Is what I type recorded?",
        a: "No — the test runs entirely in your browser. The words are generated locally and nothing you type is stored or uploaded.",
      },
      {
        q: "How can I type faster?",
        a: "Use all ten fingers, keep your eyes on the words instead of the keys, and focus on accuracy first — speed follows once your fingers learn the key positions.",
      },
      {
        q: "What are the different test modes?",
        a: "Time mode gives you a fixed number of seconds (15 to 120); words mode has you race to finish a set number of words; and quote mode has you type a real sentence with punctuation and capitals. You can also switch on punctuation and numbers to make any test harder and more realistic.",
      },
      {
        q: "What do consistency and raw WPM mean?",
        a: "Raw WPM counts every keystroke, including mistakes, while WPM counts only correct characters. Consistency shows how steady your speed was from second to second — a higher percentage means a more even pace rather than bursts and pauses.",
      },
    ],
    updated: "2026-09-21",
    explainer: {
      heading: "How is typing speed measured, and what do WPM, raw WPM, and accuracy mean?",
      body: "Typing speed is measured in words per minute, or WPM, where a word is standardized as five characters so that long and short words count equally. This test starts its timer on your first keystroke and reports net WPM, which counts only correctly typed characters, alongside raw WPM, which counts everything you typed including mistakes. Accuracy is the share of typed characters that were correct, and consistency measures how steady your speed stayed from second to second. You can run a timed test of 15, 30, 60, or 120 seconds, a fixed passage of 10, 25, 50, or 100 words, or one of twelve built-in quotes, with optional punctuation and numbers for a harder run. Words are drawn from a bank of 173 common English words. Your best score for each mode is kept in your own browser so you can beat it later; nothing you type is sent anywhere. Press Tab, Enter, or Escape to restart.",
    },
    related: ["cps-test", "spacebar-counter", "keyboard-tester"],
  },
];

export const gameSlugs: string[] = gameTools.map((t) => t.slug);
