import { createClient } from '@supabase/supabase-js'

export interface BlogPost {
  slug: string
  title: string
  excerpt: string
  publishedAt: string
  updatedAt: string
  author: string
  readTime: string
  category: 'Energy Saving' | 'Tariff Guides' | 'Sub-metering' | 'Product Updates'
  tags: string[]
  coverImage?: string
  content: string
  scannerGuide?: boolean
  seoTitle?: string
  seoDescription?: string
  faqs?: { question: string; answer: string }[]
  status?: 'draft' | 'in_review' | 'published'
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'how-to-take-electric-meter-photo-for-scanner',
    title: 'How to Take a Clear Electric Meter Photo for an Online Scanner',
    excerpt: 'Get a usable kWh reading from your phone photo. Learn how to avoid glare, pick the right display and check the digits before saving.',
    publishedAt: '2027-01-01',
    updatedAt: '2027-01-01',
    author: 'Read Meter Energy Team',
    readTime: '3 min read',
    category: 'Product Updates',
    tags: ['meter scanner online', 'electric meter scanner', 'meter photo reading'],
    scannerGuide: true,
    status: 'published',
    content: `
A clear photo makes an online meter scanner easier to use. If your first scan returns the wrong number, start by checking which screen you photographed and whether every digit is visible.

## Wait for the kWh screen

Digital meters can cycle through several screens. Take your photo while the display shows the cumulative kWh register you want to record. If your meter has separate import, export or time-of-use registers, check the labels against your bill or meter manual before choosing a screen. A photo of the wrong register can produce a perfectly legible but irrelevant number.

## Fill the frame with the display

Hold the phone close enough for the digits to look sharp, while keeping all digits and the kWh label in view. Tap the display area on your phone screen to focus. Keep the meter closed and photograph it from a safe, accessible position.

If the meter cover reflects the sky or a light, turn off the flash and move slightly to one side until the reflection clears the digits. If the display switches too quickly, take two photos on separate cycles and keep the sharper one. Open the photo before scanning and zoom in to make sure the first and last digits are visible.

## Check the scanner result against the photo

Open the digital meter scanner below, then take a photo or choose one from your phone. Compare the detected number with the image before you use it. For example, if the photo reads 054128.6 kWh and your provider asks for whole units, the reading is 54128 kWh. If the provider's form asks for leading zeros or has its own decimal rules, follow that form.

A faint segment can turn an 8 into a 0. If one digit looks doubtful, take another photo or enter the visible reading manually. Keep the original photo and note when you took it if you plan to compare it with a bill later.
    `,
    faqs: [
      {
        question: 'Why does my electric meter scanner show a different number?',
        answer: 'Check for glare, blur, a clipped digit or a different screen on the meter. Compare the result with the photo and correct it before recording the reading.',
      },
      {
        question: 'Can I use an electric meter photo I already took?',
        answer: 'Yes. Choose the photo from your device and confirm that it shows the right register. Record the date the photo was taken if the reading is for your history.',
      },
    ],
  },
  {
    slug: 'check-electricity-meter-reading-against-bill',
    title: 'How to Check Your Electricity Meter Reading Against Your Bill',
    excerpt: 'Match the meter, register and reading dates on your bill, then calculate the kWh used and see when a difference is expected.',
    publishedAt: '2027-01-01',
    updatedAt: '2027-01-01',
    author: 'Read Meter Energy Team',
    readTime: '3 min read',
    category: 'Energy Saving',
    tags: ['online meter reading', 'meter reading check online', 'digital meter reading'],
    scannerGuide: true,
    status: 'published',
    content: `
To check an electricity meter reading online, start with your bill and a dated photo of the meter. You need the reading dates as well as the numbers. Today's meter display can be higher than the closing reading on a bill simply because you've used electricity since the billing period ended.

## Match the meter and register

Compare the serial number shown on the meter with the meter number on the bill. The serial number identifies the device. The kWh figure is the reading. If the bill lists separate peak and off-peak or import and export readings, compare each line with the matching register. Don't subtract one register from another to estimate consumption.

## Calculate the units for the billing period

Find the previous and current readings on the same bill line, then subtract the previous reading from the current reading. For example, if a single-rate meter went from 12,480 kWh to 12,653 kWh, the difference is 173 kWh. If your bill shows a meter multiplier, check whether the billed usage already includes it before applying it yourself.

Suppose you take a photo five days after the bill's current reading date and see 12,681 kWh. The extra 28 kWh is the difference since the bill's closing reading. To check the closing figure directly, compare it with a photo or reading recorded on that date.

## Check whether the bill used an estimated reading

Look for an estimated or actual reading label near the figures. If an estimated closing reading is higher than a later confirmed reading on the same meter and register, check the dates and keep the dated photo. Ask your electricity provider how to submit the reading or request a correction. If the meter was replaced during the period, check the closing and opening readings for each meter separately.

Use the digital meter scanner below to read the kWh digits from your photo, then double-check the result. Send any official reading or billing correction through your electricity provider's own channel.
    `,
    faqs: [
      {
        question: 'Why is my meter reading higher than the number on my electricity bill?',
        answer: 'The bill may show an earlier date. If you are comparing the same meter and register, the difference can reflect electricity used after the billing period closed.',
      },
      {
        question: 'Can I work out electricity units from just one meter reading?',
        answer: 'A cumulative reading alone does not show usage for a period. You need a previous and current reading for the same register, with dates for both.',
      },
    ],
  },
  {
    slug: 'how-to-read-analog-dial-digital-electric-meters-kwh-guide',
    title: 'How to Read Analog Dial & Digital Electric Meters (kWh): Complete 2026 Guide',
    excerpt:
      'Learn how to read analog clock dials and digital electric meters accurately. Master the counter-clockwise dial rule, calculate kWh usage, and eliminate billing errors.',
    publishedAt: '2026-10-21',
    updatedAt: '2026-10-21',
    author: 'Read Meter Global Energy Team',
    readTime: '6 min read',
    category: 'Tariff Guides',
    tags: [
      'Electric Meter',
      'Analog Dial',
      'Digital Meter',
      'kWh Calculation',
      'Utility Bill Guide',
      'Read Meter App',
    ],
    content: `
## How to Read Analog Dial & Digital Electric Meters (kWh): Step-by-Step Guide

Whether you are a tenant checking your utility split, a homeowner auditing your energy bill, or a landlord tracking consumption, knowing how to accurately read your electric meter is the first step toward cutting utility costs.

Yet, utility meters—especially traditional mechanical dial registers—confuse millions of people worldwide. Adjacent dials spin in opposite directions, and a single misread digit can lead to inflated estimated bills or disputes.

In this practical guide, we break down how to read both **digital LCD displays** and **analog clock dials** with 100% accuracy, how to calculate your kWh usage, and how to verify your utility bill.

---

## 1. How to Read a Digital Electric Meter

Digital electric meters (electronic LCD or smart meters) are straightforward, but a few display quirks often trip up consumers.

### Step 1: Identify the Active kWh Screen
Most digital meters cycle through various diagnostic displays (date, time, peak demand, voltage). Watch the screen until you see **kWh** (kilowatt-hours). On many digital meters, this is denoted as Code **01**, **02**, or **03**.

### Step 2: Read from Left to Right
Write down the numbers displayed from left to right. Include any leading zeros if required by your utility provider.

### Step 3: Ignore Numbers After the Decimal Point
- Most residential bills charge only on whole kilowatt-hours.
- If your meter displays a decimal point (e.g., **54128.6**), **record only 54128**. The number after the decimal (often bordered in red or smaller) measures tenths of a unit.

---

## 2. How to Read an Analog Dial Electric Meter (The Clock-Face Rule)

Analog meters typically feature 4, 5, or 6 small dials resembling clock faces. Reading them accurately requires knowing three fundamental rules:

- **Dial 1 (Far Left):** 0 to 9 ➔ **Clockwise**
- **Dial 2:** 9 to 0 ➔ **Counter-Clockwise**
- **Dial 3:** 0 to 9 ➔ **Clockwise**
- **Dial 4:** 9 to 0 ➔ **Counter-Clockwise**
- **Dial 5 (Far Right):** 0 to 9 ➔ **Clockwise**

### Rule #1: Watch the Rotation Direction
Notice that adjacent dials rotate in opposite directions. The first dial turns clockwise, the second counter-clockwise, the third clockwise, and so forth. Always check the direction of the numbers (0 through 9) on each individual dial before reading.

### Rule #2: Always Record the Lower Number
If the hand is between two numbers, **always record the lower number**:
- If the hand sits between 4 and 5, write down **4**.
- **Special Case (Between 9 and 0):** The 0 represents 10. Therefore, 9 is the lower number—always record **9**.

### Rule #3: The "Neighbor Dial" Verification Rule
What if the pointer appears to sit directly on a number (for instance, exactly on 7)? Look at the dial immediately to its right:
- If the dial to the right has passed 0 (e.g., pointing at 1 or 2), the hand has reached 7. Record **7**.
- If the dial to the right has *not* yet passed 0 (e.g., pointing at 8 or 9), the hand hasn't reached 7 yet. Record **6**.

### Worked Example:
- **Dial 1 (Clockwise):** Between 4 and 5 ➔ **4**
- **Dial 2 (Counter-Clockwise):** Directly on 8, but Dial 3 is at 9 (has not passed 0) ➔ **7**
- **Dial 3 (Clockwise):** Between 2 and 3 ➔ **2**
- **Dial 4 (Counter-Clockwise):** Between 9 and 0 ➔ **9**
- **Dial 5 (Clockwise):** Between 1 and 2 ➔ **1**
- **Final Accurate Reading:** **47,291 kWh**

---

## 3. How to Calculate Your Power Consumption & Cost

A single meter reading tells you cumulative usage since the meter was installed. To calculate your bill for a specific period:

1. **Take Two Readings:** Record your meter reading today (e.g., Start of Month = 47,291 kWh) and another reading at the end of the period (e.g., End of Month = 47,741 kWh).
2. **Subtract Previous from Current:** Units Consumed = 47,741 - 47,291 = **450 kWh**
3. **Multiply by Your Tariff Rate:** If your electricity rate is **$0.18 per kWh**: Cost = 450 × $0.18 = **$81.00** (plus local fixed utility fees and taxes).

---

## 4. Skip the Manual Math: Instant Camera OCR Tracking

Reading multi-dial analog meters and calculating differences every month is error-prone.

With **Read Meter** ([readmeter.online](https://www.readmeter.online)), you can simply point your smartphone camera at any digital or analog utility meter. The built-in computer vision OCR automatically detects the dials or digital segments, records the exact reading, and computes your running daily and monthly usage without requiring app store downloads.

---

## Summary & Key Takeaways

Reading your electric meter takes less than two minutes once you understand the alternating clockwise and counter-clockwise dial rotation. Consistently logging readings at the start and end of your billing cycle gives you an indisputable record against estimated bills and ensures transparent sub-meter sharing.
    `,
    faqs: [
      {
        question: 'Why does my utility bill differ from my meter reading?',
        answer:
          'Utilities often use estimated readings when physical meter readers cannot access your property. Taking your own timestamped photo reading lets you dispute inaccurate estimates with customer support.',
      },
      {
        question: 'Do analog dial meters have decimals?',
        answer:
          'Generally, no. Most residential dial meters display whole kWh units only. If your meter has a 6th dial marked 1/10, ignore it when submitting your standard reading.',
      },
    ],
  },
  {
    slug: 'october-2026-electricity-bill-saving-hacks-pakistan',
    title: 'October 2026 Bijli Ka Bill Kam Karne Ke 5 Tareeqay: Protected Slab Aur Fuel Adjustment Se Bachao',
    excerpt:
      'October ke billing cycle mein K-Electric aur WAPDA consumers ke liye 200 units protected slab bachane ke 5 ahem tareeqay. Monthly bill mein Rs 4,500+ ki direct bachat karein.',
    publishedAt: '2026-10-13',
    updatedAt: '2026-10-13',
    author: 'Read Meter Energy Team',
    readTime: '5 min read',
    category: 'Energy Saving',
    tags: [
      'October Bill 2026',
      'Protected Slab',
      'Electricity Bill Saving',
      'K-Electric Hacks',
      'Fuel Price Adjustment',
      'Read Meter App',
    ],
    content: `
## October 2026 Mein Bijli Ka Bill Kam Rakhne Ki Practical Hikmat-e-Amli

October ka maheena Pakistani consumers ke liye sab se critical hota hai kyunke mausam mein halki thandak aane lagti hai aur agar thori si samajhdari se bijli ka istemal kiya jaye to poora ghar ba-asaani **200 units ke protected subsidized slab** ke andar aa sakta hai.

Agar aap October ke billing cycle mein 200 units se neechay rehte hain to aap ka mahana bill taqreeban **Rs 2,800 se Rs 3,500** ke darmiyan aayega, jabke sirf 1 unit cross karte hi yahi bill **Rs 8,200 se Rs 9,500+** tak chala jata hai!

---

### 1. Inverter AC Ka Mode Shift: 24°C Se 27°C Par Muntaqil Karein

October ki raaton mein ambient temperature 28°C–30°C ke darmiyan hota hai:
- AC ko **27°C ya 28°C + Eco Mode** par chalayein sath low ceiling fan on karein.
- Is setting par 1.5 ton inverter AC sirf **0.3 se 0.4 units/hour** khinchta hai.
- Raat ko **3 se 4 ghante ka sleep timer** lagayein. Subah 3 baje ke baad AC khud band ho jaye ga aur kamra subah tak thanda rahe ga.
- **Mahana Bachat:** 70–90 units (Rs 3,000+ ki bachat).

---

### 2. Pani Ki Motor Ka Schedule Strict Karein

Tanki ka overflow har mahine 15–25 units be-faida zaya karta hai:
- Motor ko din mein sirf **1 martaba dopahar ke waqt** chalayein jab voltage stable hon.
- Motor chalate waqt timer ya alarm lagayein taake tanki bharte hi band ho jaye.
- Purani 1 HP copper rewound motor agar ziada ampere le rahi hai to uski capacitor servicing karwayein.

---

### 3. Off-Peak Timings Ka Faida Uthayein

Summer peak hours abhi bhi **6:30 PM se 10:30 PM** hain:
- In 4 ghanton mein **Istri (Iron), Washing Machine, Water Dispenser compressor, aur Microwave** hargiz na chalayein.
- Istri aur dhulai hamesha weekend par subah 9:00 AM se 12:00 PM ke darmiyan karein jab grid normal off-peak rate par hota hai.

---

### 4. Standby \"Vampire Power\" Khatam Karein

Pakistan mein aksar gharon mein WiFi router ke ilawa TV sets, set-top boxes, microwave display, aur cell phone chargers 24 ghante switch mein lagay rehte hain:
- Yeh standby load har mahine **8 se 14 units** chori karta hai.
- Raat ko sotay waqt non-essential switch boards off karne ki aadat banayein.

---

### 5. Rozana Subah Read Meter Se Reading Log Karein

Month-end par bill dekh kar sadma lagnay se behtar hai ke rozana subah gate ke bahar meter dial ki reading check karein:
1. **[Read Meter Online App](https://www.readmeter.online)** open karein.
2. Apna current 4–7 digit reading enter karein ya mobile camera se photo scan karein.
3. System aap ko foran bata de ga ke **200 units safe slab mein kitne units baaqi hain** aur aglay dinon ka **daily safe burn rate** kitna hona chahiye.
    `,
    faqs: [
      {
        question: 'October mein AC kitne ghante chalana safe hai?',
        answer:
          'Agar AC 26°C ya 27°C par eco-mode mein chalaya jaye to rozana 4 se 5 ghante chalane par bhi monthly total 200 units ke andar rehna ba-asaani mumkin hai.',
      },
      {
        question: 'Read Meter app se bill ka andaza kaise lagaya jata hai?',
        answer:
          'Read Meter aap ki current reading aur cycle start date ke hisab se daily average calculate karta hai aur NEPRA ke official tariffs ke mutabiq month-end projected bill aur slab status dikhata hai.',
      },
    ],
  },
  {
    slug: 'nepra-200-units-protected-slab-6-month-rule-pakistan',
    title: 'NEPRA 200 Units Protected Slab Rule 2026: 1 Extra Unit Par Rs 4,000+ Ka Nuqsan Kyun?',
    excerpt:
      'Complete breakdown of NEPRA 200-unit protected slab rules in Pakistan. Learn how crossing 200 units (even 201 units) strips your protected status for 6 consecutive months and triggers massive electricity bills.',
    publishedAt: '2026-10-06',
    updatedAt: '2026-10-06',
    author: 'Read Meter Energy Team',
    readTime: '6 min read',
    category: 'Tariff Guides',
    tags: [
      'NEPRA Protected Slab',
      '200 Units Rule',
      'Electricity Bill Pakistan',
      'K-Electric',
      'LESCO',
      'Unprotected Slab',
      '6 Month Penalty',
    ],
    content: `
## 200 Units Protected Slab Kia Hai Aur Is Ka 6-Month Rule Kaise Kaam Karta Hai?

Pakistan mein bijli ke barhte hue charges ke baad har gharelu sarif (domestic consumer) ke liye sab se ahem cheez **Protected vs Unprotected Slab** ka farq samajhna hai. NEPRA ke official tariff ke tehat agar aap ka bijli ka istemal **200 units** tak rehta hai to aap ko subsidized / protected rate milta hai. Lekin agar aap ne ghalti se bhi **201 units** kar diye, to na sirf us maheene ka bill doguna hoga balke aap **aglay 6 maheenon ke liye protected category se bahar** nikaal diye jayenge!

---

### 1. Protected vs Unprotected Bill: Real Comparison (199 vs 201 Units)

Aksar sarfeen sochte hain ke "Sirf 1 ya 2 units barhne se kitna farq parh jayega?" Yeh table dekhein aur farq khud samajhein:

| Metric | 199 Units (Protected Category) | 201 Units (Unprotected Category) |
| :--- | :--- | :--- |
| **Base Tariff Rate** | ~Rs 14.50 – Rs 16.00 per unit | **~Rs 38.50 – Rs 42.00 per unit** |
| **Protected Subsidy** | ✅ Active (Govt. Relief Included) | ❌ Cancelled (Zero Subsidy) |
| **Taxes, FPA & Surcharges** | Kam tax ratio | **18% GST + High FPA + Debt Surcharge** |
| **Total Estimated Bill** | **~Rs 3,100 – Rs 3,500** | **~Rs 8,200 – Rs 9,000** |
| **Farq (Difference)** | — | **+Rs 5,000+ Ka Direct Jhatka! ⚡** |

Sirf **2 extra units** ki qeemat Rs 5,000 se ziada parhti hai kyunke aap ka poora billing slab shift ho jata hai.

---

### 2. The Dangerous "6-Month Consecutive Rule" (6 Maheenay Ki Saza)

NEPRA aur DISCOs (K-Electric, LESCO, IESCO, FESCO, MEPCO, HESCO) ka qanoon bohot sakht hai:

> ⚠️ **The 6-Month Rule:** Kisi bhi consumer ko **Protected Category** mein shamil hone ke liye pichlay **musalsal 6 maheenon** tak har maheene 200 ya us se kam units consume karne hote hain.

Agar aap ne kisi aik maheene bhi **201 units** touch kar liye:
1. Aap foran **Unprotected (Non-Protected)** category mein convert ho jayenge.
2. Aglay maheene agar aap ne sirf **150 units** bhi istemal kiye, tab bhi aap ko sasta protected rate **nahi milega** balke unprotected rate par bill aayega.
3. Dobara protected status haasil karne ke liye aap ko lagataar 6 maheenay 200 se kam units maintain karne parhein ge.
4. **Kul Nuqsan:** 6 maheenon mein aap ki jeb se **Rs 25,000 se Rs 35,000 tak izafi raqam** nikal jati hai!

---

### 3. Protected Slab Bachane Ke 4 Sunheri Qawaneen (Smart Tips)

Ghar mein thori si ehtiyat se aap asaani se 200 units ke andar reh sakte hain:

1. **Inverter AC Ka Istemal 26°C Par Karein:** AC ko 26°C par chalayein aur sath mein pankha low speed par chalayein. Is se AC compressor kam bijli khinchta hai.
2. **Pani Ki Motor (Water Pump) Timing:** Tanki bharne ke liye motor subah ya dopahar ko chalayein jab voltage stable hon, aur tanki bharte hi band karein (overflow band karein).
3. **Standby Power Kill Karein:** TV, Microwave, aur Mobile Chargers ko switch se band karein. Standby load maheene mein 10–15 be-faida units zaya karta hai.
4. **Rozana Meter Reading Scan Karein:** Month-end par bill dekh kar rone ke bajaye daily **Read Meter Web App** se apne meter dial ki tasweer lein. Read Meter aap ko real-time batata hai ke aap ke kitne units baaqi hain aur safe slab limit kitni door hai.

---

### 4. Read Meter Calculator Se Apna Slab Check Karein

Aap hamari website par mojood **[Protected Slab Calculator](/protected-slab-calculator)** istemal kar ke check kar sakte hain ke aap ke mojooda units ke mutabiq aap ka agla bill kitna aayega aur slab break hone mein kitne units baaqi hain.
    `,
    faqs: [
      {
        question: 'Agar aik maheene 201 units aayein to kia aglay maheene rate ziada aayega?',
        answer:
          'Jee haan, NEPRA ke 6-month rule ke mutabiq agar aik maheene bhi 200 units cross ho jayein to aglay 6 maheenon tak unprotected higher tariff rate lagta hai.',
      },
      {
        question: 'Protected slab ka rate kitna hota hai?',
        answer:
          'Protected slab (0-200 units) ka base tariff taqreeban Rs 14 se Rs 16 per unit hota hai jabke unprotected category mein rate Rs 38 se Rs 42+ per unit tak pohanch jata hai.',
      },
      {
        question: 'Read Meter app se slab break hone se kaise bacha ja sakta hai?',
        answer:
          'Read Meter app par rozana camera se meter dial scan karne se aap ko daily unit consumption aur projected month-end bill ka andaza rehta hai, jisse aap 200 units cross hone se pehle hi heavy appliances control kar sakte hain.',
      },
    ],
  },
  {
    slug: 'inverter-ac-electricity-units-consumption-pakistan',
    title: 'Inverter AC vs Non-Inverter: 1.5 Ton Real Units Consumption & Slabs Impact 2026',
    excerpt:
      'Discover how many electricity units a 1.5-ton DC inverter AC consumes per hour in Pakistan summer and how temperature settings (24°C vs 26°C) protect your 200-unit slab.',
    publishedAt: '2026-10-05',
    updatedAt: '2026-10-05',
    author: 'Read Meter Energy Team',
    readTime: '5 min read',
    category: 'Energy Saving',
    tags: ['Inverter AC', 'Electricity Units', 'Slab Protection', 'K-Electric', 'LESCO', 'Energy Saving'],
    content: `
## Inverter AC Kitni Bijli Khata Hai? (Real Data & Calculation)

Garmiyon mein bijli ke bill barhne ki sab se barhi wajah Air Conditioners (AC) hote hain. Pakistan mein ziadatar gharon mein **1.5 Ton DC Inverter AC** istemal hota hai. Lekin kia aap ko pata hai ke inverter AC har ghante kitne units leta hai aur yeh aap ke monthly slab ko kaise mutasir karta hai?

---

### 1. Inverter AC vs Non-Inverter (Hourly Consumption Comparison)

| AC Type | Initial Starting Load | Steady Running Load (After 1 Hr) | Daily Consumption (8 Hours @ 26°C) |
| :--- | :--- | :--- | :--- |
| **1.5 Ton DC Inverter (T3 Compressor)** | 1,400W – 1,800W (1.5 units/hr) | **450W – 750W (0.5 – 0.7 units/hr)** | **~4.8 to 6.2 Units** |
| **1.5 Ton Non-Inverter (Conventional)** | 2,100W (Fixed 2.1 units/hr) | **2,100W (Compressor cycles ON/OFF)** | **~14.5 to 16.8 Units** |

**Kamyabi Ka Raz:** DC Inverter AC kamre ka matlooba temperature pohanchne ke baad compressor ki speed ko 30% tak slow kar deta hai, jabke Non-Inverter AC poori taqat par chal kar band hota rehta hai jisse bijli ka zaya bohot ziada hota hai.

---

### 2. Temperature Setting Ka Jaadu: 24°C vs 26°C

Bohat se log AC ko 18°C ya 20°C par chalate hain is khayal se ke kamra jaldi thanda hoga. Lekin yeh sab se barhi ghalti hai!

- **20°C par AC chalane se:** Compressor lagataar 100% capacity par chalta hai aur mahana **250 se 320 units** akela AC kha jata hai.
- **26°C par AC chalane se + Ceiling Fan Low Speed:** Compressor jaldi eco-mode mein shift ho jata hai aur mahana sirf **140 se 170 units** consume hote hain.

> 💡 **Golden Formula:** Har 1°C temperature barhane par aap ke bijli ke bill mein **6% se 8% tak direct bachat** hoti hai.

---

### 3. 200-Unit Protected Slab Ko Kaise Bachayein?

Pakistan mein NEPRA ke naye rules ke tehat agar aap ka mahana total **200 units** ke andar rehta hai to aap ko **Protected Tariff (~Rs 15/unit)** milta hai. Lekin agar aap 201 units par chalay gaye to rate seedha **Rs 38.5/unit + 18% GST** ho jata hai!

Agar aap AC istemal karte hue 200 units ke andar rehna chahte hain:
1. **Timer Feature Istemal Karein:** AC ko raat ke waqt sirf 4 se 5 ghante ka timer lagayein.
2. **Room Insulation Check Karein:** Darwazon aur khirkiyon ki darazon (leaks) ko seal karein taake cooling bahar na jaye.
3. **Rozana Meter Reading Record Karein:** **Read Meter App** par camera se meter dial scan karein taake aap ko pata chale ke aaj kitne units kharch hue aur month-end par kitna bill aayega.
    `,
    faqs: [
      {
        question: '1.5 ton Inverter AC 8 ghante mein kitne units leta hai?',
        answer:
          'Agar AC ko 26°C par chalaya jaye aur room theek se insulated ho to 1.5 ton inverter AC 8 ghante mein taqreeban 4.5 se 6.5 units consume karta hai.',
      },
      {
        question: 'Kya AC chalate hue 200 unit protected slab bachaya ja sakta hai?',
        answer:
          'Jee haan! Agar AC ko daily 3 se 4 ghante 26°C par chalaya jaye aur baaqi light/fridge load control kiya jaye to mahana 200 units ke andar rehna mumkin hai.',
      },
    ],
  },
  {
    slug: 'kelectric-peak-hours-timings-bill-saving-guide',
    title: 'K-Electric Peak Hours Timings & Heavy Appliance Schedule 2026',
    excerpt:
      'Complete guide on K-Electric, LESCO, and IESCO peak hours timings (6:30 PM to 10:30 PM) and how avoiding heavy appliances saves thousands in utility bills.',
    publishedAt: '2026-10-04',
    updatedAt: '2026-10-04',
    author: 'Read Meter Energy Team',
    readTime: '4 min read',
    category: 'Tariff Guides',
    tags: ['K-Electric', 'Peak Hours', 'Off-Peak Tariff', 'IESCO', 'LESCO', 'Bijli Bill'],
    content: `
## Peak Hours Kia Hain Aur In Mein Bijli Kyun Mehngi Hoti Hai?

Pakistan mein tamaam bijli taqseem karne wali companiyan (K-Electric, LESCO, IESCO, FESCO, MEPCO) din ke mukhtalif auqaat mein 2 tarah ke rates charge karti hain: **Off-Peak Hours Rate** aur **Peak Hours Rate**.

Peak hours woh auqaat hote hain jab poore shehar mein bijli ki talab (demand) sab se buland satah par hoti hai. In 4 ghanton ke dauran bijli ka unit rate aam auqaat se **30% se 50% tak mehnga** hota hai.

---

### 1. 2026 Official Peak Hours Schedule (Season-Wise)

| Season / Months | Peak Hours Timings | Off-Peak Hours |
| :--- | :--- | :--- |
| **Summer (April to October)** | **6:30 PM se 10:30 PM** | 10:30 PM se aglay din 6:30 PM tak |
| **Winter (November to March)** | **5:00 PM se 9:00 PM** | 9:00 PM se aglay din 5:00 PM tak |

*Note: Time of Use (TOU) 3-phase meters par peak hours ke units alag se calculate hote hain.*

---

### 2. Peak Hours Mein Kaun Si Cheezein Hargiz Na Chalayein?

In 4 ghanton ke dauran mandarja zail heavy load appliances chalane se parhez karein:
- ❌ **Washing Machine & Dryer** (Load: 1,500W – 2,200W)
- ❌ **Electric Iron / Istri** (Load: 1,000W – 1,500W)
- ❌ **Water Motor / Geyser** (Load: 1,200W – 2,500W)
- ❌ **Microwave & Electric Oven** (Load: 1,200W – 2,000W)
- ❌ **EV Car / Scooter Charging** (Load: 3,000W+)

---

### 3. Smart Strategy: Shift Your Heavy Load to Off-Peak Hours

- **Istri aur Dhulai ka Time:** Subah 8:00 AM se dopahar 12:00 PM ke darmiyan istri aur washing machine chalayein jab grid par load kam hota hai.
- **Pani ki Motor:** Dopahar 2:00 PM ya subah sawarey tanki bhar lein.
- **Daily Unit Tracking:** Apne meter ke reading records ko **Read Meter** par daily log karein taake aap ko pata chal sake ke peak hours avoidance se aap ne kitne units bachaye.
    `,
    faqs: [
      {
        question: 'Single phase meter par bhi peak hours laagu hote hain?',
        answer:
          'Single phase domestic meters par slab-based billing hoti hai, jabke 3-phase digital meters par Peak aur Off-Peak units alag calculate hote hain.',
      },
      {
        question: 'Peak hours mein unit rate kitna hota hai?',
        answer:
          '2026 NEPRA tariff ke mutabiq 3-phase meters par Peak hours ka unit rate ~Rs 48 se Rs 52/unit tak pohanch jata hai.',
      },
    ],
  },
  {
    slug: 'landlord-tenant-submeter-billing-calculation-formula',
    title: 'Landlord & Tenant Sub-Meter Split Formula: Avoid Utility Disputes',
    excerpt:
      'Step-by-step mathematical formula for landlords and rental tenants in Pakistan to accurately split main electricity bills and sub-meter consumption without unfair charges.',
    publishedAt: '2026-10-03',
    updatedAt: '2026-10-03',
    author: 'Read Meter Sub-metering Team',
    readTime: '6 min read',
    category: 'Sub-metering',
    tags: ['Sub-meter', 'Landlord Tenant', 'Bill Calculation', 'Rental Property', 'Utility Split'],
    content: `
## Sub-Meter Ka Bill Calculate Kaise Karein? (Fair Formula)

Rental properties (jaise upper portion, ground portion, ya apartments) mein aksar 1 Main Meter hota hai aur mukhtalif tenants ke liye **Sub-Meters** lagaye jate hain. Month-end par jab K-Electric ya WAPDA ka main bill aata hai to sab se barha masla yeh hota hai ke:
*"Har tenant ka hissa kitna banta hai?"*

Aksar landlords ya tenants simple flat rate laga dete hain jo kisi aik party ke sath na-insaafi ka sabab banta hai. Yahan standard aur fair formula diya gaya hai.

---

### 1. The Proportional Average Unit Rate Formula

Sub-meter billing ka sab se munafas (fair) tareeqa **Total Bill / Total Units** ka average rate nikalna hai:

$$\\text{Effective Unit Rate} = \\frac{\\text{Total Main Bill Amount (Taxes Included)}}{\\text{Total Units Consumed on Main Bill}}$$

#### Example Calculation:
- **Main K-Electric Bill:** Rs 24,000
- **Total Main Meter Units:** 600 Units
- **Effective Rate Per Unit:** $\\frac{24000}{600} = \\text{Rs 40.00 per unit}$

Agar **Tenant A (Ground Floor)** ke sub-meter par 220 units aaye hain:
$$\\text{Tenant A Bill} = 220 \\times 40 = \\text{Rs 8,800}$$

Agar **Tenant B (First Floor)** ke sub-meter par 380 units aaye hain:
$$\\text{Tenant B Bill} = 380 \\times 40 = \\text{Rs 15,200}$$

$$\\text{Total} = 8,800 + 15,200 = \\text{Rs 24,000 (Exact Match!)}$$

---

### 2. Common Sub-Meter Billing Mistakes to Avoid

1. ❌ **Main Bill Aane Se Pehle Readings Lena:** Main meter ki reading date aur sub-meters ki reading date hamesha **aik hi din** honi chahiye.
2. ❌ **Taxes aur Fixed Charges Ko Ignore Karna:** Sub-meter par sirf base rate lagane se landlord ko apni jeb se FPA aur GST bharna parhta hai. Average Unit Rate formula tamam taxes ko automatically proportionate divide karta hai.
3. ❌ **Kharab Sub-Meter:** Agar sub-meters mechanical (purane) hon to woh ghalat readings de sakte hain. Hamesha digital sub-meters lagayein.

---

### 3. Read Meter Sub-Meter Management

**Read Meter** web platform par aap multiple sub-meters register kar sakte hain, camera se dial scan kar ke automatically tenant wise WhatsApp invoices generate kar sakte hain.
    `,
    faqs: [
      {
        question: 'Sub-meter ke bill mein Fuel Price Adjustment (FPA) kaise divide karein?',
        answer:
          'FPA ko alag se calculate karne ke bajaye poore bill ki total raqam ko total units par divide karein. Is se FPA har tenant ke units ke hisab se barabar taqseem ho jata hai.',
      },
      {
        question: 'Agar sub-meters ke total units main meter se kam hon to kia karein?',
        answer:
          'Yeh difference line losses ya shared lights (staircase/water motor) ki wajah se hota hai. Shared load ko tamam tenants mein barabar divide kiya jana chahiye.',
      },
    ],
  },
]

