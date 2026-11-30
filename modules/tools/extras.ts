// Standalone high-demand tools that slot into existing categories (scientific
// calculator, text-to-speech, due-date & mortgage calculators). Kept in their
// own module per the split-registry convention so registry.ts stays lean.
import {
  CalculatorIcon, Volume2Icon, BabyIcon, HomeIcon, NetworkIcon,
  CalendarClockIcon, GraduationCapIcon, FileTextIcon, BarcodeIcon, BanknoteIcon,
  CakeIcon, GemIcon, HeartIcon, WineIcon, MoonStarIcon, SparklesIcon, FileCheck2Icon,
  ServerIcon, DatabaseIcon, FingerprintIcon, TableIcon, GitBranchIcon, BracesIcon, LinkIcon,
  MicIcon, CaptionsIcon, PenToolIcon, SigmaIcon, ReceiptIcon, VideoIcon, SpellCheckIcon,
  SheetIcon, NewspaperIcon, Share2Icon, BookOpenIcon,
  TerminalIcon, RulerIcon, BotIcon, FileCogIcon,
  MegaphoneIcon, PlayCircleIcon, TagIcon, MessageSquareIcon, MailIcon,
  TreePineIcon, PartyPopperIcon, ListOrderedIcon,
} from "lucide-react";

import type { DevTool } from "./registry";

