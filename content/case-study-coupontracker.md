## Could My Phone Read My Coupons?

At checkout I kept doing work I thought I’d already done. I’d saved a coupon, but all I had was a screenshot. I still had to find it, zoom in and figure out whether I could use it.

My first idea was to send the screenshot to a chat and ask later, “Do I have a coffee coupon?” Then I looked at what else I’d be sending. The same screen could show a balance, a notification or another code. Why should a server see all that to help me buy coffee?

**Could I run a language model on an Android phone and put that intelligence in my hand?** I wanted the screenshot to stay on the device, with no API bill for each scan. In 2025, getting a small model to return even four reliable fields was a challenge. I decided to build the wallet and find out how much of the reading I could trust to the phone.

## From a Chat to a Wallet

In April 2025 I started with optical character recognition and a local database. A list sorted by expiry answered “What can I use today?” as soon as I opened it. That made the chat box easy to give up.

<figure class="case-study-media">
  <div class="grid grid-cols-3 gap-2 sm:gap-4">
    <div class="ct-device"><img src="/assets/coupontracker/07-Dark.png" alt="Dark Vault with three saved offers, visible codes and expiry labels" width="1080" height="2400"></div>
    <div class="ct-device"><img src="/assets/coupontracker/03-Details.png" alt="Fold Studio coupon with the code and copy action directly below the offer" width="1080" height="2400"></div>
    <div class="ct-device"><img src="/assets/coupontracker/05-Reminder.png" alt="Corner Cafe reminder with a choice of dates before expiry" width="1080" height="2400"></div>
  </div>
  <figcaption class="case-study-image-caption">Vault, coupon details and a reminder. These Android screens use sample offers.</figcaption>
</figure>

I separated two moments. When I save an offer, I have time to check a questionable digit. At checkout, I want the store, the offer and a code I can copy.

That distinction shaped the ticket in Vault. I kept the type size consistent across coupons, gave the code its own compact strip and left it visible in the list. The same layout works for a short percentage discount and a longer offer with a minimum spend. A subtle shadow separates each ticket from the background in both themes.

<figure class="case-study-media ct-demo">
  <div class="ct-device">
    <img src="/assets/coupontracker/save-still.png" data-motion="/assets/coupontracker/save.gif" alt="A sample coffee offer is saved, opened from Vault and copied to the Android clipboard" width="396" height="880" loading="lazy">
  </div>
  <figcaption class="case-study-image-caption">Save, find and copy. Recorded on the signed Android build with sample data.</figcaption>
</figure>

## The Web App I Built to Train the Reader

Take the line “₹500 off orders above ₹1,499.” A reader can get every digit right and still tell someone they’ll save ₹1,499. I needed to see which number the reader had picked and where it came from.

In May 2025 I built a training tool in Flask. On the **training screen**, I could upload a batch of screenshots, choose a label and draw a box around the relevant text. I gave the amount its own label so I could mark ₹500 separately and keep the spending condition in the description.

On the **testing screen**, I could try a different screenshot and compare the highlighted regions with the extracted text. If the box covered the wrong price, I needed to fix how the reader selected a region. If the box was right but a digit was wrong, I knew to investigate text recognition.

Drawing those boxes was useful for me as the builder. Asking someone to do the same work every time they saved a coupon would defeat the point. That’s why the Android app finds the boundaries and lets people check the result.