function createPublicBlogClient() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      auth: { persistSession: false, autoRefreshToken: false },
      global: {
        fetch: (input, init) => fetch(input, { ...init, next: { revalidate: 60 } }),
      },
    }
  )
}

export async function getAllPosts(): Promise<BlogPost[]> {
  try {
    const supabase = createPublicBlogClient()
    const { data, error } = await supabase
      .from('blog_posts')
      .select('*')
      .eq('status', 'published')
      .order('published_at', { ascending: false })

    const dbPosts: BlogPost[] = (!error && data && data.length > 0)
      ? data.map((item: any) => ({
          slug: item.slug,
          title: item.title,
          excerpt: item.excerpt,
          publishedAt: item.published_at ? item.published_at.split('T')[0] : '2026-10-05',
          updatedAt: (item.updated_at || item.published_at || '').split('T')[0],
          author: item.author || 'Read Meter Energy Team',
          readTime: item.read_time || '5 min read',
          category: item.category || 'Energy Saving',
          tags: item.tags || [],
          content: item.content,
          faqs: item.faqs || [],
          status: item.status,
          seoTitle: item.seo_meta_title?.trim() || undefined,
          seoDescription: item.seo_meta_description?.trim() || undefined,
        }))
      : []

    // Merge DB posts with static BLOG_POSTS, deduplicating by slug (DB posts take precedence)
    const dbSlugs = new Set(dbPosts.map((p) => p.slug))
    const missingStaticPosts = BLOG_POSTS.filter((p) => !dbSlugs.has(p.slug))
    const merged = [...dbPosts, ...missingStaticPosts]

    return merged.sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
  } catch {
    return [...BLOG_POSTS].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
  }
}

export async function getPostBySlug(slug: string): Promise<BlogPost | undefined> {
  try {
    const supabase = createPublicBlogClient()
    const { data, error } = await supabase
      .from('blog_posts')
      .select('*')
      .eq('slug', slug)
      .eq('status', 'published')
      .single()

    if (error || !data) {
      return BLOG_POSTS.find((p) => p.slug === slug)
    }

    return {
      slug: data.slug,
      title: data.title,
      excerpt: data.excerpt,
      publishedAt: data.published_at ? data.published_at.split('T')[0] : '2026-10-05',
      updatedAt: (data.updated_at || data.published_at || '').split('T')[0],
      author: data.author || 'Read Meter Energy Team',
      readTime: data.read_time || '5 min read',
      category: data.category || 'Energy Saving',
      tags: data.tags || [],
      content: data.content,
      faqs: data.faqs || [],
      status: data.status,
      seoTitle: data.seo_meta_title?.trim() || undefined,
      seoDescription: data.seo_meta_description?.trim() || undefined,
    }
  } catch {
    return BLOG_POSTS.find((p) => p.slug === slug)
  }
}