export const extraTools: DevTool[] = [
  {
    slug: "scientific-calculator",
    name: "Scientific Calculator",
    tagline: "A full scientific calculator — trig, logs, powers, and roots.",
    description:
      "Free online scientific calculator — trigonometry, logarithms, powers, roots, factorials, π and e, with degrees or radians. Fast and works in your browser.",
    keywords: [
      "scientific calculator",
      "online calculator",
      "trigonometry calculator",
      "log calculator",
      "square root calculator",
      "calculator online",
    ],
    icon: CalculatorIcon,
    intro:
      "A full scientific calculator in your browser — sine, cosine and tangent (in degrees or radians), natural and base-10 logs, powers and roots, factorials, and the constants π and e. Type with your keyboard or tap the buttons; everything is calculated locally, nothing is sent anywhere.",
    steps: [
      "Build your expression with the buttons or your keyboard.",
      "Switch between DEG and RAD for trigonometry as needed.",
      "Press = (or Enter) to evaluate; use C to clear and ⌫ to delete.",
    ],
    faqs: [
      { q: "Does it do trigonometry in degrees or radians?", a: "Both — use the DEG/RAD toggle. It defaults to degrees, which most people expect, and switches to radians in one tap." },
      { q: "Can I use my keyboard?", a: "Yes. Type digits and operators directly, press Enter to evaluate, Backspace to delete, and Esc to clear." },
      { q: "Is my input sent to a server?", a: "No — the calculator runs entirely in your browser, so nothing you type leaves your device." },
    ],
    related: ["percentage-calculator", "unit-converter", "number-base-converter"],
  },
  {
    slug: "text-to-speech",
    name: "Text to Speech",
    tagline: "Type or paste text and hear it read aloud.",
    description:
      "Free text to speech online — type or paste text and hear it read aloud. Pick a voice, adjust speed and pitch. Private, runs in your browser, no sign-up.",
    keywords: [
      "text to speech",
      "tts",
      "text to speech online",
      "read text aloud",
      "text reader",
      "speech synthesis",
    ],
    icon: Volume2Icon,
    intro:
      "Turn any text into speech and listen to it out loud. Paste your text, choose from the voices installed on your device, and adjust the speed and pitch. It uses your browser's built-in speech engine, so it's completely free and private — nothing is uploaded.",
    steps: [
      "Type or paste your text.",
      "Pick a voice and set the speed and pitch.",
      "Press Play to hear it — pause, resume, or stop anytime.",
    ],
    faqs: [
      { q: "Is it really free?", a: "Yes — it uses your browser and operating system's built-in text-to-speech, so there's no cost and no sign-up." },
      { q: "Why are the voices different on my phone and laptop?", a: "The available voices come from your device and browser, so the list varies between Windows, macOS, Android, and iOS." },
      { q: "Can I download the audio as a file?", a: "Browser text-to-speech plays audio live rather than exporting a file. It's great for listening and proofreading; for downloadable audio you'd need a server-based service." },
      { q: "Is my text uploaded?", a: "No — the speech is generated on your own device, so your text never leaves your browser." },
    ],
    related: ["online-notepad", "word-counter", "ai-summarizer"],
  },
  {
    slug: "due-date-calculator",
    name: "Due Date Calculator",
    tagline: "Estimate your pregnancy due date and how far along you are.",
    description:
      "Free due date calculator — estimate your pregnancy due date from your last period, conception, or IVF transfer, plus how far along you are and your trimester.",
    keywords: [
      "due date calculator",
      "pregnancy calculator",
      "pregnancy due date",
      "how far along am i",
      "estimated due date",
      "gestational age calculator",
    ],
    icon: BabyIcon,
    intro:
      "Estimate your baby's due date and see how far along you are. Calculate from the first day of your last period (with an adjustable cycle length), your conception date, or an IVF transfer — and get your estimated due date, current gestational age in weeks and days, trimester, and conception date. Everything is worked out in your browser.",
    steps: [
      "Choose your method — last period, conception date, or IVF transfer.",
      "Enter the relevant date (and your cycle length if using last period).",
      "See your estimated due date, how far along you are, and your trimester.",
    ],
    faqs: [
      { q: "How is the due date calculated?", a: "The classic method (Naegele's rule) adds 280 days — 40 weeks — to the first day of your last menstrual period, adjusted for your cycle length. Conception and IVF methods count forward from those dates instead." },
      { q: "How accurate is it?", a: "It's a standard estimate; only about 1 in 20 babies arrive exactly on the due date. Your doctor may adjust the date after an ultrasound." },
      { q: "What if my cycle isn't 28 days?", a: "Enter your average cycle length and the calculation adjusts the due date accordingly, since ovulation timing shifts with cycle length." },
      { q: "Is my information private?", a: "Yes — everything is calculated locally in your browser and nothing is stored or uploaded." },
    ],
    related: ["age-calculator", "date-difference", "bmi-calculator"],
  },
  {
    slug: "mortgage-calculator",
    name: "Mortgage Calculator",
    tagline: "Estimate your monthly payment, taxes, insurance, and total cost.",
    description:
      "Free mortgage calculator — estimate your monthly payment with principal, interest, taxes, insurance, and HOA, plus total interest and a full amortization schedule.",
    keywords: [
      "mortgage calculator",
      "home loan calculator",
      "monthly mortgage payment",
      "amortization calculator",
      "mortgage payment calculator",
      "house payment calculator",
    ],
    icon: HomeIcon,
    intro:
      "Estimate your full monthly mortgage payment — not just principal and interest, but property tax, home insurance, and HOA too. Enter your home price, down payment, rate, and term to see your monthly payment, the total interest over the life of the loan, the total cost, and a year-by-year amortization schedule. It all runs in your browser.",
    steps: [
      "Enter the home price and your down payment.",
      "Add your interest rate and loan term, plus optional taxes, insurance, and HOA.",
      "See your monthly payment breakdown, total interest, and amortization schedule.",
    ],
    faqs: [
      { q: "What's included in the monthly payment?", a: "Principal and interest from the loan, plus optional monthly property tax, home insurance, and HOA fees — often called PITI (principal, interest, taxes, insurance)." },
      { q: "How is the principal and interest calculated?", a: "It uses the standard amortization formula based on the loan amount (price minus down payment), your monthly interest rate, and the number of monthly payments." },
      { q: "What is an amortization schedule?", a: "It shows how each year's payments split between interest and principal, and how your remaining balance falls over time — early payments are mostly interest, later ones mostly principal." },
      { q: "Does it store my numbers?", a: "No — the calculation runs entirely in your browser and nothing is uploaded." },
    ],
    related: ["loan-calculator", "compound-interest-calculator", "percentage-calculator"],
  },
  {
    slug: "what-is-my-ip",
    name: "What Is My IP Address",
    tagline: "See your public IP address and browser details instantly.",
    description:
      "See your public IP address instantly, plus your browser, operating system, screen size, and timezone. Private — we only show what your browser already sends.",
    keywords: [
      "what is my ip",
      "my ip address",
      "what's my ip",
      "ip address",
      "find my ip",
      "whats my ip",
    ],
    icon: NetworkIcon,
    intro:
      "See your public IP address at a glance, along with the details your browser reveals to every site you visit — your browser and version, operating system, screen and window size, timezone, and language. We only display what your device already sends with each request; nothing is logged or stored.",
    steps: [
      "Your public IP address is shown at the top — click to copy it.",
      "Below it you'll find your browser, OS, screen, timezone, and language.",
      "Use it to check your connection, troubleshoot, or set up remote access and port forwarding.",
    ],
    faqs: [
      { q: "What is an IP address?", a: "An IP address is a unique number that identifies your device on the internet, so websites and services know where to send data back to you." },
      { q: "Is this my public or private IP?", a: "It's your public IP — the address the internet sees, assigned by your ISP. Your private (local) IP inside your home network isn't visible to websites, so it isn't shown here." },
      { q: "Why does my IP differ from another site or check?", a: "If you use a VPN, proxy, or mobile data, your IP can change or differ between checks. This shows the address your current connection is using right now." },
      { q: "Do you store or log my IP address?", a: "No — we simply display the IP that your browser's request already includes, and we don't log or save it." },
    ],
    related: ["cidr-calculator", "wifi-qr", "qr-code"],
  },
  {
    slug: "countdown-to-date",
    name: "Countdown to Date",
    tagline: "Live countdown to any date — see the days, hours, and minutes left.",
    description:
      "Free countdown to any date — see the days, hours, minutes, and seconds until Christmas, New Year, a birthday, exam, or any event. Live and shareable.",
    keywords: [
      "countdown to date",
      "days until",
      "how many days until",
      "new year countdown",
      "countdown clock",
      "countdown to a date",
    ],
    icon: CalendarClockIcon,
    intro:
      "Count down to any moment — a birthday, holiday, exam, launch, or the New Year. Pick a date and time and watch the days, hours, minutes, and seconds tick down live. Give it a title and it becomes your own countdown clock. It runs entirely in your browser.",
    steps: [
      "Pick your target date and time, or tap a preset like New Year.",
      "Add a title for your event, if you like.",
      "Watch the live countdown — it updates every second.",
    ],
    faqs: [
      { q: "How is this different from a timer?", a: "A timer counts down a duration you set, like 10 minutes. This counts down to a specific date and time in the future, so it keeps counting across days and weeks." },
      { q: "Does it keep counting if I close the tab?", a: "Yes — the countdown is based on the real calendar date and time, so whenever you reopen it, it shows the correct time remaining." },
      { q: "Can I count down to New Year or Christmas?", a: "Yes — use the presets, or set any date such as a birthday, wedding, exam, or product launch." },
    ],
    related: ["countdown-timer", "date-difference", "age-calculator"],
  },
  {
    slug: "final-grade-calculator",
    name: "Final Grade Calculator",
    tagline: "Find the score you need on the final to hit your target grade.",
    description:
      "Free final grade calculator — find the score you need on your final exam to reach your target overall grade, based on your current grade and the exam's weight.",
    keywords: [
      "final grade calculator",
      "what do i need on my final",
      "final exam calculator",
      "grade calculator",
      "exam grade needed",
    ],
    icon: GraduationCapIcon,
    intro:
      "Work out exactly what you need to score on your final exam to reach the overall grade you want. Enter your current grade, your target grade, and how much the final is worth — it tells you the mark you need, and whether your goal is still within reach. Calculated instantly in your browser.",
    steps: [
      "Enter your current grade in the class (as a percentage).",
      "Enter the overall grade you're aiming for.",
      "Enter how much the final exam is worth, and see the score you need.",
    ],
    faqs: [
      { q: "How is the required final score calculated?", a: "It uses: needed = (target − current × (1 − weight)) ÷ weight, where weight is the final's share of your grade. That's the score on the final that makes your weighted average reach your target." },
      { q: "What if it says I need more than 100%?", a: "Then your target isn't reachable from the final alone — you'd need extra credit or a higher-weighted assessment. Try a slightly lower target." },
      { q: "What if the needed score is negative?", a: "That means you've already secured your target — even a zero on the final keeps you at or above your goal." },
    ],
    related: ["gpa-calculator", "percentage-calculator", "scientific-calculator"],
  },
  {
    slug: "markdown-editor",
    name: "Markdown Editor",
    tagline: "Write Markdown with a live preview — copy the HTML instantly.",
    description:
      "Free online Markdown editor with live preview. Write Markdown and see it rendered instantly, then copy the HTML or download it. Private — runs in your browser.",
    keywords: [
      "markdown editor",
      "online markdown editor",
      "markdown live preview",
      "markdown previewer",
      "markdown editor online",
    ],
    icon: FileTextIcon,
    intro:
      "Write Markdown on the left and see it rendered live on the right — great for README files, notes, and documentation. Copy the generated HTML, or download your work as a .md or .html file. Everything runs in your browser, so your text stays private.",
    steps: [
      "Type or paste Markdown into the editor.",
      "Watch the formatted preview update as you type.",
      "Copy the HTML, or download your Markdown or HTML file.",
    ],
    faqs: [
      { q: "Which Markdown features are supported?", a: "Standard and GitHub-flavored Markdown — headings, bold and italic, lists, links, images, code blocks, blockquotes, and tables." },
      { q: "Is my text uploaded?", a: "No — the Markdown is rendered locally in your browser and never sent to a server." },
      { q: "Can I get the HTML out?", a: "Yes — copy the rendered HTML with one click, or download it as an .html file (or save the raw Markdown as .md)." },
    ],
    related: ["markdown-to-html", "markdown-to-pdf", "html-to-markdown"],
  },
  {
    slug: "barcode-generator",
    name: "Barcode Generator",
    tagline: "Create Code 128, EAN, UPC and more — download PNG or SVG.",
    description:
      "Free barcode generator — create Code 128, EAN-13, UPC, Code 39, ITF-14, and 2D barcodes. Customize the size and download as PNG or SVG, right in your browser.",
    keywords: [
      "barcode generator",
      "create barcode",
      "code 128 generator",
      "ean-13 barcode",
      "upc barcode generator",
      "free barcode",
    ],
    icon: BarcodeIcon,
    intro:
      "Generate barcodes for products, inventory, and labels — Code 128, EAN-13, EAN-8, UPC-A/E, Code 39/93, ITF-14, Codabar, and 2D formats like Data Matrix and PDF417. Type your value, pick a format, adjust the size, and download a crisp PNG or a scalable SVG. It's all generated in your browser.",
    steps: [
      "Choose a barcode format — Code 128 works for most text and numbers.",
      "Enter the value to encode.",
      "Adjust the size, then download as PNG or SVG.",
    ],
    faqs: [
      { q: "Which barcode format should I use?", a: "Code 128 is the most versatile for general text and numbers. Use EAN-13 or UPC-A for retail products, ITF-14 for shipping cartons, and Data Matrix or PDF417 for 2D codes." },
      { q: "Why won't my value generate?", a: "Some formats require a specific length or character set — EAN-13 needs 12–13 digits and UPC-A needs 11–12 digits, for example. Check the format's requirements and try again." },
      { q: "Are the barcodes free to use?", a: "Yes — free for personal and commercial use. Note that selling retail products may require an officially registered number, such as a GS1 UPC." },
      { q: "Is my data uploaded?", a: "No — barcodes are generated entirely in your browser; nothing is sent anywhere." },
    ],
    related: ["qr-code", "wifi-qr", "bulk-qr-generator"],
  },
  {
    slug: "salary-calculator",
    name: "Salary to Hourly Calculator",
    tagline: "Convert pay between hourly, weekly, monthly, and yearly.",
    description:
      "Free salary calculator — convert pay between hourly, daily, weekly, monthly, and yearly. Set your hours per week to see every equivalent (gross, before tax).",
    keywords: [
      "salary calculator",
      "hourly to salary",
      "salary to hourly",
      "annual salary calculator",
      "hourly wage calculator",
      "pay calculator",
    ],
    icon: BanknoteIcon,
    intro:
      "Convert pay between hourly, daily, weekly, bi-weekly, monthly, and yearly in one place. Enter an amount in any period, set your hours per week and working weeks per year, and see every equivalent instantly. Note: these are gross figures, before tax — take-home pay depends on your country and deductions.",
    steps: [
      "Enter an amount and choose its period, such as hourly or yearly.",
      "Set your hours per week and weeks worked per year.",
      "See your pay converted to every other period.",
    ],
    faqs: [
      { q: "Does this show my take-home (after-tax) pay?", a: "No — it shows gross pay before tax. Income tax, social security, and other deductions vary widely by country and situation, so we don't estimate net pay." },
      { q: "How is annual salary from an hourly wage calculated?", a: "Annual = hourly × hours per week × weeks worked per year. With the common 40 hours and 52 weeks, that's your hourly rate × 2,080." },
      { q: "Can I change the hours per week?", a: "Yes — set any hours per week and weeks per year (for example, to account for unpaid leave) and every figure updates." },
    ],
    related: ["loan-calculator", "percentage-calculator", "gst-vat-calculator"],
  },
  {
    slug: "birthday-card-maker",
    name: "Birthday Card Maker",
    tagline: "Create an animated birthday card and share the link — free.",
    description:
      "Free animated birthday card maker — personalize a name, message, and theme, then share a link that opens as a full-screen animated card. No sign-up.",
    keywords: [
      "birthday card maker",
      "birthday card",
      "animated birthday card",
      "online birthday card",
      "free birthday card",
      "birthday ecard",
    ],
    icon: CakeIcon,
    intro:
      "Create a beautiful animated birthday card in seconds. Add a name, a personal message, and pick a theme — then share the link on WhatsApp or anywhere. It opens as a full-screen animated card with confetti and animation. Free, works on any device, and no sign-up needed.",
    steps: [
      "Type the birthday person's name and your message.",
      "Pick a color theme and watch the live preview.",
      "Copy the share link and send it — it plays a full-screen animated card.",
    ],
    faqs: [
      { q: "Is the birthday card free?", a: "Yes — completely free, with no sign-up. Personalize it and share the link as many times as you like." },
      { q: "How do I share the card?", a: "Copy the link and send it on WhatsApp, SMS, email, or social media. Anyone who opens it sees the full animated card — no app or account needed." },
      { q: "Is my card stored on your servers?", a: "Yes, once you share it. When you copy or share the link, OhoTool saves the card on its server, including any photo, event details and phone numbers you added, so the short link works, opens are counted and RSVPs can be collected. Anyone who has the link can open the card. If you are signed in, the card appears in your dashboard and you can delete it at any time. If you are not signed in, the card is kept while the link is in use and deleted automatically once it has gone a year without being opened; to have it deleted sooner, email sharafat.codes@gmail.com with the link." },
      { q: "Can I add a photo?", a: "Yes. Use Add a photo in the editor. The image is cropped to a square and resized inside your browser before it goes into the card, and it is saved with the card when you share the link. Very detailed photos can make the share link too long, in which case the editor asks for a simpler one." },
    ],
    updated: "2026-11-30",
    explainer: {
      heading: "What is an animated birthday card, and how does the link work?",
      body: "An animated birthday card here is a web page you send as a link rather than a file or a picture. You type who it is for, a message of up to 400 characters, and optionally your name, then pick one of eight designs and any of the nine colour themes, and choose whether confetti, hearts, or stars fall across the screen. You can add a photo, which is cropped and resized to a small square inside your browser, and switch on a short tune. When you copy the link, the card is saved on OhoTool so the short link works; sign in first if you want to be able to delete it from your dashboard later. Opening the link shows the card full-screen on any phone or computer, with a replay button for the animation. A small OhoTool credit sits at the bottom unless you remove it with Pro, which also unlocks five extra designs, custom colours, and image or video download.",
    },
    related: ["countdown-to-date", "qr-code", "meme-generator"],
  },
  {
    slug: "wedding-invitation-maker",
    name: "Wedding Invitation Maker",
    tagline: "Create an animated wedding invitation and share the link — free.",
    description:
      "Free animated wedding invitation maker — add the couple's names, message, photo and theme, then share a link that opens as a full-screen animated invitation. No sign-up.",
    keywords: [
      "wedding invitation maker",
      "wedding invitation",
      "digital wedding invitation",
      "online wedding invitation",
      "wedding e-invite",
      "shaadi card",
    ],
    icon: GemIcon,
    intro:
      "Create a beautiful animated wedding invitation in minutes. Add the couple's names, your message, a photo, and choose an elegant theme — then share the link on WhatsApp or anywhere. It opens as a full-screen animated invitation with music and animation. Free, works on any device, and no sign-up needed.",
    steps: [
      "Enter the couple's names and your invitation message.",
      "Pick an elegant template, theme, and effect — add a photo and music if you like.",
      "Copy the share link and send it — it opens as a full-screen animated invitation.",
    ],
    faqs: [
      { q: "Is the wedding invitation free?", a: "Yes — completely free, with no sign-up. Personalize it and share the link as many times as you like." },
      { q: "How do guests open it?", a: "They just tap the link — it opens as a full-screen animated invitation on any phone or computer. No app or account needed." },
      { q: "Can we add our photo and music?", a: "Yes to both. The photo is cropped and resized inside your browser and saved with the invitation when you share it. The optional tune plays Wagner’s Bridal Chorus, synthesized in the browser rather than streamed, and guests get a mute button on the invitation itself." },
      { q: "Is our information stored?", a: "Yes, once you share it. When you copy or share the link, OhoTool saves the card on its server, including any photo, event details and phone numbers you added, so the short link works, opens are counted and RSVPs can be collected. Anyone who has the link can open the card. If you are signed in, the card appears in your dashboard and you can delete it at any time. If you are not signed in, the card is kept while the link is in use and deleted automatically once it has gone a year without being opened; to have it deleted sooner, email sharafat.codes@gmail.com with the link." },
      { q: "Can guests RSVP to the invitation?", a: "Yes. Turn on Collect RSVPs in the editor and save the invitation to your account, which is what activates replies. Guests then reply on the invitation with their name, whether they are attending, a guest count, and an optional message, and each reply is emailed to you. The running headcount is free; the full list of names with CSV export is a Pro feature." },
    ],
    updated: "2026-11-30",
    explainer: {
      heading: "How does a digital wedding invitation work, and can guests RSVP?",
      body: "A digital wedding invitation is a link you send on WhatsApp, email, or anywhere else instead of printing and posting cards. You enter the couple's names, your wording, and optionally a photo, then choose from thirteen designs and nine colour themes. What turns a card into an invitation is the event block: add the date, time, venue, and address, and guests get a Details button that opens the full information along with an Add to Google Calendar link and a map link for the address. Switch on Collect RSVPs and guests reply on the invitation itself with their name, whether they are coming, how many people they are bringing, and a message, and you are emailed each reply. RSVPs need the invitation saved to an account first, because replies attach to its short link. Seeing the headcount is free; the full guest list with names and CSV export is Pro.",
    },
    related: ["engagement-invitation-maker", "anniversary-card-maker", "birthday-card-maker"],
  },
  {
    slug: "engagement-invitation-maker",
    name: "Engagement Invitation Maker",
    tagline: "Create an animated engagement invitation and share the link — free.",
    description:
      "Free animated engagement invitation maker — add names, message, photo and theme, then share a link that plays a full-screen animated invitation. No sign-up.",
    keywords: [
      "engagement invitation maker",
      "engagement invitation",
      "engagement announcement card",
      "online engagement invite",
      "engagement e-invite",
    ],
    icon: HeartIcon,
    intro:
      "Announce your engagement in style with an animated invitation. Add your names, your message, a photo, and pick a romantic theme — then share the link on WhatsApp or social media. It opens as a full-screen animated invitation with music and animation. Free and instant, no sign-up.",
    steps: [
      "Enter your names and your engagement message.",
      "Choose a template, theme, and effect — add a photo and music if you like.",
      "Copy the share link and send it — it opens as a full-screen animated invitation.",
    ],
    faqs: [
      { q: "Is it free?", a: "Yes — completely free with no sign-up. Personalize it and share the link freely." },
      { q: "How do people open it?", a: "They tap the link and it plays as a full-screen animated invitation on any device — no app needed." },
      { q: "Can I add a photo and music?", a: "Yes to both. The photo is cropped and resized inside your browser and saved with the invitation when you share it. The optional tune plays the Bridal Chorus, synthesized in the browser, and whoever opens the invitation can mute it." },
      { q: "Is my data stored?", a: "Yes, once you share it. When you copy or share the link, OhoTool saves the card on its server, including any photo, event details and phone numbers you added, so the short link works, opens are counted and RSVPs can be collected. Anyone who has the link can open the card. If you are signed in, the card appears in your dashboard and you can delete it at any time. If you are not signed in, the card is kept while the link is in use and deleted automatically once it has gone a year without being opened; to have it deleted sooner, email sharafat.codes@gmail.com with the link." },
    ],
    updated: "2026-11-30",
    explainer: {
      heading: "How do you send an engagement announcement as a link?",
      body: "An engagement invitation here is a full-screen animated page that opens from a single link you share, which makes it well suited to a group chat or a social post where an image would be flattened and a PDF would not open. You enter both names, your announcement, and optionally a photo that is cropped and resized inside your browser rather than uploaded. Thirteen designs and nine colour themes are available, with floating hearts, confetti, or stars drifting over the card. If you are announcing a party rather than just the news, add the date, time, venue, and address, and the invitation gains a Details button with an Add to Google Calendar link and a map. You can also collect RSVPs once the invitation is saved to an account. Everything is free, including sharing; Pro adds ten premium designs, custom colours, removal of the small OhoTool credit, and image or video download.",
    },
    related: ["wedding-invitation-maker", "anniversary-card-maker", "birthday-card-maker"],
  },
  {
    slug: "anniversary-card-maker",
    name: "Anniversary Card Maker",
    tagline: "Create an animated anniversary card and share the link — free.",
    description:
      "Free animated anniversary card maker — personalize names, message, photo and theme, then share a link that opens as a full-screen animated card. No sign-up.",
    keywords: [
      "anniversary card maker",
      "anniversary card",
      "happy anniversary card",
      "wedding anniversary card",
      "online anniversary card",
    ],
    icon: WineIcon,
    intro:
      "Celebrate an anniversary with a heartfelt animated card. Add the names, your message, a photo, and choose a theme — then share the link on WhatsApp or anywhere. It opens as a full-screen animated card with music and animation. Free, works on any device, no sign-up.",
    steps: [
      "Enter the names and your anniversary message.",
      "Pick a template, theme, and effect — add a photo and music if you like.",
      "Copy the share link and send it — it opens as a full-screen animated card.",
    ],
    faqs: [
      { q: "Is the anniversary card free?", a: "Yes — completely free with no sign-up. Personalize and share the link as often as you like." },
      { q: "How is it opened?", a: "The recipient taps the link and it plays as a full-screen animated card on any phone or computer." },
      { q: "Can I add a photo and music?", a: "Yes to both. The photo is cropped and resized inside your browser and saved with the card when you share it. The optional tune plays Pachelbel’s Canon in D, synthesized in the browser, and it can be muted on the card." },
      { q: "Is anything stored?", a: "Yes, once you share it. When you copy or share the link, OhoTool saves the card on its server, including any photo, event details and phone numbers you added, so the short link works, opens are counted and RSVPs can be collected. Anyone who has the link can open the card. If you are signed in, the card appears in your dashboard and you can delete it at any time. If you are not signed in, the card is kept while the link is in use and deleted automatically once it has gone a year without being opened; to have it deleted sooner, email sharafat.codes@gmail.com with the link." },
    ],
    updated: "2026-11-30",
    explainer: {
      heading: "What makes an animated anniversary card different from a printed one?",
      body: "An anniversary card here is a link rather than an object, which means it arrives instantly wherever the person already is and can carry things paper cannot: a photo, movement, and a message you can rewrite until it is right. You enter the names and up to 400 characters of your own words, then choose from twelve designs and nine colour themes. The default pairing is a dark, elegant design with floating hearts, which suits an anniversary better than the brighter birthday styles. Any photo you add is cropped and resized inside your browser before it is saved with the card. If you are marking the date with a dinner or a party, you can attach the date, time, venue, and address, and the card gains a Details button with an Add to Google Calendar link and a map. Sharing is free and unlimited; Pro adds nine premium designs, custom colours, watermark removal, and image or video download.",
    },
    related: ["wedding-invitation-maker", "engagement-invitation-maker", "birthday-card-maker"],
  },
  {
    slug: "eid-card-maker",
    name: "Eid Card Maker",
    tagline: "Create an animated Eid Mubarak card and share the link — free.",
    description:
      "Free animated Eid card maker — personalize a name, message, photo and theme, then share a link that opens as a full-screen Eid Mubarak card with a crescent moon and lanterns. No sign-up.",
    keywords: [
      "eid card maker",
      "eid mubarak card",
      "eid card",
      "happy eid card",
      "eid mubarak greeting card",
      "eid ecard",
    ],
    icon: MoonStarIcon,
    intro:
      "Send a beautiful animated Eid card in seconds. Add a name, an Eid Mubarak message, a photo, and pick a festive theme — then share the link on WhatsApp or anywhere. It opens as a full-screen animated card with a glowing crescent moon, twinkling stars, and hanging lanterns. Free, works on any device, and no sign-up needed.",
    steps: [
      "Type the recipient's name and your Eid Mubarak message.",
      "Pick the Festival template and a theme — add a photo and music if you like.",
      "Copy the share link and send it — it opens as a full-screen animated Eid card.",
    ],
    faqs: [
      { q: "Is the Eid card free?", a: "Yes — completely free with no sign-up. Personalize it and share the link as many times as you like." },
      { q: "How do I send it?", a: "Copy the link and send it on WhatsApp, SMS, or social media. Anyone who opens it sees the full animated Eid card — no app or account needed." },
      { q: "Does it work for both Eid al-Fitr and Eid al-Adha?", a: "Yes — the wording is a general 'Eid Mubarak' that suits both. Edit the message to mention the specific Eid if you like." },
      { q: "Can I add a photo and music?", a: "Yes — add a photo and turn on music, and they play when the card is opened." },
    ],
    updated: "2026-11-30",
    explainer: {
      heading: "What is an animated Eid card, and how do you send one?",
      body: "An Eid card here is a full-screen animated page that opens from a single link you send, so it opens instantly in WhatsApp or any browser with nothing to install. You choose who it is for, write up to 400 characters, and pick from six designs and nine colour themes; the default pairs a deep green with twinkling stars and hanging lanterns. The wording is a general Eid Mubarak that suits both Eid al-Fitr and Eid al-Adha, and you can edit it to name either. A photo can be added; it is cropped and resized inside your browser and saved with the card when you share it. The optional tune is a short neutral celebration chime rather than borrowed religious music. Sharing is free and unlimited. A small OhoTool credit sits at the bottom unless you remove it with Pro, which also unlocks four premium designs, custom colours, and image or video download.",
    },
    related: ["diwali-card-maker", "birthday-card-maker", "anniversary-card-maker"],
  },
  {
    slug: "diwali-card-maker",
    name: "Diwali Card Maker",
    tagline: "Create an animated Happy Diwali card and share the link — free.",
    description:
      "Free animated Diwali card maker — personalize a name, message, photo and theme, then share a link that opens as a full-screen Happy Diwali card with glowing diyas. No sign-up.",
    keywords: [
      "diwali card maker",
      "happy diwali card",
      "diwali card",
      "diwali greeting card",
      "diwali wishes card",
      "diwali ecard",
    ],
    icon: SparklesIcon,
    intro:
      "Send a bright animated Diwali card in seconds. Add a name, a Happy Diwali message, a photo, and pick a festive theme — then share the link on WhatsApp or anywhere. It opens as a full-screen animated card with glowing diyas, sparkles, and hanging lanterns. Free, works on any device, and no sign-up needed.",
    steps: [
      "Type the recipient's name and your Diwali message.",
      "Pick the Festival template and a theme — add a photo and music if you like.",
      "Copy the share link and send it — it opens as a full-screen animated Diwali card.",
    ],
    faqs: [
      { q: "Is the Diwali card free?", a: "Yes — completely free with no sign-up. Personalize it and share the link as many times as you like." },
      { q: "How do I send it?", a: "Copy the link and send it on WhatsApp, SMS, or social media. Anyone who opens it sees the full animated Diwali card — no app or account needed." },
      { q: "Can I add our photo and music?", a: "Yes — add a photo and turn on music, and they play when the card is opened." },
      { q: "Is my information stored?", a: "Yes, once you share it. When you copy or share the link, OhoTool saves the card on its server, including any photo, event details and phone numbers you added, so the short link works, opens are counted and RSVPs can be collected. Anyone who has the link can open the card. If you are signed in, the card appears in your dashboard and you can delete it at any time. If you are not signed in, the card is kept while the link is in use and deleted automatically once it has gone a year without being opened; to have it deleted sooner, email sharafat.codes@gmail.com with the link." },
    ],
    updated: "2026-11-30",
    explainer: {
      heading: "How does an animated Diwali card work?",
      body: "A Diwali card here is a web page rather than an image or a file, and it opens from a single link you copy, so there is nothing to attach and nothing for the recipient to install. You enter the name, write up to 400 characters, and choose from six designs and nine colour themes; the default is a warm marigold with glowing diyas, drifting sparkles, and hanging lanterns. You can add a photo, which is cropped and resized inside your browser, and switch on a short neutral celebration chime rather than borrowed religious music. The card opens full-screen on any phone or computer with a replay button for the animation. Creating and sharing cost nothing. Pro removes the small OhoTool credit and adds four premium designs, custom colours, and the option to download the card as an image or a short video.",
    },
    related: ["eid-card-maker", "birthday-card-maker", "anniversary-card-maker"],
  },
  {
    slug: "ats-resume-checker",
    name: "ATS Resume Checker",
    tagline: "Check if your resume will pass ATS parsing — free.",
    description:
      "Free ATS resume checker. Upload your resume (PDF or Word) for an instant ATS-friendliness score with exact fixes — selectable text, columns, images, tables, sections, and contact info. Runs in your browser, nothing uploaded.",
    keywords: [
      "ats resume checker",
      "ats checker",
      "ats friendly resume checker",
      "resume format checker",
      "is my resume ats friendly",
      "ats scanner",
      "resume ats score",
    ],
    icon: FileCheck2Icon,
    intro:
      "Will an applicant tracking system (ATS) actually read your resume? Upload your PDF or Word file for an instant, deterministic check — is the text selectable, is the layout single-column, are there images or tables that break parsing, and are your contact details and sections detectable? You get a score plus the exact fixes to make. Everything runs in your browser; your resume is never uploaded.",
    steps: [
      "Upload your resume (PDF or Word .docx).",
      "We analyze the file for ATS parsing issues in your browser.",
      "Get an ATS score and the exact fixes to make.",
    ],
    faqs: [
      { q: "What is an ATS?", a: "An Applicant Tracking System is software employers use to scan and filter resumes before a human sees them. If it can't parse your resume, you can be rejected automatically." },
      { q: "Is my resume uploaded anywhere?", a: "No — the file is read and analyzed entirely in your browser. Nothing is sent to our servers." },
      { q: "Does this match keywords for a specific job?", a: "This tool checks whether an ATS can parse your resume's format. For keyword matching against a job description, use our AI Resume Reviewer." },
      { q: "Which files can I check?", a: "PDF and Word (.docx) resumes, plus plain text. Image files (JPG/PNG) always fail because an ATS can't read text from an image." },
    ],
    related: ["resume-summary-generator"],
  },
  {
    slug: "http-status-codes",
    name: "HTTP Status Codes",
    tagline: "Look up any HTTP status code and what it means.",
    description:
      "Free HTTP status code reference — search every code (200, 301, 404, 500…) by number, name, or meaning, grouped by class. Fast, no sign-up.",
    keywords: ["http status codes", "404 meaning", "301 vs 302", "500 error", "http response codes", "status code list"],
    icon: ServerIcon,
    intro:
      "A fast, searchable reference for HTTP status codes. Search by number, name, or meaning — or filter by class (1xx–5xx) — to quickly understand what a response code means, from 200 OK to 404 Not Found and 500 Internal Server Error.",
    steps: [
      "Search a code, name, or keyword (e.g. 404, redirect, timeout).",
      "Filter by class — 1xx, 2xx, 3xx, 4xx, or 5xx.",
      "Read the plain-English meaning of each code.",
    ],
    faqs: [
      { q: "What's the difference between 301 and 302?", a: "301 is a permanent redirect (update your links; it passes SEO value), while 302 is temporary (keep using the original URL)." },
      { q: "What does 404 mean?", a: "404 Not Found means the server couldn't find the requested resource — the URL may be wrong or the page removed." },
      { q: "What is a 500 error?", a: "500 Internal Server Error is a generic server-side failure — something went wrong on the server with no more specific message." },
      { q: "What are the HTTP status code classes?", a: "1xx informational, 2xx success, 3xx redirection, 4xx client errors, and 5xx server errors." },
    ],
    related: ["what-is-my-ip", "jwt-decoder", "json-formatter"],
  },
  {
    slug: "mock-data-generator",
    name: "Mock Data Generator",
    tagline: "Generate fake test data as JSON or CSV.",
    description:
      "Free mock data generator — create realistic fake names, emails, addresses, and more as JSON or CSV for testing and prototyping. Runs in your browser.",
    keywords: ["mock data generator", "fake data generator", "test data generator", "dummy data", "json test data", "csv test data"],
    icon: DatabaseIcon,
    intro:
      "Generate realistic fake data for testing, prototyping, and demos. Pick the fields you need — names, emails, phone numbers, addresses, dates, and more — choose how many rows, and export as JSON or CSV. Everything is generated in your browser.",
    steps: [
      "Pick the fields you want in each record.",
      "Set the number of rows and choose JSON or CSV.",
      "Generate, then copy or download the data.",
    ],
    faqs: [
      { q: "Is the data real?", a: "No — it's randomly generated fake data for testing. Any resemblance to real people is coincidental." },
      { q: "Can I export to CSV?", a: "Yes — switch the format to CSV for a spreadsheet-ready file, or use JSON for APIs and code." },
      { q: "Is anything uploaded?", a: "No — data is generated entirely in your browser and never sent to a server." },
      { q: "How many rows can I generate?", a: "Up to 200 rows at a time — generate again for more." },
    ],
    related: ["json-formatter", "json-to-csv", "uuid-generator"],
  },
  {
    slug: "user-agent-parser",
    name: "User Agent Parser",
    tagline: "See and decode any browser user-agent string.",
    description:
      "Free user-agent parser — see your own user agent and decode any UA string into browser, OS, device, and rendering engine. Runs in your browser.",
    keywords: ["user agent parser", "what is my user agent", "parse user agent", "user agent string", "my browser user agent", "ua parser"],
    icon: FingerprintIcon,
    intro:
      "See your own browser's user-agent string and decode any user agent into its parts — browser and version, operating system, rendering engine, and device type. Paste any UA string to parse it. Everything runs in your browser.",
    steps: [
      "Your user agent is shown and parsed automatically.",
      "Or paste any user-agent string to decode it.",
      "Read the browser, OS, engine, and device type.",
    ],
    faqs: [
      { q: "What is a user agent?", a: "A user-agent string is text your browser sends with every request, identifying the browser, version, operating system, and device." },
      { q: "What is my user agent?", a: "It's shown at the top of this tool — your browser's exact user-agent string, parsed into browser, OS, engine, and device." },
      { q: "Can user agents be faked?", a: "Yes — user-agent strings can be spoofed or changed, so treat parsed results as a best-effort guess." },
      { q: "Is my data sent anywhere?", a: "No — parsing happens entirely in your browser; nothing is uploaded." },
    ],
    related: ["what-is-my-ip", "http-status-codes"],
  },
  {
    slug: "ascii-table",
    name: "ASCII Table",
    tagline: "Full ASCII table — decimal, hex, binary, and characters.",
    description:
      "Free ASCII table — look up every character's decimal, hex, octal, and binary code, plus control-character names. Searchable, no sign-up.",
    keywords: ["ascii table", "ascii code", "ascii chart", "character codes", "ascii value", "ascii to text"],
    icon: TableIcon,
    intro:
      "A complete, searchable ASCII table. Look up any character's decimal, hexadecimal, octal, and binary value — including the names of control characters like tab, newline, and escape. Search by number, hex, character, or name.",
    steps: [
      "Search a decimal, hex, character, or name (e.g. 65, 41, A, tab).",
      "Read the character's decimal, hex, octal, and binary codes.",
      "Use it to debug encoding, escape sequences, or low-level data.",
    ],
    faqs: [
      { q: "What is the ASCII value of 'A'?", a: "Uppercase A is decimal 65 (hex 0x41). Lowercase a is 97 (0x61)." },
      { q: "What are control characters?", a: "Codes 0–31 and 127 are non-printing control characters — like tab (9), line feed (10), and carriage return (13) — used to control text flow, not display glyphs." },
      { q: "What's the difference between ASCII and Unicode?", a: "ASCII covers 128 characters (0–127). Unicode is a superset that covers virtually every character in every language; the first 128 Unicode code points match ASCII." },
    ],
    related: ["number-base-converter", "text-to-binary", "html-entities"],
  },
  {
    slug: "gitignore-generator",
    name: ".gitignore Generator",
    tagline: "Build a .gitignore for your languages and tools.",
    description:
      "Free .gitignore generator — pick your languages, frameworks, and editors (Node, Python, Next.js, macOS…) and get a ready-to-use .gitignore to copy or download.",
    keywords: ["gitignore generator", ".gitignore", "gitignore template", "gitignore file", "create gitignore"],
    icon: GitBranchIcon,
    intro:
      "Generate a clean .gitignore in seconds. Select the languages, frameworks, operating systems, and editors your project uses, and get a combined .gitignore ready to copy or download into your repo.",
    steps: [
      "Select your languages, frameworks, and tools.",
      "The .gitignore builds automatically as you pick.",
      "Copy it or download the file into your project root.",
    ],
    faqs: [
      { q: "What is a .gitignore file?", a: "It tells Git which files and folders to ignore — like node_modules, build output, and secrets — so they're never committed to your repository." },
      { q: "Where do I put the .gitignore?", a: "In the root of your Git repository. You can also add nested .gitignore files in subfolders." },
      { q: "Can I combine multiple templates?", a: "Yes — pick several (e.g. Node + Next.js + macOS) and they're merged into one file." },
    ],
    related: ["code-beautifier", "commit-message-generator", "json-formatter"],
  },
  {
    slug: "csv-to-json",
    name: "CSV to JSON",
    tagline: "Convert CSV to JSON in your browser.",
    description:
      "Free CSV to JSON converter — paste CSV and get clean JSON (array of objects, using the header row as keys). Handles quoted fields. Runs in your browser.",
    keywords: ["csv to json", "convert csv to json", "csv to json converter", "csv parser", "csv to array"],
    icon: BracesIcon,
    intro:
      "Convert CSV data into JSON instantly. Paste your CSV — with or without a header row — and get a clean JSON array of objects, ready to use in code or an API. Quoted fields and commas inside quotes are handled correctly. Everything runs in your browser.",
    steps: [
      "Paste your CSV data.",
      "Choose whether the first row is headers.",
      "Copy the JSON output.",
    ],
    faqs: [
      { q: "Does it handle quoted fields and commas?", a: "Yes — fields wrapped in quotes, escaped quotes, and commas or newlines inside quotes are parsed correctly." },
      { q: "Is my data uploaded?", a: "No — the conversion happens entirely in your browser; nothing is sent to a server." },
      { q: "What if my CSV has no header row?", a: "Turn off 'First row is headers' and you'll get a JSON array of arrays instead of objects." },
    ],
    related: ["json-to-csv", "json-formatter", "csv-to-xlsx"],
  },
  {
    slug: "url-parser",
    name: "URL Parser",
    tagline: "Break a URL into its parts and query params.",
    description:
      "Free URL parser — paste a URL to break it into protocol, host, port, path, query parameters, and hash. Runs entirely in your browser.",
    keywords: ["url parser", "parse url", "url components", "query string parser", "url breakdown", "url query parameters"],
    icon: LinkIcon,
    intro:
      "Paste any URL to see its parts laid out — protocol, host, port, path, query string, and hash — plus a table of every query parameter. Handy for debugging links, redirects, and API requests. Everything runs in your browser.",
    steps: [
      "Paste a URL.",
      "See it broken into protocol, host, path, query, and hash.",
      "Read each query parameter in the table below.",
    ],
    faqs: [
      { q: "What are query parameters?", a: "They're the key=value pairs after the ? in a URL (e.g. ?q=hello&lang=en), used to pass data to a page or API." },
      { q: "Does the URL need a protocol?", a: "Yes — include https:// (or another protocol) so the URL can be parsed. Bare domains like example.com won't parse on their own." },
      { q: "Is anything sent to a server?", a: "No — parsing happens entirely in your browser." },
    ],
    related: ["url-encoder", "utm-builder", "what-is-my-ip"],
  },
  {
    slug: "voice-recorder",
    name: "Voice Recorder",
    tagline: "Record audio from your mic and download it — free.",
    description:
      "Free online voice recorder — record audio from your microphone right in your browser, play it back, and download it. No sign-up, nothing uploaded.",
    keywords: ["voice recorder", "online voice recorder", "audio recorder", "record voice online", "mic recorder", "record audio"],
    icon: MicIcon,
    intro:
      "Record your voice or any audio straight from your browser. Hit record, speak, and stop — then play it back and download the file. It all happens on your device; nothing is uploaded to a server.",
    steps: [
      "Click Start recording and allow microphone access.",
      "Record your audio, then click Stop.",
      "Play it back and download the file.",
    ],
    faqs: [
      { q: "Is the recording uploaded anywhere?", a: "No — recording happens entirely in your browser and the audio never leaves your device." },
      { q: "What format is the download?", a: "A WebM/Opus audio file, which plays in modern browsers and most players. You can convert it with our audio converter if needed." },
      { q: "Why won't it record?", a: "You need to allow microphone permission in your browser, and the site must be on HTTPS (it is)." },
    ],
    related: ["speech-to-text", "audio-converter", "enhance-audio"],
  },
  {
    slug: "speech-to-text",
    privacyNote: "OhoTool never receives your audio. Transcription is done by your browser’s speech recognition; Chrome and Edge send the audio to Google’s or Microsoft’s speech service to transcribe it.",
    name: "Speech to Text",
    tagline: "Transcribe your voice to text as you speak — free.",
    description:
      "Free speech to text — transcribe your voice into text live using your browser's speech recognition, in multiple languages. No sign-up, nothing uploaded to us.",
    keywords: ["speech to text", "voice to text", "voice typing", "dictation online", "transcribe voice", "speech recognition"],
    icon: CaptionsIcon,
    intro:
      "Turn your speech into text instantly. Pick a language, start speaking, and watch your words appear — then copy or edit the transcript. It uses your browser's built-in speech recognition, so OhoTool never receives your audio; in Chrome and Edge, the browser sends it to Google's or Microsoft's speech service to transcribe it.",
    steps: [
      "Choose your language and click Start.",
      "Allow microphone access and start speaking.",
      "Copy or edit the transcribed text.",
    ],
    faqs: [
      { q: "Which browsers are supported?", a: "Speech recognition works best in Chrome and Edge (desktop and Android). Firefox and Safari have limited or no support." },
      { q: "Is my voice sent to your servers?", a: "No — transcription is handled by your browser, not by us. Be aware that Chrome and Edge transcribe by sending the audio to Google's or Microsoft's speech service." },
      { q: "What languages are supported?", a: "Several, including English, Urdu, Hindi, Arabic, Spanish, and French — pick one before you start." },
    ],
    related: ["voice-recorder", "text-to-speech", "word-counter"],
  },
  {
    slug: "signature-generator",
    name: "Signature Generator",
    tagline: "Draw your signature and download it as a PNG.",
    description:
      "Free online signature generator — draw your signature with a mouse or finger and download it as a transparent PNG for documents and emails. Nothing uploaded.",
    keywords: ["signature generator", "online signature", "draw signature", "signature maker", "create signature", "digital signature image"],
    icon: PenToolIcon,
    intro:
      "Create a handwritten signature in seconds. Draw with your mouse, trackpad, or finger, pick a pen color and size, and download a transparent PNG you can drop into documents, PDFs, or emails. It all happens in your browser.",
    steps: [
      "Draw your signature in the box.",
      "Adjust the pen color and size if you like.",
      "Download it as a transparent PNG.",
    ],
    faqs: [
      { q: "Is the signature transparent?", a: "Yes — it downloads as a PNG with a transparent background, so it sits cleanly on documents." },
      { q: "Is anything uploaded?", a: "No — your signature is drawn and exported entirely in your browser." },
      { q: "Can I use it to sign a PDF?", a: "Yes — download the PNG, then add it with our sign-PDF tool or any PDF editor." },
    ],
    related: ["sign-pdf", "crop-image", "add-text-to-image"],
  },
  {
    slug: "sales-tax-calculator",
    name: "Sales Tax Calculator",
    tagline: "Add or remove sales tax from any price.",
    description:
      "Free sales tax calculator — add sales tax to a price to get the total, or remove tax from a total to find the pre-tax price. Enter any tax rate. Runs in your browser.",
    keywords: [
      "sales tax calculator",
      "tax calculator",
      "add sales tax",
      "reverse sales tax calculator",
      "calculate sales tax",
      "price plus tax",
    ],
    icon: ReceiptIcon,
    intro:
      "Work out sales tax both ways. Enter a tax rate, then either add tax to a pre-tax price to see the tax and total, or remove tax from a tax-inclusive total to find the original price. Great for receipts, invoices, and quick checks — it all runs in your browser.",
    steps: [
      "Enter your sales tax rate as a percentage.",
      "Choose Add tax (from a pre-tax price) or Remove tax (from a total).",
      "Enter the amount and read the tax and result instantly.",
    ],
    faqs: [
      { q: "How do I add sales tax to a price?", a: "Multiply the price by the tax rate (as a decimal) to get the tax, then add it to the price. This tool does it for you — enter the price and rate under Add tax." },
      { q: "How do I remove sales tax from a total?", a: "Divide the tax-inclusive total by 1 plus the rate as a decimal (e.g. total ÷ 1.0825 for 8.25%). Use the Remove tax tab and it's calculated automatically." },
      { q: "Which tax rate should I use?", a: "Use your local combined rate (state plus any city or county tax). Rates vary by location, so check your area's current sales tax rate." },
      { q: "Is anything uploaded?", a: "No — the calculation runs entirely in your browser; nothing is sent anywhere." },
    ],
    related: ["discount-calculator", "percentage-calculator", "gst-vat-calculator"],
  },
  {
    slug: "average-calculator",
    name: "Average Calculator",
    tagline: "Find the mean, median, mode, and range of any numbers.",
    description:
      "Free average calculator — paste a list of numbers to get the mean (average), median, mode, range, sum, count, min, and max instantly. Runs in your browser.",
    keywords: [
      "average calculator",
      "mean median mode calculator",
      "mean calculator",
      "median calculator",
      "how to calculate average",
      "average of numbers",
    ],
    icon: SigmaIcon,
    intro:
      "Get every common average and summary statistic for a set of numbers at once. Paste or type your values — separated by commas, spaces, or new lines — and see the mean, median, mode, range, sum, count, minimum, and maximum. It all runs in your browser, so your data stays private.",
    steps: [
      "Enter your numbers, separated by commas, spaces, or new lines.",
      "The mean, median, mode, and range update instantly.",
      "Read the full breakdown, including sum, count, min, and max.",
    ],
    faqs: [
      { q: "What's the difference between mean, median, and mode?", a: "The mean is the sum divided by how many numbers there are (the everyday 'average'). The median is the middle value when sorted. The mode is the value that appears most often." },
      { q: "What if there's no repeating number?", a: "Then there's no mode — the tool shows 'None' when every value appears only once." },
      { q: "Can it be more than one mode?", a: "Yes — if several values tie for the most occurrences, all of them are shown." },
      { q: "Is my data uploaded?", a: "No — everything is calculated locally in your browser and nothing is sent to a server." },
    ],
    related: ["percentage-calculator", "gpa-calculator", "scientific-calculator"],
  },
  {
    slug: "webcam-test",
    name: "Webcam Test",
    tagline: "Check your camera works — right in your browser.",
    description:
      "Free online webcam test — instantly check that your camera works, see the live preview, and view its resolution. Private: your video never leaves your device.",
    keywords: [
      "webcam test",
      "camera test",
      "test my webcam",
      "check webcam",
      "online webcam test",
      "is my camera working",
    ],
    icon: VideoIcon,
    intro:
      "Quickly check that your webcam is working before a video call, interview, or recording. Click start, allow camera access, and you'll see a live preview plus your camera's name and resolution. Everything runs in your browser — your video is shown locally and never uploaded.",
    steps: [
      "Click Start camera and allow camera access when prompted.",
      "Check the live preview — you should see yourself.",
      "Review the detected camera name and resolution.",
    ],
    faqs: [
      { q: "Is my video recorded or uploaded?", a: "No — the preview runs entirely in your browser and nothing is recorded or sent to a server." },
      { q: "Why can't it see my camera?", a: "Make sure you allowed camera permission, that no other app (Zoom, Teams, etc.) is using the camera, and that you're on a secure (https) connection." },
      { q: "Can I test a specific camera?", a: "It uses your default camera. Switch your system's default camera, then reload and start again to test another one." },
    ],
    related: ["mic-test", "screen-recorder", "voice-recorder"],
  },
  {
    slug: "mic-test",
    name: "Mic Test",
    tagline: "Test your microphone with a live input meter.",
    description:
      "Free online mic test — check your microphone works with a live input-level meter. Speak and watch the bar move. Private: your audio never leaves your device.",
    keywords: [
      "mic test",
      "microphone test",
      "test my mic",
      "check microphone",
      "online mic test",
      "is my microphone working",
    ],
    icon: MicIcon,
    intro:
      "Check that your microphone works before a call, interview, or recording. Click start, allow mic access, and speak — the live level meter moves with your voice. If the bar stays flat, your mic isn't picking up sound. It all runs in your browser; your audio is never uploaded.",
    steps: [
      "Click Start microphone and allow mic access when prompted.",
      "Speak normally and watch the input-level meter.",
      "If the bar moves, your mic is working; if it's flat, check your device.",
    ],
    faqs: [
      { q: "Is my audio recorded or uploaded?", a: "No — the meter runs entirely in your browser and your audio is never recorded or sent anywhere." },
      { q: "The bar isn't moving — what's wrong?", a: "Check that you allowed mic permission, selected the right input in your system settings, and that no other app is using the microphone." },
      { q: "Which browsers are supported?", a: "All modern browsers (Chrome, Edge, Firefox, Safari) on a secure https connection support the microphone test." },
    ],
    related: ["webcam-test", "voice-recorder", "speech-to-text"],
  },
  {
    slug: "number-to-words",
    name: "Number to Words",
    tagline: "Convert numbers into words — and amounts into currency text.",
    description:
      "Free number to words converter — turn any number into written words, or an amount into currency words (dollars and cents) for cheques and invoices. Runs in your browser.",
    keywords: [
      "number to words",
      "number to words converter",
      "amount in words",
      "spell number",
      "numbers to text",
      "figures to words",
    ],
    icon: SpellCheckIcon,
    intro:
      "Convert any number into written words, or an amount into currency text like you'd write on a cheque. Type a number and get the words instantly — plus a dollars-and-cents version for invoices and legal documents. Everything runs in your browser.",
    steps: [
      "Type or paste a number (decimals and commas are fine).",
      "Choose Words or Currency (USD).",
      "Copy the written form with one click.",
    ],
    faqs: [
      { q: "How big a number can it convert?", a: "Up to the hundreds of trillions, including decimals. Very large numbers are capped for readability." },
      { q: "Can it write amounts for cheques?", a: "Yes — the Currency tab writes amounts as dollars and cents (e.g. 'One thousand two hundred thirty-four dollars and fifty-six cents')." },
      { q: "Is my input sent anywhere?", a: "No — the conversion happens entirely in your browser; nothing is uploaded." },
    ],
    related: ["percentage-calculator", "roman-numeral", "number-base-converter"],
  },
  {
    slug: "love-calculator",
    name: "Love Calculator",
    tagline: "Enter two names for a fun love-match score.",
    description:
      "Free love calculator — enter two names for a playful love-compatibility percentage and message. Just for fun, and it works entirely in your browser.",
    keywords: [
      "love calculator",
      "love test",
      "love compatibility",
      "name compatibility",
      "love percentage calculator",
      "crush calculator",
    ],
    icon: HeartIcon,
    intro:
      "A fun love calculator: enter two names and get a playful compatibility percentage with a little message. The result is the same every time for the same pair of names, so you can share it — but it's purely for fun, not a real prediction. It runs entirely in your browser.",
    steps: [
      "Enter your name and their name.",
      "Tap Calculate love.",
      "See your match percentage and message — then share it!",
    ],
    faqs: [
      { q: "Is the love calculator accurate?", a: "No — it's just for fun. The score is a playful calculation based on the letters in the two names, not a real measure of compatibility." },
      { q: "Why do I get the same result each time?", a: "The score is deterministic, so the same two names always give the same percentage — that's what makes it shareable." },
      { q: "Do you store the names I enter?", a: "No — everything runs in your browser and nothing is saved or uploaded." },
    ],
    related: ["spin-the-wheel", "coin-flip", "random-number-generator"],
  },
  {
    slug: "excel-formula-generator",
    name: "AI Excel Formula Generator",
    tagline: "Describe what you want — get the Excel or Sheets formula.",
    description:
      "Free AI Excel formula generator — describe what you need in plain English and get the correct Excel or Google Sheets formula, with an explanation. Free daily; Pro for unlimited.",
    keywords: [
      "excel formula generator",
      "ai excel formula",
      "google sheets formula generator",
      "formula generator",
      "excel formula from text",
      "how to write excel formula",
    ],
    icon: SheetIcon,
    intro:
      "Stop hunting through function docs. Describe what you want to calculate in plain English — like \"sum column B where column A is 'Paid'\" — and get the correct Excel or Google Sheets formula, plus a short explanation of how it works. Everyone gets free daily AI runs; Pro removes the cap.",
    steps: [
      "Describe what you want the formula to do.",
      "Pick Excel or Google Sheets.",
      "Copy the generated formula and paste it into your spreadsheet.",
    ],
    faqs: [
      { q: "Does it work for Google Sheets too?", a: "Yes — choose Google Sheets and it uses the right function names and syntax for Sheets." },
      { q: "Will the formula always be correct?", a: "It's highly accurate for common tasks, but always test on your own data — describe your columns and conditions clearly for the best result." },
      { q: "Is it free?", a: "You get a set number of free AI runs each day; go Pro for unlimited use." },
    ],
    related: ["sql-generator", "regex-generator", "csv-to-xlsx"],
    serverSide: true,
  },
  {
    slug: "blog-post-generator",
    name: "AI Blog Post Generator",
    tagline: "Turn a topic into a structured draft blog post.",
    description:
      "Free AI blog post generator — enter a topic and get a structured draft with a title, intro, subheadings, and conclusion. Free daily runs; Pro for unlimited long-form.",
    keywords: [
      "ai blog post generator",
      "blog post generator",
      "ai article writer",
      "blog writer ai",
      "write a blog post with ai",
      "content generator",
    ],
    icon: NewspaperIcon,
    intro:
      "Beat the blank page. Give the AI your topic (and any angle or key points) and get a structured first draft — title, introduction, subheadings, and a conclusion — that you can edit into your own voice. Great for outlines and drafts; always review and fact-check before publishing. Free daily runs; Pro removes the limit.",
    steps: [
      "Enter your topic and any key points or angle.",
      "Choose a tone and length.",
      "Generate, then edit the draft into your own voice.",
    ],
    faqs: [
      { q: "Should I publish the output as-is?", a: "Treat it as a first draft — edit for accuracy and voice, and verify any facts. AI drafts are a starting point, not a finished article." },
      { q: "Can it write long posts?", a: "Yes — choose the long option. Very long articles are best generated section by section for quality." },
      { q: "Is it free?", a: "You get a set number of free AI runs each day; go Pro for unlimited use." },
    ],
    related: ["headline-generator", "ai-paraphraser", "ai-summarizer", "faq-generator"],
    serverSide: true,
  },
  {
    slug: "linkedin-post-generator",
    name: "AI LinkedIn Post Generator",
    tagline: "Turn an idea into an engaging LinkedIn post.",
    description:
      "Free AI LinkedIn post generator — enter a topic and get an engaging post with a strong hook, scannable lines, and hashtags. Free daily runs; Pro for unlimited.",
    keywords: [
      "linkedin post generator",
      "ai linkedin post",
      "linkedin content generator",
      "linkedin caption generator",
      "write linkedin post ai",
      "linkedin post ideas",
    ],
    icon: Share2Icon,
    intro:
      "Post consistently without staring at a blank box. Describe your idea, experience, or announcement and get a ready-to-edit LinkedIn post — a scroll-stopping hook, short readable paragraphs, a call to action, and relevant hashtags. Free daily runs; Pro for unlimited.",
    steps: [
      "Describe your topic, story, or announcement.",
      "Pick a tone.",
      "Generate, tweak, and post.",
    ],
    faqs: [
      { q: "Will it sound like me?", a: "Give it your key points and pick a tone — then edit lightly so it keeps your voice. The more context you add, the more authentic it reads." },
      { q: "Does it add hashtags?", a: "Yes — it ends with a few relevant hashtags you can keep or swap." },
      { q: "Is it free?", a: "You get a set number of free AI runs each day; go Pro for unlimited use." },
    ],
    related: ["caption-generator", "bio-generator", "headline-generator", "hashtag-generator"],
    serverSide: true,
  },
  {
    slug: "story-generator",
    name: "AI Story Generator",
    tagline: "Turn a prompt into a short story in any genre.",
    description:
      "Free AI story generator — give a premise and get a short story in the genre you choose, with a beginning, middle, and end. Free daily runs; Pro for unlimited.",
    keywords: [
      "ai story generator",
      "story generator",
      "short story generator",
      "story writer ai",
      "story idea generator",
      "write a story with ai",
    ],
    icon: BookOpenIcon,
    intro:
      "Spark your imagination. Give the AI a premise, characters, or just a vibe, pick a genre and length, and get a complete short story with a beginning, middle, and end. Perfect for writing prompts, bedtime stories, and beating writer's block. Free daily runs; Pro removes the cap.",
    steps: [
      "Describe your premise, characters, or idea.",
      "Choose a genre and length.",
      "Generate your story — then continue or regenerate for a new take.",
    ],
    faqs: [
      { q: "Can I control the genre?", a: "Yes — pick from options like fantasy, sci-fi, mystery, romance, and more, and set the length." },
      { q: "Is the story original?", a: "Each story is generated fresh from your prompt. As with any AI writing, review it before publishing anywhere." },
      { q: "Is it free?", a: "You get a set number of free AI runs each day; go Pro for unlimited use." },
    ],
    related: ["ai-paraphraser", "headline-generator", "caption-generator"],
    serverSide: true,
  },
  {
    slug: "curl-to-code",
    name: "cURL to Code",
    tagline: "Convert a cURL command to JavaScript fetch or Python requests.",
    description:
      "Free cURL to code converter — paste a cURL command and get equivalent JavaScript (fetch) or Python (requests) code. Runs in your browser, nothing sent anywhere.",
    keywords: [
      "curl to code",
      "curl to fetch",
      "curl to javascript",
      "curl to python",
      "curl converter",
      "curl to requests",
    ],
    icon: TerminalIcon,
    intro:
      "Turn a cURL command into ready-to-run code. Paste any cURL request — with its method, headers, and body — and get the equivalent JavaScript fetch or Python requests snippet you can drop straight into your app. It's parsed entirely in your browser, so your URLs and tokens never leave your device.",
    steps: [
      "Paste your cURL command.",
      "Pick JavaScript (fetch) or Python (requests).",
      "Copy the generated code.",
    ],
    faqs: [
      { q: "Which cURL options are supported?", a: "The common ones: the URL, -X/--request (method), -H/--header, and -d/--data (and its variants). Uncommon flags are ignored so the core request still converts correctly." },
      { q: "Is my command sent to a server?", a: "No — parsing and code generation happen entirely in your browser, so your API URLs and tokens stay on your device." },
      { q: "Can it convert to other languages?", a: "Right now it outputs JavaScript (fetch) and Python (requests) — the two most requested. More languages may be added." },
    ],
    related: ["json-formatter", "url-parser", "jwt-decoder"],
  },
  {
    slug: "json-to-schema",
    name: "JSON to JSON Schema",
    tagline: "Generate a JSON Schema from an example JSON object.",
    description:
      "Free JSON to JSON Schema generator — paste example JSON and get a draft-07 JSON Schema with types and required fields. Runs in your browser, nothing uploaded.",
    keywords: [
      "json to json schema",
      "json schema generator",
      "generate json schema",
      "json schema from json",
      "json schema draft-07",
      "infer json schema",
    ],
    icon: BracesIcon,
    intro:
      "Generate a JSON Schema from a sample of your data. Paste an example JSON object and get a draft-07 schema with inferred types (string, integer, number, boolean, array, object) and required fields — ready to use for validation in your API or config. Everything runs in your browser.",
    steps: [
      "Paste an example JSON object or array.",
      "The JSON Schema is generated instantly.",
      "Copy the schema into your project.",
    ],
    faqs: [
      { q: "Which JSON Schema version does it output?", a: "Draft-07, the most widely supported version across validation libraries." },
      { q: "Are all fields marked required?", a: "Yes — from a single example, every present key is treated as required. Edit the generated 'required' array to make fields optional." },
      { q: "Is my data uploaded?", a: "No — the schema is generated entirely in your browser; nothing is sent to a server." },
    ],
    related: ["json-formatter", "json-to-typescript", "mock-data-generator"],
  },
  {
    slug: "px-rem-converter",
    name: "PX to REM Converter",
    tagline: "Convert between px, rem, and em for CSS.",
    description:
      "Free PX to REM converter — convert pixels to rem and em (and back) for any root font size. Instant, accurate CSS sizing, right in your browser.",
    keywords: [
      "px to rem",
      "px to rem converter",
      "rem to px",
      "px to em",
      "pixel to rem",
      "css unit converter",
    ],
    icon: RulerIcon,
    intro:
      "Convert CSS sizes between pixels, rem, and em instantly. Set your root font size (16px by default), then convert px to rem and em, or rem back to px — handy for building responsive, accessible layouts that scale with the user's font settings. It all runs in your browser.",
    steps: [
      "Set your root font size (usually 16px).",
      "Enter a value in pixels or rem.",
      "Read the converted rem, em, and px values.",
    ],
    faqs: [
      { q: "What is the difference between rem and em?", a: "rem is relative to the root (html) font size, so it's predictable across your whole page. em is relative to the parent element's font size, so it can compound when nested. For consistent spacing, rem is usually preferred." },
      { q: "Why convert px to rem?", a: "Using rem lets your layout scale with the user's browser font-size setting, which is better for accessibility and responsive design than fixed pixels." },
      { q: "What root font size should I use?", a: "16px is the browser default and the safest choice. Change it here only if you've set a different font-size on your html element." },
    ],
    related: ["css-gradient-generator", "color-converter", "aspect-ratio-calculator"],
  },
  {
    slug: "robots-txt-generator",
    name: "robots.txt Generator",
    tagline: "Create a robots.txt file for your website.",
    description:
      "Free robots.txt generator — build a valid robots.txt with allow/disallow rules, crawl-delay, and a sitemap line. Copy it straight into your site's root.",
    keywords: [
      "robots.txt generator",
      "create robots.txt",
      "robots txt",
      "robots.txt file",
      "generate robots.txt",
      "robots.txt example",
    ],
    icon: BotIcon,
    intro:
      "Generate a correct robots.txt for your website in seconds. Choose whether to allow all crawlers or block the whole site, list the paths you want to keep out of search, add an optional crawl-delay, and include your sitemap URL. Copy the result into a robots.txt file at your site's root.",
    steps: [
      "Choose your crawler policy and add any paths to disallow.",
      "Add your sitemap URL (recommended).",
      "Copy the generated robots.txt into your site's root.",
    ],
    faqs: [
      { q: "What is a robots.txt file?", a: "It's a text file at your site's root (yoursite.com/robots.txt) that tells search-engine crawlers which pages or folders they may or may not request. It guides crawling — it is not a security or privacy control." },
      { q: "Where do I put robots.txt?", a: "In the root of your domain, so it's reachable at https://yoursite.com/robots.txt. It won't work in a subfolder." },
      { q: "Does Disallow hide a page from Google?", a: "Not reliably — Disallow asks crawlers not to fetch a page, but a blocked URL can still be indexed if linked elsewhere. To keep a page out of results, use a noindex meta tag or header instead." },
      { q: "Should I add my sitemap?", a: "Yes — adding a Sitemap: line helps search engines discover all your pages, which is good for indexing." },
    ],
    related: ["meta-tag-generator", "utm-builder", "favicon-generator"],
  },
  {
    slug: "json-toml",
    name: "JSON to TOML",
    tagline: "Convert between JSON and TOML both ways.",
    description:
      "Free JSON to TOML converter — convert JSON to TOML and TOML to JSON in your browser. Great for Cargo, pyproject.toml, and config files. Nothing uploaded.",
    keywords: [
      "json to toml",
      "toml to json",
      "json toml converter",
      "convert toml",
      "toml converter",
      "toml online",
    ],
    icon: FileCogIcon,
    intro:
      "Convert configuration data between JSON and TOML in both directions. Paste JSON to get clean TOML (the format used by Cargo, pyproject.toml, and many modern tools), or paste TOML to get JSON. Everything runs in your browser, so your config never leaves your device.",
    steps: [
      "Choose a direction — JSON → TOML or TOML → JSON.",
      "Paste your data on the left.",
      "Copy the converted result on the right.",
    ],
    faqs: [
      { q: "What is TOML?", a: "TOML (Tom's Obvious, Minimal Language) is a human-friendly configuration format designed to be easy to read and unambiguous. It's used by Rust's Cargo, Python's pyproject.toml, and many other tools." },
      { q: "Why won't my JSON convert to TOML?", a: "TOML requires a top-level object (a table). If your JSON is an array or a single value, wrap it in an object first — for example { \"items\": [...] }." },
      { q: "Is my data uploaded?", a: "No — the conversion runs entirely in your browser; nothing is sent to a server." },
    ],
    related: ["json-yaml", "json-formatter", "json-xml"],
  },
  {
    slug: "ad-copy-generator",
    name: "AI Ad Copy Generator",
    tagline: "Write high-converting ad copy for Google, Facebook & more.",
    description:
      "Free AI ad copy generator — describe your product and get high-converting ad headlines and descriptions for Google, Facebook, Instagram, or LinkedIn. Free daily; Pro unlimited.",
    keywords: [
      "ad copy generator",
      "ai ad copy",
      "google ads copy generator",
      "facebook ad copy",
      "ad headline generator",
      "advertising copy",
    ],
    icon: MegaphoneIcon,
    intro:
      "Turn a product description into ad copy that converts. Tell the AI what you're advertising and the platform, and get several headline-and-description variations tuned to that channel — ready to test in your campaigns. Everyone gets free daily runs; Pro removes the cap.",
    steps: [
      "Describe your product or service and the offer.",
      "Pick the platform (Google, Facebook, Instagram, LinkedIn) and tone.",
      "Generate variations and A/B test the best ones.",
    ],
    faqs: [
      { q: "Which platforms are supported?", a: "Google, Facebook, Instagram, and LinkedIn — each gets copy suited to that channel's style and typical length." },
      { q: "Should I edit the copy?", a: "Yes — treat it as strong first drafts. Review claims, add your specifics, and A/B test variations for the best results." },
      { q: "Is it free?", a: "You get a set number of free AI runs each day; go Pro for unlimited use." },
    ],
    related: ["headline-generator", "product-description-generator", "meta-description-generator"],
    serverSide: true,
  },
  {
    slug: "youtube-title-generator",
    name: "AI YouTube Title & Description Generator",
    tagline: "Get click-worthy titles, a description, and tags for your video.",
    description:
      "Free AI YouTube generator — enter your video topic and get catchy titles, a full description, and relevant tags. Free daily runs; Pro for unlimited.",
    keywords: [
      "youtube title generator",
      "youtube description generator",
      "ai youtube title",
      "youtube tags generator",
      "youtube seo",
      "video title generator",
    ],
    icon: PlayCircleIcon,
    intro:
      "Get more clicks on your videos. Describe your video and the AI writes several click-worthy (but honest) titles, a structured description with a hook and call to action, and a set of relevant tags — everything you need to publish and rank. Free daily runs; Pro unlimited.",
    steps: [
      "Describe your video topic and angle.",
      "Generate titles, a description, and tags.",
      "Pick your favorite title and paste the rest into YouTube.",
    ],
    faqs: [
      { q: "Does it write the description and tags too?", a: "Yes — you get 5 titles, a full description with a call to action, and 10–15 tags, all at once." },
      { q: "Will the titles be clickbait?", a: "No — it aims for compelling but honest titles that match your content, which perform better long-term." },
      { q: "Is it free?", a: "You get a set number of free AI runs each day; go Pro for unlimited use." },
    ],
    related: ["headline-generator", "hashtag-generator", "caption-generator"],
    serverSide: true,
  },
  {
    slug: "meta-description-generator",
    name: "AI Meta Description Generator",
    tagline: "Write SEO meta descriptions that get clicks.",
    description:
      "Free AI meta description generator — enter your page topic and get compelling, under-155-character meta descriptions that include your keyword and drive clicks. Free daily; Pro unlimited.",
    keywords: [
      "meta description generator",
      "ai meta description",
      "seo meta description",
      "meta description writer",
      "meta description length",
      "serp description",
    ],
    icon: TagIcon,
    intro:
      "Write meta descriptions that earn clicks from search results. Describe your page and the AI generates several options — each under 155 characters, keyword-aware, and written to entice searchers. Free daily runs; Pro removes the limit.",
    steps: [
      "Describe your page's topic or paste its content.",
      "Generate 3 meta-description options.",
      "Copy the best one into your page's <meta name=\"description\">.",
    ],
    faqs: [
      { q: "How long should a meta description be?", a: "Around 150–155 characters so it isn't truncated in search results. Each option here is written to fit." },
      { q: "Does it help SEO?", a: "Meta descriptions don't directly change rankings, but a compelling one improves click-through rate, which matters." },
      { q: "Is it free?", a: "You get a set number of free AI runs each day; go Pro for unlimited use." },
    ],
    related: ["meta-tag-generator", "headline-generator", "faq-generator"],
    serverSide: true,
  },
  {
    slug: "review-response-generator",
    name: "AI Review Response Generator",
    tagline: "Reply to customer reviews professionally in seconds.",
    description:
      "Free AI review response generator — paste a customer review and get a professional, empathetic reply for Google, Yelp, or anywhere. Free daily runs; Pro for unlimited.",
    keywords: [
      "review response generator",
      "ai review reply",
      "respond to google reviews",
      "customer review response",
      "reply to reviews",
      "review reply template",
    ],
    icon: MessageSquareIcon,
    intro:
      "Respond to every review without spending your evening writing replies. Paste a customer's review — positive or negative — and the AI writes a warm, professional response that addresses their specific points. For complaints it apologizes and offers to make it right, never defensive. Free daily runs; Pro unlimited.",
    steps: [
      "Paste the customer's review (and your business name if you like).",
      "Pick a tone.",
      "Generate a reply, tweak it, and post it.",
    ],
    faqs: [
      { q: "Does it handle negative reviews?", a: "Yes — for complaints it writes a sincere, non-defensive apology that acknowledges the issue and offers to fix it, which is exactly what future customers want to see." },
      { q: "Will it invent details?", a: "No — it responds only to what's in the review and any info you add, so it won't promise refunds or policies you didn't mention." },
      { q: "Is it free?", a: "You get a set number of free AI runs each day; go Pro for unlimited use." },
    ],
    related: ["ai-email-writer", "faq-generator", "caption-generator"],
    serverSide: true,
  },
  {
    slug: "cold-email-generator",
    name: "AI Cold Email Generator",
    tagline: "Write cold outreach emails that get replies.",
    description:
      "Free AI cold email generator — describe your product and prospect and get a personalized cold outreach email with a subject line and clear call to action. Free daily; Pro unlimited.",
    keywords: [
      "cold email generator",
      "ai cold email",
      "cold outreach email",
      "sales email generator",
      "cold email template",
      "b2b email writer",
    ],
    icon: MailIcon,
    intro:
      "Write cold emails that actually get opened and answered. Describe what you're offering and who you're reaching, and the AI writes a personalized email with a specific subject line, a value proposition tied to the prospect's needs, and a low-friction call to action — no spammy hype. Free daily runs; Pro removes the cap.",
    steps: [
      "Describe your product/service and the prospect.",
      "Pick a tone and length.",
      "Generate, personalize the details, and send.",
    ],
    faqs: [
      { q: "Will it sound spammy?", a: "No — it avoids hype and false urgency and focuses on a clear, relevant value proposition, which is what gets replies." },
      { q: "Can I set the length?", a: "Yes — choose short for a punchy first-touch email or longer when you need more context." },
      { q: "Is it free?", a: "You get a set number of free AI runs each day; go Pro for unlimited use." },
    ],
    related: ["ai-email-writer", "cover-letter-generator", "product-description-generator"],
    serverSide: true,
  },
  {
    slug: "christmas-card-maker",
    name: "Christmas Card Maker",
    tagline: "Create an animated Christmas card and share the link — free.",
    description:
      "Free animated Christmas card maker — personalize a name, message, photo and theme, then share a link that opens as a full-screen Merry Christmas card with snow and hanging baubles. No sign-up.",
    keywords: [
      "christmas card maker",
      "merry christmas card",
      "christmas card",
      "christmas ecard",
      "animated christmas card",
      "christmas greeting card",
    ],
    icon: TreePineIcon,
    intro:
      "Send a festive animated Christmas card in seconds. Add a name, a Christmas message, a photo, and pick a theme — then share the link on WhatsApp or anywhere. It opens as a full-screen animated card with twinkling snow and hanging baubles. Free, works on any device, and no sign-up needed.",
    steps: [
      "Type the recipient's name and your Christmas message.",
      "Pick a theme — add a photo and music if you like.",
      "Copy the share link and send it — it opens as a full-screen animated Christmas card.",
    ],
    faqs: [
      { q: "Is the Christmas card free?", a: "Yes — completely free with no sign-up. Personalize it and share the link as many times as you like." },
      { q: "How do I send it?", a: "Copy the link and send it on WhatsApp, SMS, or social media. Anyone who opens it sees the full animated card — no app or account needed." },
      { q: "Can I add our photo and music?", a: "Yes — add a photo and turn on music, and they play when the card is opened." },
      { q: "Can I add event details?", a: "Yes — add a date, time, and venue and the card shows an 'Event details' button with Add-to-Calendar and map links — great for Christmas parties." },
    ],
    updated: "2026-11-30",
    explainer: {
      heading: "What can you put on an animated Christmas card?",
      body: "A Christmas card here is a link that opens as a full-screen animated page, which means it arrives instantly and costs nothing to send however many people are on your list. You write up to 400 characters, pick from four designs and nine colour themes, and the default pairs deep red and green with falling snow and hanging baubles. A photo can be added and is cropped and resized inside your browser before it is saved with the card. The optional tune plays Deck the Halls, synthesized in the browser rather than streamed. If you are hosting rather than just greeting, add a date, time, venue, and address, and the card grows a Details button with an Add to Google Calendar link and a map, which turns the same card into a Christmas party invitation. Pro adds two premium designs, custom colours, watermark removal, and image or video download.",
    },
    related: ["new-year-card-maker", "eid-card-maker", "diwali-card-maker", "birthday-card-maker"],
  },
  {
    slug: "new-year-card-maker",
    name: "New Year Card Maker",
    tagline: "Create an animated Happy New Year card and share the link — free.",
    description:
      "Free animated New Year card maker — personalize a name, message, photo and theme, then share a link that opens as a full-screen Happy New Year card with fireworks. No sign-up.",
    keywords: [
      "new year card maker",
      "happy new year card",
      "new year card",
      "new year ecard",
      "animated new year card",
      "new year greeting card",
    ],
    icon: PartyPopperIcon,
    intro:
      "Ring in the new year with an animated card. Add a name, a New Year message, a photo, and pick a theme — then share the link on WhatsApp or anywhere. It opens as a full-screen animated card with fireworks and confetti. Free, works on any device, and no sign-up needed.",
    steps: [
      "Type the recipient's name and your New Year message.",
      "Pick a theme — add a photo and music if you like.",
      "Copy the share link and send it — it opens as a full-screen animated New Year card.",
    ],
    faqs: [
      { q: "Is the New Year card free?", a: "Yes — completely free with no sign-up. Personalize it and share the link as many times as you like." },
      { q: "How do I send it?", a: "Copy the link and send it on WhatsApp, SMS, or social media. Anyone who opens it sees the full animated card — no app or account needed." },
      { q: "Can I add our photo and music?", a: "Yes — add a photo and turn on music, and they play when the card is opened." },
      { q: "Can I invite people to a party?", a: "Yes — add event details (date, time, venue) and turn on RSVPs, and guests can reply right on the card." },
    ],
    updated: "2026-11-30",
    explainer: {
      heading: "How do you send New Year wishes or a party invitation as a link?",
      body: "A New Year card here is a full-screen animated page delivered as a link, which suits a moment when everyone is messaging at once and nobody wants to download anything. You write up to 400 characters, choose from four designs and nine colour themes, and the default sets fireworks and confetti against a midnight palette. A photo can be added and is cropped and resized inside your browser. The optional tune plays Auld Lang Syne, synthesized in the browser. If you are throwing a party rather than only sending wishes, add the date, time, venue, and address to get a Details button with an Add to Google Calendar link and a map, and switch on Collect RSVPs so guests reply on the card itself and you are emailed each response. The headcount is free; the full guest list with CSV export is Pro.",
    },
    related: ["christmas-card-maker", "eid-card-maker", "diwali-card-maker", "birthday-card-maker"],
  },
  {
    slug: "valentine-card-maker",
    name: "Valentine's Card Maker",
    tagline: "Create an animated Valentine's card and share the link — free.",
    description:
      "Free animated Valentine's Day card maker — personalize a name, message, photo and theme, then share a link that opens as a full-screen romantic card with floating hearts. No sign-up.",
    keywords: [
      "valentine card maker",
      "valentines day card",
      "valentine card",
      "romantic card maker",
      "animated valentine card",
      "valentine ecard",
    ],
    icon: HeartIcon,
    intro:
      "Send a heartfelt animated Valentine's card in seconds. Add a name, your message, a photo, and pick a theme — then share the link on WhatsApp or anywhere. It opens as a full-screen animated card with floating hearts. Free, works on any device, and no sign-up needed.",
    steps: [
      "Type their name and your Valentine's message.",
      "Pick a theme — add a photo and music if you like.",
      "Copy the share link and send it — it opens as a full-screen animated card.",
    ],
    faqs: [
      { q: "Is the Valentine's card free?", a: "Yes — completely free with no sign-up. Personalize it and share the link as many times as you like." },
      { q: "How do I send it?", a: "Copy the link and send it on WhatsApp, SMS, or social media — it opens as a full-screen animated card, no app needed." },
      { q: "Can I add a photo?", a: "Yes — add a photo and turn on music, and they play when the card is opened." },
    ],
    updated: "2026-11-30",
    explainer: {
      heading: "What makes a digital Valentine's card different from a paper one?",
      body: "A Valentine's card here is a link rather than an object, so it arrives the moment you send it, wherever the person already is, and it can carry things paper cannot: movement, a photo, and words you can rewrite until they are right. You write up to 400 characters, then choose from nine designs and nine colour themes; the default is a rose palette with floating hearts drifting up the screen. Any photo you add is cropped and resized inside your browser, and the card is saved on OhoTool when you share it so the link works. The optional tune plays Pachelbel's Canon in D, synthesized in the browser. Sending costs nothing and there is no limit on how many you make. Pro adds six premium designs, custom colours, removal of the small OhoTool credit, and the ability to download the card as an image or a short video.",
    },
    related: ["anniversary-card-maker", "birthday-card-maker", "wedding-invitation-maker"],
  },
  {
    slug: "baby-shower-invitation-maker",
    name: "Baby Shower Invitation Maker",
    tagline: "Create an animated baby shower invitation and share the link — free.",
    description:
      "Free animated baby shower invitation maker — add names, message, event details and theme, collect RSVPs, and share a link that opens as a full-screen animated invitation. No sign-up.",
    keywords: [
      "baby shower invitation maker",
      "baby shower invitation",
      "baby shower invite",
      "online baby shower invitation",
      "digital baby shower invite",
      "baby shower ecard",
    ],
    icon: BabyIcon,
    intro:
      "Invite everyone to your baby shower with a sweet animated invitation. Add the parents-to-be, your message, the date and venue, and pick a theme — then share the link. Turn on RSVPs to see who's coming right in your dashboard. Free, works on any device, no sign-up.",
    steps: [
      "Enter the parents-to-be and your message, plus the date and venue.",
      "Turn on Collect RSVPs and save your card.",
      "Share the link — guests RSVP on the card and you track replies in your dashboard.",
    ],
    faqs: [
      { q: "Can guests RSVP?", a: "Yes — turn on Collect RSVPs, save the card, and share the link. Guests reply on the card and you see the guest list in your dashboard (full list on Pro)." },
      { q: "Can I add the date and venue?", a: "Yes — add event details and the invitation shows an 'Event details' button with Add-to-Calendar and map links." },
      { q: "Is it free?", a: "Yes — creating and sharing is free. Pro unlocks the full guest list, no watermark, custom colors, and downloads." },
    ],
    updated: "2026-09-22",
    explainer: {
      heading: "How does a digital baby shower invitation work, and can guests reply?",
      body: "A baby shower invitation here is a link you send on WhatsApp or by email rather than a card you print and post. You enter the parents-to-be, write up to 400 characters, and choose from five playful designs and nine colour themes; the default is a soft ocean palette with confetti. Unusually among the card makers, every design here is free, with none reserved for Pro. Add the date, time, venue, and address and guests get a Details button with an Add to Google Calendar link and a map to the address. Switch on Collect RSVPs and save the invitation to your account, which is what activates replies, and guests respond on the invitation itself with their name, whether they are coming, how many people they are bringing, and a message. You are emailed each reply. The running headcount is free; the full guest list with CSV export is Pro.",
    },
    related: ["birthday-card-maker", "wedding-invitation-maker", "engagement-invitation-maker"],
  },
  {
    slug: "graduation-card-maker",
    name: "Graduation Card Maker",
    tagline: "Create an animated graduation card and share the link — free.",
    description:
      "Free animated graduation card maker — personalize the graduate's name, message, photo and theme, then share a link that opens as a full-screen congratulations card. No sign-up.",
    keywords: [
      "graduation card maker",
      "graduation card",
      "congratulations graduation card",
      "graduation ecard",
      "animated graduation card",
      "grad card maker",
    ],
    icon: GraduationCapIcon,
    intro:
      "Congratulate a graduate with an animated card. Add their name, your message, a photo, and pick a theme — then share the link on WhatsApp or anywhere. It opens as a full-screen animated congratulations card. Free, works on any device, no sign-up.",
    steps: [
      "Type the graduate's name and your congratulations message.",
      "Pick a theme — add a photo and music if you like.",
      "Copy the share link and send it — it opens as a full-screen animated card.",
    ],
    faqs: [
      { q: "Is the graduation card free?", a: "Yes — completely free with no sign-up. Personalize it and share the link as many times as you like." },
      { q: "How do I send it?", a: "Copy the link and send it on WhatsApp, SMS, or social media — it opens as a full-screen animated card." },
      { q: "Can I add a photo?", a: "Yes — add the graduate's photo and turn on music; both play when the card is opened." },
    ],
    updated: "2026-11-30",
    explainer: {
      heading: "What goes on an animated graduation card?",
      body: "A graduation card here is a full-screen animated page sent as a link, which makes it easy to get a whole family or a group of coursemates to sign off on one message quickly. You enter the graduate's name, write up to 400 characters, and choose from seven designs and nine colour themes; the default is a dark, elegant treatment with confetti, which suits the occasion better than the brighter birthday styles. A photo of the graduate can be added and is cropped and resized inside your browser. The optional tune plays Elgar's Pomp and Circumstance, the traditional processional, synthesized in the browser rather than streamed. Creating and sharing are free and unlimited. Pro adds five premium designs, custom colours, removal of the small OhoTool credit, and the option to download the finished card as an image or a short video to keep.",
    },
    related: ["birthday-card-maker", "anniversary-card-maker", "new-year-card-maker"],
  },
  {
    slug: "save-the-date-maker",
    name: "Save the Date Maker",
    tagline: "Create an animated save-the-date and share the link — free.",
    description:
      "Free animated save-the-date maker — add the couple's names, wedding date and venue, collect RSVPs, and share a link that opens as a full-screen animated save-the-date. No sign-up.",
    keywords: [
      "save the date maker",
      "save the date",
      "digital save the date",
      "online save the date",
      "save the date card",
      "wedding save the date",
    ],
    icon: CalendarClockIcon,
    intro:
      "Announce your wedding date in style with an animated save-the-date. Add the couple's names, the date and venue, and pick a theme — then share the link. Turn on RSVPs to start tracking who's coming right away. Free, works on any device, no sign-up.",
    steps: [
      "Enter the couple's names, the date, and the venue.",
      "Turn on Collect RSVPs and save your card.",
      "Share the link — guests can add it to their calendar and RSVP.",
    ],
    faqs: [
      { q: "Can guests add it to their calendar?", a: "Yes — with a date set, the card shows an 'Add to calendar' button (Google Calendar) plus a map link." },
      { q: "Can I collect RSVPs?", a: "Yes — turn on Collect RSVPs, save, and share. Guests reply on the card and you track them in your dashboard (full list on Pro)." },
      { q: "Is it free?", a: "Yes — free to create and share. Pro unlocks the full guest list, no watermark, custom colors, and downloads." },
    ],
    updated: "2026-09-22",
    explainer: {
      heading: "What is a save-the-date, and when should you send one?",
      body: "A save-the-date is a short early announcement that tells guests your wedding date so they can hold it, sent long before the formal invitation with the full details. The usual guidance is six to eight months ahead, or closer to a year if people will need to travel or book time off. This one is a link rather than a printed card, so it costs nothing to send and reaches everyone the same day. You enter the couple's names, write up to 400 characters, and choose from thirteen designs and nine colour themes. Add the date and the card shows an Add to Google Calendar button, which is the whole point of a save-the-date, plus a map link if you name the venue. You can switch on RSVPs to start tracking numbers early, once the card is saved to an account. The headcount is free; the full guest list is Pro.",
    },
    related: ["wedding-invitation-maker", "engagement-invitation-maker", "anniversary-card-maker"],
  },
  {
    slug: "event-programme-maker",
    name: "Event Programme Maker",
    tagline: "Make a printable programme or order of proceedings in minutes.",
    description:
      "Free event programme maker. Build a printable programme, agenda or order of proceedings for a school function, prize giving, wedding, Nikah, conference or service — pick a style and download a PDF. No sign-up.",
    keywords: [
      "programme template", "event program template", "order of proceedings template", "school function programme",
      "prize giving programme", "wedding programme template", "agenda template", "order of service template",
    ],
    icon: ListOrderedIcon,
    updated: "2026-10-28",
    intro:
      "Make the printed programme people hold at a school function, prize giving, wedding or conference. Start from a preset — the school one already lists religious observances, the national and school anthems, the welcome address, the chief guest and the vote of thanks — then rename, reorder or add items, choose a style, and download an A4 or A5 PDF ready to print. Leave the date or venue empty and it prints as a dotted line to fill in by hand.",
    steps: [
      "Pick a preset: school function, prize giving, wedding, Nikah, conference or service.",
      "Edit the event name and the items — reorder with the arrows, add times or speaker names.",
      "Choose a style, colour and paper size, add your logo, then download the PDF or print.",
    ],
    faqs: [
      { q: "Can I write it in Sinhala, Tamil, Urdu or another language?", a: "Yes. The PDF is captured from what your browser shows, so any script your device can display prints exactly as you see it in the preview." },
      { q: "Is anything uploaded?", a: "No. The programme, including your logo, is built and turned into a PDF inside your browser. Nothing is sent to a server or saved." },
      { q: "How do I leave blanks to fill in by hand?", a: "Leave the date, time, venue or organiser field empty and it prints as a dotted line, like a traditional programme sheet." },
      { q: "Will a long programme fit on one page?", a: "The layout tightens automatically for longer lists. For a very long programme, choose A4 rather than A5, or turn off item numbers." },
    ],
    related: ["invoice-generator", "countdown-to-date", "wedding-invitation-maker"],
  },
];

export const extraSlugs: string[] = extraTools.map((t) => t.slug);