[Training screen source](https://github.com/chetank2/coupontracker/blob/1a346dc3922f56aa832b5b5601ab9c8632886b04/coupon-training/web_ui/templates/training.html) · [Testing screen source](https://github.com/chetank2/coupontracker/blob/1a346dc3922f56aa832b5b5601ab9c8632886b04/coupon-training/web_ui/templates/testing.html)

## Four Fields Were Harder Than They Looked

In September I tried MiniCPM on Android. In October I moved from Qwen2 to Qwen2.5 to get a more consistent answer for the store, offer, code and expiry. A tidy response could still put the minimum spend where the discount belonged. I needed a way to trace each answer back to the image.

I tried structuring each screenshot as a record. That fell apart as soon as one screenshot contained several offers. Comparing those images in the web tool changed two decisions in the app.

- **One card per offer.** A single image can produce several records. Each needs its own store, amount, code and expiry, even when two offers share a brand.
- **A queue for unfinished work.** An upload can take time or need a decision. I removed the separate attention banner and put pending uploads in one place. The person can leave the screen and return to the same work.

### How the Vault Decides Where a Coupon Goes

Saving creates a record in the local database. An unused coupon stays in Active until it expires. A missing date leaves it in Active. Marking it used moves it to History immediately. An unfinished upload stays in the queue, where it can be retried or removed.

The store and expiry sit together because they answer whether I can use this offer. A divider separates the code because copying it is a different action. I kept that grouping across light and dark themes.

## Four Coupons in One Screenshot

One screenshot from a rewards app had four complete offers in a grid, fragments of other cards above them and expired vouchers below. The first offer was ₹550 off Times Prime. A reader could transcribe every character correctly and still pair that discount with the code on the next card.

I made the individual coupon the unit of review. The app outlines the selected region on the original screenshot. Switching coupons changes both the outline and the fields. People can fit the whole image into the preview, switch to full width for small print or expand it. They never have to draw a crop.

### What I Asked the User to Check

I ran that screenshot through the signed Android build in airplane mode. Here is what it took to save the first coupon.

- **Store and offer.** The app suggested Times Prime and ₹550 off. I tapped each suggestion to accept it.
- **Redeem code.** The app flagged a possible mix-up between zero and the letter O at the end of the code. I checked the image and confirmed the zero. Rejecting the suggestion clears the field for typing.
- **Expiry.** The card showed no date. I left it blank, and Vault displayed “No expiry.” That label can imply the offer lasts forever. I would change it to “Date unknown.”

After I saved, the review screen showed three remaining offers. I restarted the app and found the Times Prime coupon in Vault with the correct amount and code. I saved one of the four detected offers without typing. I still had to make three decisions.

## Making AI Optional

<figure class="case-study-media">
  <div class="grid grid-cols-3 gap-2 sm:gap-4">
    <div class="ct-device"><img src="/assets/coupontracker/02-Add.png" alt="Add coupon sheet offering screenshot upload, camera and manual entry" width="1080" height="2400" loading="lazy"></div>
    <div class="ct-device"><img src="/assets/coupontracker/04-Manual.png" alt="Manual entry with a store, offer, code and date ready to save" width="1080" height="2400" loading="lazy"></div>
    <div class="ct-device"><img src="/assets/coupontracker/06-Models.png" alt="Settings explaining optional image checks with Gemma Vision uninstalled" width="1080" height="2400" loading="lazy"></div>
  </div>
  <figcaption class="case-study-image-caption">All three ways to add a coupon are available before model setup. The optional download lives in Settings.</figcaption>
</figure>

In April 2026 I added Gemma Vision to help read unfamiliar layouts. A store review exposed a problem with my onboarding. The reviewer saw a request to install an AI model, then a failed self-test. I had given an optional feature enough prominence to make it look like a requirement.

Gemma Vision takes about 3.1 GB to download. I put the decision in Settings and explained what that storage buys. On a complex screenshot, the model can help match an offer to its code. Someone saving a single coupon can skip setup entirely.

<figure class="case-study-media ct-demo">
  <div class="ct-device">
    <img src="/assets/coupontracker/recover-still.png" data-motion="/assets/coupontracker/recover.gif" alt="Android photo picker, reading progress, a boundary failure and the fallback form after tapping Enter manually" width="396" height="880" loading="lazy">
  </div>
  <figcaption class="case-study-image-caption">When the reader can’t isolate a coupon, I can enter the details myself.</figcaption>
</figure>

## Inside the Extraction Pipeline

I used Claude, Cursor and Codex to help implement the app in Kotlin and Jetpack Compose. My job was to define what each stage could decide, design the interaction when it was uncertain and test those decisions on a working build.

<figure class="case-study-media" style="max-width: 480px; margin: 24px auto">
  <img style="border: 0" src="/assets/coupontracker/coupon-pipeline.svg" width="480" height="1060" alt="A screenshot enters In queue. The app isolates each coupon, reads its text and checks each field. Optional AI suggestions return to verification. You review and save each coupon locally." loading="lazy">
  <figcaption class="case-study-image-caption">Each coupon gets its own review. If the app can’t isolate one, you can retry the scan or enter the details yourself.</figcaption>
</figure>

1. **Find the boundaries.** The app uses text positions and visual edges to separate complete coupons. A fragment at the top of a screenshot can contain a perfectly readable code with no identifiable owner.
2. **Read each region.** On-device OCR supplies text and coordinates. Rules use that evidence to propose a store, offer, code and expiry for the selected coupon.
3. **Check disagreements.** The harness coordinates the rules and the optional vision model. It checks suggestions against the image region and its text. If two readings disagree on a digit, the review screen gives the user the decision.
4. **Save locally.** The editable form feeds a duplicate check before writing to Room. A second read of the same coupon should never overwrite a correction someone has already made.

### What the Harness Asks the Model

My early approach asked a model for a completed coupon. It was hard to diagnose a wrong offer. Had it picked the wrong card, misread the price or mistaken a minimum spend for the discount?

I split the questions. A layout check gets numbered regions and classifies each one by its visible edges. A field check can point to a particular OCR line. For instance, if the app already has a store and needs to verify the offer on line S2, it can ask “Does S2 show the offer?” without reopening the store decision.

These are excerpts from two prompts in the Android build.

**Checking a proposed reading**

> For visibility questions use JSON true, false, or null if unreadable. Do not copy a code, date, or field text. No extra keys.

**Checking an expiry**

> If the readable card shows no expiry date or countdown, return `{"expiry":"NOT_VISIBLE"}`. If the card or a possible expiry is unreadable, return `{"expiry":"UNKNOWN"}`.

That last distinction affects the interface. A clear card without a date can be saved with the date empty. Blurred small print calls for a closer look. The harness gives the model a way to express uncertainty, and the review screen gives the person a way to resolve it.

### How I Tested the Decisions

I used Android WorkManager for background processing and ML Kit for local text recognition. I checked the stages separately. Did the app find the right rectangle? Did the right text stay inside it? Did the stored record still match the reviewed fields after a restart? A passing OCR test alone could miss a failure at either end.

[Explore the extraction example on the project site](https://chetank2.github.io/coupontracker/#developers)

## One Date, Two Answers

On December 17, Vault said a coupon expired in three days. Opening it immediately changed the answer to two. Both screens had the same December 20 expiry stored in the database.

Vault counted calendar dates. Details counted complete 24-hour periods. By the evening of December 17, fewer than 72 hours remained until midnight on December 20. Both calculations made sense in isolation. Only one matched the date printed on the coupon.

I made both screens use the same local calendar calculation and display label. I also separated the warning colour from the countdown so dates beyond a week stayed visible.

- **December 18** changed from “Expires today” in Details to “Expires tomorrow” on both screens.
- **December 20** went from two days to three.
- **December 25** went from seven days to eight, outside the warning window.

I verified all three after upgrading the signed build on an Android emulator. The stored dates stayed intact. This bug changed how I think about design systems. Two screens can share typography, spacing and components and still disagree about what a day means.

## Changelog

**December 2026 · Android 1.1.30**
I fixed the conflicting expiry countdowns and tested the signed APK in airplane mode. [Download the signed APK](https://github.com/chetank2/coupontracker/releases/download/v1.1.30/CouponTracker-1.1.30-10130-Indus-16KB-universal.apk) or [get its SHA-256 checksum](https://github.com/chetank2/coupontracker/releases/download/v1.1.30/CouponTracker-1.1.30-10130-Indus-16KB-universal.apk.sha256).

<details class="ct-history">
<summary>Show earlier milestones</summary>
<ul>
<li><strong>December 13–15, 2026.</strong> I brought the prototype’s rules into Android, let the harness check multiple uncertain fields and put code corrections in the field itself.</li>
<li><strong>August–November 2026.</strong> I tested field extraction on individual crops so I could tell a missed coupon from a misread value.</li>
<li><strong>June–July 2026.</strong> I updated the wallet and scan flow across versions 1.1.21–1.1.29 and began isolating each coupon before checking its fields.</li>
<li><strong>April 2026.</strong> I added Gemma Vision, separate review for each offer and a Python harness to replay screenshots on my Mac.</li>
<li><strong>October 2025.</strong> I tried Qwen2.5 for structured fields and added reminders while editing a coupon in 1.1.2.</li>
<li><strong>September 2025.</strong> I tested MiniCPM to see whether a language model could read the image on the phone.</li>
<li><strong>May 2025.</strong> I built a web tool to train and test recognition on sample images.</li>
<li><strong>April 27, 2025.</strong> Android 1.0 read text with OCR and stored offers locally.</li>
</ul>
</details>

[Full project changelog with commits and model releases](https://chetank2.github.io/coupontracker/#changelog)
