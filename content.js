// Public configuration. Leave unverified links empty. No secrets belong here.
const site = {
  version:"Alpha v0.1.6.2", trailer:"media/Web.mp4", poster:"media/Poster.webp",
  contact:"cozynetcafe.support@gmail.com",
  socials: {Facebook:"", YouTube:"", "Google Play":""},
  // Newest first. Set available last, after the checks in RELEASE.md.
  releases:[
  {
  "version": "Alpha v0.1.6.2",
  "code": 176,
  "channel": "Alpha",
  "date": "2026-12-30",
  "android": "7.0",
  "apk": "https://github.com/jancalebcortwar-ops/cozynet-cafe-releases/releases/download/tester-176/CozyNet-Open-Alpha-176.apk",
  "bytes": 59819558,
  "sha256": "69e60d26caa8fca808d06342767b0f4c9d1da75a45667539e15ae9cca995b00a",
  "changes": [
    "Start with ₱10,000 and two PCs. Eligible existing cafés can claim a one-time ₱5,000 Early Supporter Reward. Reopen it from Daily Rewards.",
    "Checkout opens automatically when the next customer arrives. You still accept each payment. Customer details and tender stay together, rental extensions have their own panel, and change buttons are larger.",
    "Try Daily and Weekly Claim All, Shop Alerts, smart camera focus and the Last Saved indicator. Look for clearer dialogue, TIME OUT timers and tutorial guidance.",
    "Optional problem reports stay on your device until you share them. Monitor meshes use less memory."
  ],
  "issues": [
    "Samsung Galaxy S8 on Android 9 may close unexpectedly. This issue remains open.",
    "Back up after claiming your reward. Restoring older cloud snapshots can roll back your balance. Duplicate claims cannot be fully prevented across offline devices.",
    "If a cloud backup conflicts, refresh and compare both saves before retrying. Never clear app data to resolve a conflict."
  ],
  "build": "Public",
  "signatureVerified": true,
  "approved": true,
  "available": true
},
  {
    "version": "Alpha v0.1.6.1",
    "code": 173,
    "channel": "Alpha",
    "date": "2026-12-29",
    "android": "7.0",
    "apk": "https://github.com/jancalebcortwar-ops/cozynet-cafe-releases/releases/download/tester-173/CozyNet-Tester-173.apk",
    "bytes": 59798939,
    "sha256": "ca35f4a42389ba0046e71f27d1a6b0c377c1f33fb37775f8c84c3e3b2c4be73a",
    "changes": [
      "Play offline with local saves.",
      "Use optional Google sign-in to back up and restore your café."
    ],
    "issues": [
      "Android 7.0 or later on ARM.",
      "Use the Download Center for updates.",
      "Cloud capacity is limited. If a simultaneous backup fails, refresh and compare progress before retrying.",
      "First-time sign-in and Cloud Save for external players are still being verified. If access fails, keep playing locally and report it. Do not clear app data."
    ],
    "build": "Tester",
    "signatureVerified": true,
    "approved": true,
    "available": true
  }
],
  shots:[
    "Two starter PCs, ready for the morning rush","Ribbon cutting in Sunbeam Village",
    "A peso payment at the cashier","Customers settling in for a rental",
    "More desks in an expanded shop","Meet the team and check their shifts",
    "Business credit at Sunbeam Village Bank","A customer at the document machines",
    "Umbrellas on the sidewalk","Late rentals under warm shop lights",
    "Sunset on the shopping street","A walk past the café"
  ],
  features:[
    ["Manage your computer café",3,"Start a rental, watch the timer and collect exact payment for extra time. Count change in pesos at the till or tap the card reader."],
    ["Build and expand",5,"Buy equipment, rotate furniture and upgrade PCs. Open up a new wing to fit more stations without blocking the queue."],
    ["Hire your team",6,"Bring in cashiers, janitors, technicians, managers and computer attendants for document jobs. Help staff gain experience and plan for payday."],
    ["Grow your business",8,"Keep paper and toner stocked for printing, Xerox copies and scans. Track permits, read financial reports and check your credit score before taking a bank loan."],
    ["A living neighborhood",9,"Celebrate your Grand Opening, get to know regulars and watch chibi neighbors pass by with umbrellas. At dusk, streetlights glow outside the café."]
  ],
  roadmap:[
    ["0.1.6.1","From Startup to Empire","Completed"],
    ["0.1.7","Advanced PC Management"],["0.1.8","Multi-Floor and Elevator System"],
    ["0.1.9","CozyMart Supermarket"],["0.2.0","VIP and Premium Gaming"],
    ["0.2.1","Esports Tournaments"],["0.2.2","Advanced Business and Staff Management"],
    ["0.2.3","Seasonal Events and Shop Pets"],["0.2.4","Major Performance Optimization"],
    ["0.2.5","Marketing and Competition"],["0.2.6","Multiple Branches and Headquarters"]
  ],
  history:[
    ["0.1.6.2", "Build 176 · More room for a third PC", "Start with ₱10,000 and two PCs. Eligible existing cafés can claim a one-time ₱5,000 Early Supporter Reward. Reopen it from Daily Rewards.", "Checkout opens automatically when the next customer arrives. You still accept each payment. Customer details and tender stay together, rental extensions have their own panel, and change buttons are larger.", "Try Daily and Weekly Claim All, Shop Alerts, smart camera focus and the Last Saved indicator. Look for clearer dialogue, TIME OUT timers and tutorial guidance.", "Optional problem reports stay on your device until you share them. Monitor meshes use less memory.", "Samsung Galaxy S8 on Android 9 may close unexpectedly. This issue remains open.", "Back up after claiming your reward. Restoring older cloud snapshots can roll back your balance. Duplicate claims cannot be fully prevented across offline devices."],
    ["0.1.6.1","From Startup to Empire","A guided opening takes you through registration, safety checks and the ribbon cutting. A two-week planner, neighborhood newspaper and bank help you plan ahead.","The latest refinements include exact rental extensions, a compact EXP meter and automatic shop lights."],
    ["0.1.6","Living Community","Returning guests, service medals and neighborhood reputation make visits matter beyond a single day.","Added a business diary, mailbox, daily and weekly goals, and illustrated upgrades."],
    ["0.1.5","Living Business, Printing Services & Expansion","Added document services, supplies and more room to grow.","Later improvements in this series brought staff routines, larger touch controls, individual machine upgrades and manual end-of-day settlement."],
    ["0.1.4","Employee Management & Automation","Introduced hiring and automated café tasks.","Updates in this series added staff routines, hands-on checkout and weekly payroll."],
    ["0.1.3","Cozy Experience & Visual Polish","Introduced the animated storefront, guest profiles and Taglish dialogue.","Added long-press furniture moves, the view behind the register and a closing receipt."],
    ["0.1.2","Living Shop & Freedom","Widened the starter floor while keeping two working PCs.","Added finer placement controls, a wider camera overview and new wall details."],
    ["0.1.1","Business & Daily Operations","Introduced two working PCs, preparation time and manual opening and closing.","Added customer queues, peso payments, rental timers and extensions."],
    ["0.1","Visual Foundation","The first 3D shop introduced customers and the rental loop.","Touch controls and local shop name and fabric preferences established the basics."]
  ],
  posts:[
    {"title": "Build 176 is here", "shot": 1, "intro": "You asked for a more affordable third PC. After permits and safety equipment, a new café can buy a starter bundle and still have ₱4,000 left.", "body": ["Start with ₱10,000 and two PCs. Eligible existing cafés can claim a one-time ₱5,000 Early Supporter Reward. Reopen it from Daily Rewards.", "Checkout opens automatically when the next customer arrives. You still accept each payment. Customer details and tender stay together, rental extensions have their own panel, and change buttons are larger.", "Try Daily and Weekly Claim All, Shop Alerts, smart camera focus and the Last Saved indicator. Look for clearer dialogue, TIME OUT timers and tutorial guidance.", "Optional problem reports stay on your device until you share them. Monitor meshes use less memory.", "Samsung Galaxy S8 on Android 9 may close unexpectedly. This issue remains open."]},
    {title:"Welcome to CozyNet Cafe",shot:12,intro:"A little computer shop finds a home in Sunbeam Village.",body:[
      "A pink car passes the window. A neighbor stops outside. Inside, two empty chairs are waiting for the first customers of the day. This is where your café begins.",
      "We wanted the routine of running a Filipino neighborhood computer shop to feel familiar. You’ll hear requests in Taglish, count change in pesos and learn which regulars keep coming back.",
      "Pick a name for the sign, arrange the desks and decide when to open. The first goal is simple. Help one customer get settled at a PC."]},
    {title:"From Two Computers to a Growing Business",shot:5,intro:"One extra desk can change how you run the whole floor.",body:[
      "Early on, the walk from the cashier to a PC is short. Add another station and there’s a new question. Can the next person get to a seat while someone else waits at the counter?",
      "Smart Placement checks access as you arrange the shop. You can compare spots, turn equipment and move existing furniture. Upgrades let you improve the PCs you already own.",
      "Printing brings a different rhythm. Machines need supplies and customers need help collecting documents. Hiring an attendant can give you more time at the till."]},
    {title:"Alpha v0.1.6.1 Development Milestone",shot:2,intro:"The journey from registration to opening day has passed owner testing on Android.",body:[
      "The latest stable alpha begins before the first rental. Choose a name, complete the paperwork and install safety equipment. An inspector visits the shop before you cut the ribbon.",
      "Android playtesting led to small changes that matter during a shift. Pending extensions sit above Cashier, the experience bar takes less space and the interior stays bright after sunset.",
      "The build is now frozen for critical fixes. Build 173 is the first Open Alpha release. Use the Download Center for updates."]},
    {title:"Official Cinematic Trailer Reveal",shot:11,intro:"Explore a day in the village in our 82-second announcement trailer.",body:[
      "The opening shot follows the street toward the café sign. Then we move behind the till, across a growing floor of busy computers and back outside as umbrellas appear.",
      "We captured the game in Godot using staged sessions and camera moves created for the trailer. Some shots hide the interface. Others show the actual controls for checkout, placement and banking.",
      "The original instrumental score follows the pace of a shift. Listen for the ribbon snip and the cash drawer before the streetlights come on." ]},
    {title:"Preparing for Alpha Testing",shot:1,intro:"What we hope to learn when Android testing opens.",body:[
      "A shop that feels spacious on one phone can be hard to navigate on another. We want to know whether the timer is easy to read, the drawer is comfortable to tap and the busiest scenes run smoothly.",
      "When reporting a problem, include the game version, your phone model and the steps leading up to a problem. A short account of what you expected and what happened helps us reproduce it.",
      "Open Alpha will welcome Android players without a waiting list. Watch the Download Center for the approved build."]}
  ],
  faq:[
    ["What is CozyNet Cafe?","A cozy computer café management game set in the Filipino-inspired neighborhood of Sunbeam Village."],
    ["Is the game available now?","Check the Download Center. Only use the APK when the official download button is active."],
    ["Can I play offline?","The current alpha supports offline gameplay and local saves. Google sign-in and cloud backups require internet access."],
    ["Which platforms are planned?","Android is the announced platform. No other platform has been confirmed."],
    ["How can I join alpha testing?","No invitation or sign-up list is required. Check the Download Center for availability."],
    ["Can I suggest a feature?","Yes. Email a suggestion from the Feedback Center and describe how the change would help you."],
    ["Will the game receive updates?","Further updates are planned. The roadmap lists ideas under consideration without release dates."],
    ["Can I expand my computer shop?","Yes. The current alpha supports shop expansion, more stations and upgraded equipment."],
    ["Can I hire employees?","Yes. Cashiers, computer attendants, janitors, technicians and managers can help run your shop."],
    ["Will there be more floors and businesses?","Elevators, additional floors and other business types are planned. They are not in the current alpha."]
  ]
}
