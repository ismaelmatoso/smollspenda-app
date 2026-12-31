# SmollSpenda – Tutorial and Help

Generated automatically from the app’s Help section (`FAQ`). It is refreshed with every version: any new feature appears here and in Help.

## Activity

**How do I log an expense?**
In Activity, tap Expense and fill in the day, description, amount and category. The rest (split, how I paid, credit…) is in optional buttons below.

**What are the optional buttons for?**
Each one opens a section only when you need it: split across categories, payment method, pantry items, tags, credit, joint purchase, income tax, warranty, vehicle and receipt.

**How do I find a category quickly?**
When logging an expense, start typing in the search box next to the category: the list jumps to the first match, ignoring accents and capitals.

## Categories

**Why can’t I see all the categories?**
Categories switch themselves on when they receive values and off when they drop to zero. The ones that are off are at the end of the picker, under “Other Categories”. In Settings you can force one on or off and edit its description.

**Can I create my own categories?**
Yes, in Settings → Categories → Create Custom Category. Give it a group, a name and a description.

## Receipts

**How do I read a receipt?**
Use Read Receipt with a photo or PDF, or paste the text. Confirm categories and items before saving: nothing is saved while an item has no category, and the app takes you to it. In the Receipt Lab you see the shop, the day, how it was paid and the total, and one Save makes the entry and teaches the app. For split payments, pantry sizes or tags, tap More Details: the reading goes to the entry form and is saved there.

**Why did a receipt fail?**
Try a PDF instead of a photo, or paste the text. If the sum of the lines does not match the total, correct it in the Lab and tap Save.

**Can the Receipt Reader and the app use QR codes?**
Yes, both ways. In Import: Show QR for the Reader puts the one-time key and your categories in one code; in the Reader, «Ler QR da App» opens a screenshot or a photo of it (nothing to type). Back, with the Reader on a computer: «Mostrar QR Para a App» shows the encrypted receipts in codes that change by themselves; in the app, Read the Reader's QR with the camera. Files and copy-paste still work; the warnings about entries already in Movements need the context file.

**How does the app suggest the category of each item?**
First from what it already knows from the pantry and from what you corrected. If it doesn't know the item, it uses common words (rice, pork, banana, detergent…). Whatever stays doubtful goes in split as a suggestion: confirm and correct, and the app learns.

**How does receipt reading work at each AI level?**
PDF with text: read without AI, on the phone itself, with each store's rules. Photo: needs AI that reads images. OldSchool: only PDF with text or pasted text. AI Lite: your free account (e.g. Gemini) or, inside claude.ai, your Claude account. AI+: any account, paid or free. The household can limit the level in “What SmollSpenda Allows”.

## Credit and Cards

**What is a credit tag?**
A credit is not a category: it is a tag on an expense. The installment stays in the category of the item and the interest in Interest & Charges.

**Where do I enter the nominal rate, APR or 0 % interest?**
On the credit (Planning → Loans) and on cards and credit platforms (Accounts → Credit and Temporary Cards).

**What is a store card balance?**
It is what you accumulate from purchases. It can be perpetual or have an expiry; the app warns you before it expires.

**How Purchases With Card Balance Work**
 _(the app has a diagram for this)_

## Pantry

**How do minimums work?**
Each product has a minimum stock. When it drops below, it shows up in alerts and is suggested for the shopping list.

**Which expiry dates does the app alert me about?**
Only the ones you write by hand, from 3 days before. A product with no written date has no date and no alert. If you want the app to work out the others, open Settings and search for “Pantry Expiry Dates”, then turn on “Estimate the Others”; they are shown with ≈. Alerts for those are a second option in the same place.

**Can I use ounces, pounds and fl oz instead of grams and millilitres?**
Yes. Pick the system in the wizard or in Settings › Language: Metric (g, kg, ml, cl, L), US Customary (oz, lb, fl oz, cup, gal), UK Imperial (oz, lb, fl oz, pt, gal; the British fl oz and gallon differ from the American ones) or Mixed (shows metric and lets you type in both). Each phone chooses: the app always stores grams, millilitres or units and converts when showing and typing, so two people in the same household can see different systems without changing the data. Products counted by the unit stay by the unit; you can say what each one weighs or holds (Each one ≈) for recipes to use.

**How does Count by Photo work?**
In the Pantry, tap Count by Photo (BETA). Pick Check Stock (sets only what appears in the photos) or Add Stock (adds). Take one photo per shelf, straight on, labels facing you, up to about 15 items. The AI gets your product list, first points at every object and then counts; you review everything (doubts in yellow, unknown items in blue) and the stock only changes when you tap Apply, with Undo. Without AI in the app, use the Receipt Reader on claude.ai. It is a tool in testing: always check the counts.

**Does the app learn? How do I pass it to another AI?**
The AI is not trained: the app keeps your corrections. When you type an entry, it suggests the category most used for that name (worked out from the history); a receipt line or photo label you linked to a product goes into the Reading Notebook and is recognised by itself; receipt words you correct take priority over the built-in ones. On the next reading the app applies this before the AI and sends it only the relevant examples. In Settings › Reading Notebook you see and delete what was learned, and Export Skill makes a SKILL.md (Agent Skills) for Claude or other AIs.

**I created too many products or logged an entry by mistake. How do I fix it without “using” it?**
In the Pantry, open the product (⋯). Under Activity, the ✕ on each line deletes that entry, purchase or use as if it never existed. In Product and Purchase Forms, “Merge into” moves everything to another product and “Delete Product” removes it with its lines. If the same name appears several times, the Repeated Products card joins them at once. There is always Undo at the top of the Pantry.

## Lists

**How do I share a list?**
In Settings → Other Households and Sharing → Share with Another Household. You can give read-only access or also allow ticking and adding, with a code and a deadline.

**What happens when I tick off a list item?**
Crossing off marks it as bought and the item moves to the end of its section. Stock enters the Pantry when you log the receipt (the receipt’s items cross themselves off the list); without a receipt, use “→ Pantry” on those set to “Goes to the Pantry”. “Clear Bought” removes everything crossed off from the list, with Undo for a few seconds.

**How do I change, create or order the list sections?**
Each section has an icon and a number with what is left to buy; tapping its title folds or opens it. The ✎ changes the name and icon (“Restore Original” goes back to the original). “＋ New Section”, at the end of the list or when picking an item’s section, creates one. “↕ Order Sections” puts them in the order of your shop’s aisles. Changes apply to the whole household, in lists and in the Pantry; the adults of the household can make them. As you type an item, the app suggests the section from its name (from the Pantry or earlier purchases); tap the section button to pick another.

**I got an item wrong or deleted it by mistake. What now?**
Tap the item’s name: a panel opens to change the name, quantity, section and whether it goes to the Pantry. The ✕ deletes, but “Undo” shows at the top of the list for a few seconds; the same after “Clear Bought”.

**What is the star ★ on list items?**
Marks an item as a must-have. As long as it isn't bought, it shows up in the alerts, in red, for whoever has access to the lists.

**Which items are must-haves by default?**
Everyday essentials (water, milk, bread, eggs, rice, pasta, olive oil, toilet paper, diapers, detergents, hygiene, medicines, coffee, butter…) already come with ★ without you having to mark them. Tap ★ to turn it off or on for another item. While they are still missing, they raise an alert.

**How do multiple shopping lists work?**
The Lists screen always opens the last list you used on this phone. To change list, tap its name at the top (with ▾); “+ List” creates another and the ⋯ button renames, shows the kind or deletes the list. The back arrow first closes the open panel, then takes you to the main menu.

**What kinds of list are there?**
Shopping (the ones that feed alerts and the pantry), Future (ideas for later), Checklist (tasks or things to pack: never touches the pantry or alerts) and Donation (ticking a pantry item takes it out of stock without counting as waste; things you still need to buy are just ticked).

## Tithe

**How is the tithe calculated?**
On income marked as “counts toward the tithe”. Refunds, interest and adjustments do not count.

**What is a One-off Offering?**
The small gifts of the other Sundays (≈2 €). They don’t reduce the tithe and aren’t rounding.

**What counts toward the tithe and what does not?**
 _(the app has a diagram for this)_

**I received a gift of money straight into a piggy bank. What about the tithe?**
The piggy bank only keeps what is left after the tithe. If the income counts toward the tithe (a gift, a tip, a sale), the tithe share, for example 10%, stays in the account flow until you deliver it, and the piggy bank gets the rest. The form shows the split as soon as you choose the piggy bank. Child-benefit offerings are held back the same way. If the income does not count toward the tithe, or the tithe is hidden, the piggy bank gets it all. The total never changes, only where it sits. On the income you choose where it comes from: “Account” (the piggy bank gets it all, as a physical one does) or “Piggy bank”. The tithe settings keep your usual choice.

**How do I set up the tithe?**
In Settings, on the “Tithe” card: choose the percentage (10, 11, 15, 20 % or your own value), the rounding (none, nearest 0.10, up to the next 0.50 or up to the next €1) and the usual day of the week for the offering. You can give the tithe in parts on different days: what is left stays owed. “Hide Tithe” removes every reference in the app after a warning; you can show it again any time without losing data. Changes count from then on: what you already gave stays as it was, and income only owes tithe from the day it comes in. For income received in a piggy bank or jar you choose where the tithe comes out of. For cash in a jar the app suggests the account, unless the tithe is exactly one banknote.

## Household and People

**What roles are there?**
Administrator (everything), Manager (everything except roles, what each person sees and deleting the household; administrators are told what they change in their records and can undo it), Member (sees and adds), Junior (only what is not sensitive, with the option of adding items) and Read-only.

**What happens when two phones edit the same expense?**
The app merges the changes. Different expenses are interleaved by date and time; an expense that looks duplicated raises a warning to both people, and whoever has more privileges decides.

**What can a manager do? And how do I know what they changed?**
Almost everything an administrator does: logs, edits and deletes entries (also ones others created), runs the pantry, stock, lists, plans and meals, and opens every Settings section. They do not touch the pyramid privileges (roles, what each person sees, who sees the finances, who uses the app) and cannot delete the household for everyone. What a manager changes in what an administrator created reaches the administrators: an alert on Home, a notification (with alerts on) and Settings › Security › Manager Changes, where each change can be undone or kept.

## Data

**How do I make a backup?**
In Settings → Copies and Recovery: Back Up Now saves a signed file and, if there are destinations, sends it to them. Before restoring, the app checks that the file is from the same household.

**Does my data leave the phone?**
It only goes to the destination you choose (your own server or cloud). AI is only called if you turn it on, with your own accounts.

**Why do the sample stores, products and recipes change with the language?**
On first run the app creates sample data for the country of your language (Portugal, US, Spain, France, Germany, Italy, Ukraine, Russia or the Netherlands): stores, pantry products with local pack sizes, a shopping list and recipes. They are only samples: edit or delete them freely. Changing language later doesn’t rewrite your data, but recipe suggestions switch to the new country’s dishes.

**What happens when something goes wrong?**
The app never fails silently: it warns you at the bottom of the screen and logs the error in Help → Logged Errors. If you type a value that is not a number, it goes back to the last accepted value. If a screen errors, it goes back to Home; if the last change stops the app from opening, it is undone. If the device data is damaged, restore the day’s automatic copy (3 are kept) and keep the original aside.

**How do I move my data to another phone or to the installed app?**
In Settings → Copies and Recovery, “Export Backup (JSON)” saves everything (with the Excel history). On the other device, Restore a Copy › From a Copy File with that file: in the installed app it ends up in Documents/SmollSpenda and you can share it. Then link both in Link a Device so they sync.

## In & Out

**Why are entries later this month folded away?**
In the current month, entries dated after today (already posted recurring ones, for example) sit behind a button above the list, so today’s and earlier days show without scrolling. Tap the button to open or close them. The month’s totals still count them. The month bar and the New button always stay at the top. Searching, filtering by tag or choosing To Review shows everything.

**How do I duplicate an entry?**
Open the entry, tap “Duplicate” (next to delete) and pick the date. An identical entry is created on that date, with the same category, split, payment, tags and pantry items; the original is unchanged. The odometer reading and the review request are not copied.

## Accounts and Cards

**What does Accounts & Cards show?**
Where your money is: the bank balance, piggy banks, cash at home and debts. Cards that hold value: store card balances, gift cards and credit cards.

**What is money outside the bank and “Approximate”?**
It isn’t part of the comparison with the bank, so the future bank connection won’t create differences. “Approximate” = no need to count to the cent; it’s settled when the envelope is opened (Count button).

**How does cash at home work?**
Optional. If you want the real balance to include the cash you keep, add a place (wallet, envelope, safe…) and count it. The first place (★) is the default: withdrawals and cash payments go there unless you choose another. That cash is already yours: it is not added to the bank account. The field of each place shows what is there now; type your own count to correct it. Dollars count 1 to 1 until you give a rate; other currencies join the total once you give one. To change the order, press “↕ Sort”: the first one in the household currency gets the ★.

**I was given cash (a tip, a gift). How do I record it?**
In New Entry choose Income, write the amount and under “Received in” choose the wallet. The money counts there right away and is not looked for on the bank statement. The next time you write the same description, the app already suggests the wallet. If you counted the wallet on that same day, the app asks whether that money was already in the count.

**How do I see only what I paid or received in a certain way?**
In Entries, under the search, choose the bank, a wallet, a piggy bank or a card in “Method”. You get the list and, above it, how much came in, how much went out and the difference in that month. What was paid in cash has a label in another colour with the name of the wallet; “(by default)” means that entry did not say which one: open it and choose the right one. In Accounts & Cards, “See Entries” on each place of cash takes you to the same list.

**How do I log a cash withdrawal?**
Only if you keep track of your cash. In New Entry choose Transfer: Bank Account under “From” and your wallet (or another place) under “To”. It is not an expense: the money only moves from the bank to your cash, so budgets and the month’s totals do not change. The same list does the rest: deposit, move from a piggy bank to a wallet, or between two wallets. When you import the statement, withdrawal lines are offered as withdrawals. Since the last count, the app estimates each place: count + withdrawals − what you paid in cash from it (in How I Paid, choose Cash or the place). If you don’t log what you pay in cash, just log the withdrawal as an expense.

**Which bank statements can I import?**
Those of any bank that exports transactions as CSV, XLS or XLSX (on the bank’s website or app, look for “export transactions”). In Accounts & Cards › Bank Statement Check, the app finds the date, description and amount (or debit and credit) columns by their names, in 9 languages, and works out whether dates start with the day or the month. Transactions you already logged are linked by themselves; it only asks about what is doubtful or new. Cash withdrawals and deposits are recognised. It is optional: you can log everything by hand. It also reads the PDF statement and checks each line against the balance.

**How do I manage piggy banks (rename, archive, delete)?**
→ Accounts & Cards › Bank and Cash — each piggy bank has a ⋯: there you rename it, say where the money is (bank, envelope at home, wallet, other) and whether the amount is approximate, set the counted amount, archive or reactivate it, create a plan, say whose it is and move money to another one. An archived piggy bank no longer shows when you log transfers, but its history stays. There is no “delete” because old entries point to it; archiving gives the same result without breaking anything. Archived ones stay at the end; in ⋯ move each up or down with the arrows, or tap “Highest Balance First”.

**How is the store card balance on a receipt read?**
The balance you used goes in as a way of paying: the total stays the price of the shopping. The balance earned on that purchase is kept on the card. What was already on the card does not count. In the Receipt Lab you see and correct both amounts before creating the entry. If the receipt repeats the balance earned, only the highest amount counts, never the sum; and the balance is only available from the day the receipt says.

**What if I add the same receipt again?**
The app knows it by the fiscal code on the receipt (or by date, time and total). It does not create a second transaction: saving adds to the first one only what was missing, such as card balance, categories or pantry items. What was already there is not replaced. For a transaction typed by hand that looks the same, tap “Complete the Existing Transaction”.

**How do I check the month against the bank statement?**
In Accounts & Cards open “Bank Statement Check” and choose the file from your bank. The app shows the difference in those days and one card for each point that explains it: what is missing, mistyped amounts, duplicates, or what was actually paid in cash. You settle each one with a tap and can always Undo. When none is left, tap “Mark as Checked”. What has not left the bank yet waits for the next statement. The file is not stored: if you close the app halfway, choose it again and carry on where you were. If an entry you already have shows up as missing, tap “Search in the App” and tick it, or tick the parts you split it into: the app learns the name for the next statements. A purchase recorded up to 15 days before the statement starts and only charged now (common online and abroad) is found too: with a matching name it is linked, with only the amount the app asks. If the bank only lets you export a few days, choose several files at once or use “Add Another File”: a repeated movement counts only once, and the app says if some days are in no file.

**How do I log a gift card with an expiry?**
In Accounts → Gift Cards and Expiry → “New Gift Card”: store, amount, deadline and who gave it. The balance goes into that store’s card and the expiry shows in the Agenda and in the alerts.

**Can one person have two piggy banks, one in the account and one at home?**
Yes. In Accounts & Cards › Bank and Cash, create one piggy bank for each place. In the ⋯ of each, choose where the money is and, under “Whose it is”, the same person: they show together, with the total. To take money from one to the other, tap “Move Money” in the ⋯ of the one it leaves, type the amount and save. It is a single entry and does not count as spending.

## Alerts and Review

**What is Review Month by Month for?**
While a month isn’t reviewed, the categories use the Excel totals. Once you mark it reviewed, they come only from the lines: it replaces, it doesn’t add, so nothing gets duplicated.

**What does the ⚠ counter in the top corner do?**
It shows how many alerts you have. Tap it to open Review and Alerts: expiring balances, pantry below minimum, review requests and must-buy items not yet bought. Each alert can be hidden for a while. Tap an alert to open what it is about (the entry, the list, the product…).

**How do I ask someone to review an entry?**
In the entry, open “More” and choose “Request Review”, then write what you're unsure about (for example “I don't know the category”). Whoever has access to finances sees the request in the alerts and in Review, opens it, fixes it and marks “Resolved”.

## Purchases and Debts

**What is Contracts & Deadlines for?**
Tracks the amount, loyalty period and renewal. Alerts you when the price goes up or the deadline approaches. You can also create them when logging an expense (More → Warranty). Big expenses that come around now and then (Christmas, holidays, insurance): how much to set aside each month so the budget isn’t caught off guard. Creates a savings plan with one click.

**I bought something for someone else. How is it recorded?**
In the entry, turn on “Joint purchase or made for someone else”, write who it is and press “First Person's Total”. The full amount leaves your account, but only your share goes to the categories (zero, if it is all theirs). The debt shows up in “Owed to Us”.

**They paid me back. How do I record it?**
In New Entry choose Reimbursement and pick the person under “Who pays back”. Under “Received in” say whether it went to the bank, a wallet or a piggy bank. The ✓ in “Owed to Us” opens that same screen already filled in. If you recorded the refund without saying who it was from, the app asks in “Owed to Us” whether that was the payment.

**What if they pay me only part, or too much?**
Part: the rest stays open until you receive it or press “Take Over the Rest”, which turns it into your cost under the purchase's category. Too much: it shows “in credit” and is deducted from that person's next purchase, or you press “Refund”.

## Transport

**How do I track fuel (price, consumption and forecast)?**
When logging a fill-up, open “More → ⛽ Fuel” and enter the liters (on a scanned receipt, the app fills them in by itself). If you also enter the odometer km, the app calculates consumption in L/100 km. Under Contracts & Deadlines → Vehicles you see the price per liter of each fill-up, the average, the consumption, the cost per 100 km and, from 3 months of data, the monthly spending forecast. With several vehicles, pick the vehicle on each fill-up.

## Finance & Taxes

**How do years work? Does the app continue after 2026?**
Yes, with no limit: each new month appears by itself, including at the turn of the year, and the month pickers are grouped by year. Nothing you logged moves.

**Which averages does the app show and how do I compare years?**
In Finances: “12-Month Average” uses the last 12 months with data (empty months are ignored); “2027 Average” uses only the months of the current year; earlier years have their own average. In “Compare”, “2027 vs 12 Months” and “2027 vs 2026” (same months) show, per category, how much more you are now spending (red bar, on the right) or less (green, on the left): useful to see the effect of taxes, income tax withholding, prices and salaries at the start of the year. The “Monthly Trend” shows spending month by month, with the current year highlighted.

**Which year does the income tax view show?**
Invoices with a tax ID are grouped by tax year. Until June the app shows the previous year first (the one for filing the return); you can pick another year in the selector.

## Suggestions

**Can I delete my suggestions?**
Yes. In Help and Suggestions, each suggestion has Delete, and with two or more there is Delete All Suggestions; the first tap only asks, the second deletes. They are deleted from this phone only (suggestions never sync). An email already sent stays in the inbox it went to, and deleting does not give back the limit of 3 per hour.

## Sync

**What does a teen or child account sync?**
Everything they do is saved on their own phone and synced like any member's. With the Lists role (the usual one for children and teens) they see the shared lists and can add and tick items and products; new lists, expenses and household settings are refused: a notice appears and the change is undone on that phone. With the Member role they can also create lists and log their own expenses, which adults can see. Only adults change household settings. Appearance, language, country and currency stay on each phone.

**Does sync use a lot of data or battery?**
Very little. Each sync sends only a small file with what changed since the previous one (one entry, one movement, one setting); the whole log is rewritten only now and then, to tidy up, preferably on Wi-Fi. When checking, only what is new is downloaded: if nothing changed, nothing is downloaded. Two automatic syncs are at least 2 minutes apart (10 on mobile data) and, if every destination is waiting after a failure, nothing runs. In Settings › Sync › “On Mobile Data” you choose Only Small Uploads (default), Everything, as on Wi-Fi, or Wait for Wi-Fi. Checks only run while the app is open and online, and space out when there is nothing new. “Sync Now” always reads everything.

**I see repeated entries or products. How do I remove them?**
In Settings › Sync, tap “Remove Repeated Items”. The app lists the groups of identical items; untick anything repeated on purpose and confirm. One copy of each stays and the others go on every device at the next sync. “Put Removed Back” undoes it.

**Can I save in more than one place and choose the order?**
Yes. In Settings → Sync and Devices → Sync → Sync Destinations, each position (1st, 2nd…) has a list where you choose the type; picking one opens its configuration, with “Save” and “Test”. Use the arrows to change the order. The app writes to all of them, one after another.

**What happens if a destination is down?**
The app doesn’t stop: it writes to the others, records that one as pending and retries on its own (by default after 2 min, then 4, 8… up to the ceiling you choose). When it comes back, it receives everything it missed. If none responds, you see a warning and the data stays safe on the phone.

**When do I get sync alerts?**
If updated data has been waiting to be sent for more than 1 hour, “Not synced since…” appears on the main screen with the date and time of the last sync. If a destination stays unreachable for more than 24 hours, you get its own notice. Tapping “Try Now” forces a new attempt.

**Which destination types can I use and which are safe?**
Nextcloud/ownCloud, pCloud, Koofr, Hetzner Storage Box, NAS (Synology/QNAP), your VPS or server (WebDAV with HTTPS), S3-compatible (Backblaze B2, Cloudflare R2, MinIO, AWS…), Google Drive, OneDrive and Dropbox. Everything that leaves the phone is encrypted with the household key, so the provider can’t read your data. Only https:// addresses are accepted (http:// only on the local network). Use a user or key just for the household.

**How do I connect pCloud?**
Choose pCloud in a position, the region (Europe or US, your account’s), the folder (create it first in pCloud), the account email and password, tap Save and then Test. If you have two-step verification, pCloud asks you to confirm the sign-in by email.

**How do I use my VPS or server as a destination?**
Choose VPS / Own Server (WebDAV with HTTPS: Caddy, nginx, Apache, rclone serve webdav) or S3-Compatible (MinIO). Enter address, folder, user and password (or key), save and test. SFTP/SSH is not supported: apps can’t use it without an intermediate server.

**I connected OneDrive (or Google Drive) on one phone. Do I have to connect it on the others?**
No. On the next sync, the household’s other phones receive the encrypted connection and start using that destination on their own; a phone that joins later gets it in the welcome code. The app only asks for its own private folder in that account, which holds the encrypted files everyone already shares. To stop sharing, turn off “Share with the Household’s Other Phones” on the destination, in Settings › Sync. If someone leaves the household, revoke the app’s access in your account and connect again: the others get the new connection. Each household chooses: “One for the Whole Household” (default) or “Each Phone Its Own” (everyone signs in to their own account and nothing travels); only an administrator changes this choice. An administrator does not see the sharing box: they use this choice.

**Why does it say the clocks differ when the devices are in different time zones?**
The time zone does not matter: the app compares the real instant (the same everywhere in the world), so a phone in Spain and one in Portugal agree as long as each has its own time zone right. The warning only appears when one device's instant is wrong, and a difference of exactly 1 hour is almost always a wrongly chosen time zone or a time set by hand. On both devices, in Settings › Date and time, turn on automatic date and time and automatic time zone, then show a new code.

**How do I add a device or a person with a QR code?**
With both devices side by side, the same place on both: Settings › Link a Device. The new device (phone, tablet or the online version) shows its code; the administrator's or manager's device opens the camera, reads it, checks the number is the same on both screens and picks who it is (Another Device of Mine, A Person in the Household or Replaces a Phone); then the new device reads the welcome code (it may change by itself, in several parts). The new device gets the household key, the member list and the sync destinations, and sync starts by itself. Two codes are needed because a single one carrying the household key would let anyone who photographed it read your data. For someone far away: Other Ways › The Person Is Far Away: Send an Invitation. When the code has several parts, it changes about once a second: tap it to stop it and use ‹ and › to show the part the other device says is missing.

**What does “Another Device of Mine” do?**
It adds a tablet, a second phone or the online version as you: what it records counts as yours, with your role (an administrator who is not the owner gives it manager; a manager gives it member). Your Google Drive, OneDrive or Dropbox sign-in does not travel; the app reminds you to sign in on the new device if you use them. The new device also takes your language, theme, icon and text size, skips the First Steps and, if you use a lock, offers to turn it on there with one tap (never by itself).

**The phone says it cannot read the household keys. What do I do?**
It happens when Android invalidates the phone’s key store (for example after changing the screen lock or restoring the phone). In Settings › Sync, first tap “Try Again”. If it stays, “Rejoin This Phone” deletes only the unreadable keys; then an administrator shows the QR code in “Link a Device” and the phone joins again. The data on the phone and in the cloud is not lost.

**I added a household member and they don’t see the movements. Why?**
Two possible reasons. Right after joining, her phone only receives the household keys when an adult's phone syncs once (her Home says “Waiting for the household keys” and tries again by itself). After that, what she sees depends on the role: administrators and managers see all the finances; members see their own and those of people below them. Since v0.89 there is no need to wait for the phone of whoever logged it: any phone with access passes the changes on to whoever is entitled to them. To change what she sees, in Settings › Sync, in the list of people, choose Manager or Administrator next to her name; or, under “Who Sees the Finances”, choose “Shared”, and members also see all the finances, the old ones too.

**Can I save or restore only part of my data?**
Yes. In Settings › Copies and Recovery, “Backup by Section” exports the sections you choose (lists, pantry, expenses, accounts, plans, meals, agenda, vehicles, people…) into one file, or one file per section. To restore, pick any backup or section file: administrators can restore Everything or tick only the sections they need; managers restore household sections; members with the Lists role cannot restore. If the file has several members you can bring back only the entries of the ones you tick (nothing is deleted). Roles, permissions, share links and approvals are never restored from a file. A file from another household, or a restore into a synced household, needs your confirmation, and you can open it as a separate household instead. A safety copy is kept before every restore.

**How is my data protected against loss?**
Every change is saved on the phone first, so nothing depends on the network. A damaged file is restored from the daily copies (3) or the copy taken before each update. Sync only merges, it never overwrites, and "Undo Last Merge" reverses the last one; with two or more destinations each one holds the full household. On top of that, the Android app saves a verified backup file once a day (7 rotating files in Documents/SmollSpenda/auto, kept even if the app is uninstalled), and Settings → Data shows what is protected and warns when it isn't. To be safe against losing the phone, keep sync on or copy those files to another place now and then. If someone deletes or damages the household files at the destination, the phones put them back and the app tells you.

**The same person appears twice. What do I do?**
An administrator opens Settings → Household and People → People in the Household. Above the list the app asks whether they are the same person: “Same Person: Join” leaves one record, with the restrictions of both, and both phones record as that person. If they really are two people with the same name, choose “They Are Different People” and the app does not ask again.

**How do I use the app 100 % offline?**
In Settings → Sync and Devices → Sync → Offline Mode, turn the mode on (until you turn it off, or for 1 hour, 1 day or 1 week). Sync, linked accounts, online AI and downloaded readers are switched off. You choose whether the app may notify you of new versions, update itself or stay completely silent. Backups and exchange by file keep working.

**How do I merge data from several phones without internet?**
In Offline Mode → Data Exchange by File: each person taps “Create Exchange File”, passes the file to the others (cable, card, message) and everyone taps “Merge Now”. Everything is encrypted and permissions still apply.

**Can I use the app on a computer with my phone's data?**
Yes, like the old WhatsApp Web and with no server. On the computer, open the online version: Use With the Phone. On the phone: Settings › Link a Device › Other Ways › Link to a Computer › Read the Computer's Code; then hold the phone's code in front of the computer's camera (or paste its text). The full app opens on the computer with the phone's data; what you change there is saved on the phone and synced from it (or only kept there, if the phone is offline only). Both must be on the same network and the phone app open with the screen on; while linked, the phone shows a linked screen so nobody edits on both sides. The session ends after 20 minutes without use, after 12 hours or when either side ends it; to come back, a new code.

## Security

**Where else can I use QR codes?**
Authenticator: in Settings › Security, Use Authenticator › Show as QR, and your authenticator app adds the account by scanning it. Shared list with another household: the invitation and each update have Show as QR, and the other phone uses Read QR instead of copying and pasting. A welcome code made for an invitation at a distance can also be shown as QR and read by camera.

**What do I do if I forget the PIN or biometrics break?**
With biometrics, Android also accepts the phone PIN or pattern, so you do not need another. When you turn the lock on, the app shows a recovery code (once): keep it outside the phone. On the lock screen, "I Can't Unlock" accepts that code (or the authenticator code, the admin PIN or a backup code) and turns the lock off without deleting anything. You can create a new code in Settings › App Lock. Only if you have none is deleting this phone's data left: the app tells you first whether there is a copy to restore it.

**Who can open my backup copies?**
With a copies password, only you. Set it in Settings › Backups and Recovery › Is Your Data Safe?. The app encrypts new copies and also the older ones in Documents/SmollSpenda. On this phone they open without asking; on another one they ask for the password or the vault's recovery key. If you lose both, nobody can open them. Each phone has its own. The CSV file for Excel always stays readable.

**Do I need to create a new Recovery Vault every time?**
No. You create it once and keep the key. After that, “Save Vault File” gives you the up-to-date file, which opens with the same key, and “Test My Key” tells you whether the one you wrote down is right. The content of the file always looks different because it is encrypted again each time. “Change the Key” is only needed if you lost it or someone saw it: the earlier one no longer works for new vaults, but an old file still opens with the key it had.

**How do I unlock the app? And what if I restore a backup?**
Biometrics or PIN, only on this phone. When you restore a backup or pack, the lock is reset, so nobody gets locked out of their own app. The authenticator PIN (administrator) is something else: it confirms sensitive actions.

**I lost my phone. What do I do?**
In Settings → "Lost a Phone". If it was yours (and you are an administrator): restore your identity on the new phone with the vault and recovery key, then tap "Invalidate the Lost Phone". If it was another member's: remove them right away (the keys rotate) and, when they have a new phone, invite them and on approval choose «Replace the Phone of …»: they keep their history. If it was the owner's and there is no vault, the heir uses the succession key. No cloud needed: the steps travel in the household's signed record and reach the other phones on the next sync or exchange file.

**How does someone join the household, and why is it safe?**
1) An administrator (or a manager, for lower roles) generates an invitation in Settings → Link a Device → Other Ways → The Person Is Far Away: Send an Invitation: a code and a password, to send through two different channels. It is valid for 48 hours and for one person, and it does not contain the household key. 2) On the new phone, paste both: the app shows a request and a safety code. 3) The administrator pastes the request, asks the person to read the safety code by phone call or in person, confirms it matches and chooses the role, or «Replace the Phone of …» if it replaces a lost phone. 4) The administrator sends back the welcome code: only that phone can open it. Someone who intercepts the code and the password gets nothing readable and cannot join without the administrator confirming the safety code. The welcome code also gives access to the household folder: the invitation itself never does.

**Can I use the app on two phones or a tablet with the same account?**
Yes, with the same role and no conflicts: every device of yours joins what the others wrote before sending. The simplest way: on both, Settings › Link a Device; the new one shows its code, the one you already use reads it and picks Another Device of Mine. Without the other device nearby: on the one you use, Send the Vault to My Email (in Copies and Recovery); on the new one, Copies and Recovery › Restore a Copy › Recover With the Vault, with your recovery key. Don't use “Replaces a Phone” for this: that one switches the old phone off.

**How do I turn on the AI (for receipts, savings coach, recipes)?**
Settings → Smart Features → Add Account. Pick the service (Google Gemini is free and the easiest), tap Open the Key Page, create a key there, come back and tap Paste, then Test and Save. The app only saves the account if the service answers, and says what to fix if it doesn’t. Name, model and address are filled in for you (Advanced Options is only for experts).

**I have several AI accounts. Which one answers, and what if it fails?**
In Settings, Smart Features, the order of Your AI Accounts is the priority (▲▼ to change it). Under Who Does Each Task you can put one account first for one tool, for example Gemini for recipes; the others follow the global order. If an account fails (limit, network, key, unreadable answer) the next one answers by itself, and the result says who answered. Each AI result has Ask Another Model: after you confirm, the next model in line replaces the current suggestions; if none answers, the current ones stay.

**Does my Claude subscription (Pro or Max) work for the app's AI?**
Not directly: the subscription covers claude.ai only, while an API key from another app is billed separately, per use. For free, use a Google Gemini key (Settings → Smart Features → Add Account). To use your Claude subscription, read receipts in the Receipt Reader (claude.ai) and import them: Movements → New Entry → Import.

**The AI gave an error or Paste doesn't work. What do I do?**
Overloaded (503): the app already retries once; wait a minute and try again. Free limit reached: wait a few minutes or add another account. Key refused: copy it again, without spaces. Unknown model: in Advanced Options clear the Model field. If Paste is blocked, press and hold the key field and choose Paste; no permission is needed.

**How do I read receipts with my Claude subscription?**
Movements → New Entry → Import. Tap New Key and Save Context File. In the Receipt Reader (an artifact in claude.ai, source in the project's tools folder) type the key, load the context file, send your receipts, review them and export. Back in the app, tap Choose File and import: the entries appear split by category. The key works once and is forgotten after the import; the reader forgets everything after exporting. If a receipt needs fixing, tap Fix Receipt: it opens in the normal form, you correct lines, categories or total, and saving returns you to the list. Differences of a few cents are added automatically as an Adjustment line.

**How does the Receipt Reader fill the Pantry?**
Each line of food, drink, hygiene or cleaning comes marked as Pantry, with units and quantity or weight. In the reader you can tick or untick the Pantry box and fix the numbers. Items sold by weight that are really pieces (burgers, sea bream, sausages) count in units and keep each piece's approximate weight. On import the items go into the Pantry together with the entry. Water, electricity, gas or internet bills show only the total, with no Pantry.

**How does the Receipt Reader avoid duplicates?**
There are two checks. In the app, on import, each receipt is compared with your entries (same amount, up to 3 days apart, similar name): you can Complete the Existing Entry (your quick entry stays as the base and receives the split by category and the Pantry items), Add Anyway or Skip. In the reader, if you save the Context with Recent Entries, the receipt is compared as soon as it is read. The normal context carries no entries, for those who prefer more privacy. And when you enter something by hand, the app warns if an identical entry already exists. The normal context carries only categories, theme and language. The context with entries also carries date, amount and name of the last 60 days of expenses (encrypted), so the reader can warn when a receipt is already in Movements. Choose the level of privacy you prefer; the app always checks on import.

**How do I hide the numbers on Home, for instance to show the app to someone?**
Tap the eye at the top of Home: the cards close up, only dots stay (red for urgent, yellow for warnings) and the amounts on the tiles turn into dots. To show them again tap the eye; if the app has a lock (PIN or biometrics) it asks for it first, and if not it just opens. The cards themselves start collapsed: tap a title to open it. Settings, Security and Access has a Discreet Mode that also hides amounts in the rest of the app while the eye is closed. This is kept on this phone only.

**What happens to the keys when someone is removed?**
When a member is removed, the administrator rotates the household keys (a new "epoch"): only active members receive the new key. The removed person can still read what they already had but nothing new. A phone that has been offline for weeks catches up on all epochs at once when it returns.

**Can I rotate the keys without removing anyone?**
Yes. In Settings → "Rotate the Household Keys" (administrator only). Use it if you suspect a key leaked. It is wise to have two administrators and a named heir so the household doesn't depend on a single phone.

**Who is the household owner and what does that mean?**
The owner is the person who created the household. Only the owner creates, demotes or removes administrators, hands over ownership or deletes the household from the cloud. No administrator the owner promotes can remove, demote or change the owner's key, and nobody can promote themselves. An administrator can only step down if another one has already synced.

**What if the owner loses their phone or can no longer act?**
1) With the vault and recovery key, the identity is restored on a new phone ("Lost a Phone"). 2) If the owner named an heir (an administrator) and kept the succession key, the heir types that key and becomes the owner, then removes the old one and rotates the keys. 3) Without either, the administrators keep running the household but nobody can add or remove administrators: one administrator leaves the household keeping the data, creates a new household and invites everyone.

**Can I hand the household over to someone else?**
Yes. In Settings → "Household Ownership" → "Hand Over Ownership", to an administrator who has already synced. You stay an administrator, but an ordinary one.

**Do I have to use a lock or a code?**
No. The app lock (biometrics or PIN) and the code for admin actions are optional for everyone, administrator included. Without them the app warns you of the risks (anyone who picks up the unlocked phone sees and changes everything) and lets you carry on at your own risk. You can turn either on at any time in Settings.

**Is the link between the computer and the phone safe?**
It is a direct, end-to-end encrypted link (WebRTC with DTLS); each side only accepts the certificate whose fingerprint came in the codes, and both screens show the same check code. Nothing passes through a server and nothing is written on the computer. The computer never gets the household key, the cloud passwords or the identity, so it cannot approve members or change sync. Limits: whoever sits at the computer during the session sees what your role sees, so end the session when you leave; and the page comes from the online version's address, so use the official one. While linked, the app lock on the phone is paused (the phone only shows the link screen, with “End Session”) and the app locks as soon as the session ends, on either side and for any reason.

**How do I show my finances to someone without giving access to the household?**
With a Read-Only Visitor file: Settings › Other Households and Sharing. Choose the areas, whether to hide amounts or descriptions and for how many days it opens. The app makes an encrypted file and a password: send the file and tell the password another way. The other person opens it in the app or in the online version, with nothing to install, and cannot change anything. What you do not share is not even in the file. It is a snapshot of that day: it does not update and, once sent, it cannot be taken back.

## Notifications

**Which alerts can the app give while it is closed?**
Contract, warranty and vehicle deadlines and pantry expiry dates; the day’s planned meals; and, if you pick a Shopping Day, a reminder of what is on the lists and what needs restocking. Turn them on in Settings › Alerts with the App Closed, with the 🔔 button of a meal plan, or in the ⋯ of a shopping list. Each phone chooses its own, and by default the lock screen shows no details. Phone (Android) only, not the online version.

## Savings

**Does SmollSpenda give financial advice?**
No. SmollSpenda is not a financial, investment or tax advisor, an accountant or a lawyer. Budget Health, Possible Savings, the suggestions and the AI advice are automatic, informational calculations made only from what you enter: they can be wrong or incomplete and do not know your whole situation. You decide what to do; for important decisions (loans, investments, taxes, contracts), talk to a qualified professional. The Terms of Service explain this in detail.

**I already have savings. How do I link them to a plan with a target?**
In Accounts & Cards, on the piggy bank, press “Create Plan”. The plan opens already linked to that account: you set the target and the deadline (the monthly amount is optional). What is already there counts toward the target right away.

**Can I stop a plan without losing what I've saved?**
Yes: “Stop” halts the monthly transfer, but the account and the amount stay as they are. “Resume” continues from the current amount, without counting the stopped months as late. “Cancel Plan” is what closes the plan and asks where the money goes.

**How does the app suggest where to save, without AI?**
In Savings (home screen → 💡 card) the app uses only calculations made on your phone, over the last 12 full months: categories that went up (compared with the same period last year or with the earlier average), caps for the biggest flexible expenses, contracts worth comparing (energy, telecoms, insurance, bank), subscriptions and duplicates, cheapest fuel station, pantry waste, food goal and protein swaps. Each measure shows the estimated saving per month and per year.

**What are essential, flexible and protected categories?**
The app classifies each category by keywords and you can correct it in Savings → Essential, Flexible or Protected. Only flexible ones get cut suggestions; essential ones (rent, water, electricity, health, supermarket…) only get price or provider comparison suggestions; protected ones (tithes, offerings, missions) are never touched. Only your corrections are stored.

**How does the protein swap work?**
Using the items from receipts (the app reads them or you paste the text) it calculates how much you spend per month on red meat, pork, poultry, deli meats, fish, canned fish, eggs and legumes, and what 100 g of protein from each costs. It proposes swapping a part (25%, or 35% if you pick “Save More”) for a cheaper source with the same protein and shows kilos and euros. It can put the items on the Shopping list. It respects your food priority and active diets. Without scanned receipts, it uses approximate reference prices, marked “ref.”.

**How do I set goals and see the result of the measures?**
In Savings → Goals you set how much you want to save per month and/or the food budget, and the food priority (balance, save more or eat healthier). When you tap “I’ll Apply It” (or “Set Cap”) the app stores that month’s average and, in the following months, shows how much you really save under Applied Measures.

**How do I use AI for savings advice and what is sent to it?**
It is optional and starts off. An administrator enables it in Settings → Artificial Intelligence → What SmollSpenda Allows (Savings Coach), the person needs the “Use AI” and “Activity and finances” permissions, and the device needs an AI account (Lite or AI+ level). You choose the rigor (Basic, Detailed, Maximum only on AI+) and can see exactly what will be sent before asking: only aggregated numbers and names of categories, subscriptions and items, never people’s names, tax IDs, IBANs or notes. The AI may ask for more data: you answer and the answer goes into the next analysis.

**What data makes the suggestions better?**
More months of activity (with 12, it compares with the same period last year), supermarket receipts with the items read, liters in fill-ups, subscriptions tracked in Contracts, a goal set and categories well classified. The “For More Complete Suggestions” section says what is missing at any moment.

## Plans

**Are diet plans medical or nutrition advice?**
No. Meal and diet plans put together recipes from the app’s library for the dates, people and goal you choose; they do not know your health and do not calculate calories or nutrients per person. They are general, automatic suggestions, not medical, nutrition or dietetic advice. With an illness, allergies or intolerances, pregnancy, children and teenagers, or weight goals, talk to a doctor or dietitian before following a plan.

**What is the Agenda for?**
The Agenda is the household meal calendar: it shows, day by day and meal by meal (breakfast, lunch, snack, dinner), what is planned to cook, from 7 days back to 21 ahead. It is fed by meal plans, diet plans and recipes scheduled by hand in the Pantry. When you schedule, missing ingredients go to the Shopping list; “Cooked” deducts from the pantry.

**How does the General Agenda work?**
Shows meals, contracts, warranties, vehicles, loans, expiring card balances, fixed bills and your reminders in a single calendar. You browse by month and year (« ‹ › »), filter by type and tap a day to see only what’s there. Only meals and reminders are stored; the rest is calculated on the spot from the data you already have, so it takes no space. _(the app has a diagram for this)_

**How do I export the agenda to my phone’s calendar?**
In the Agenda, under “Export and Sync With Calendars”: choose the types and download a single .ics or one per type, and open it with Google, Outlook or Apple Calendar. With a household folder you can publish the calendars and let them update on their own. The files are not encrypted, so they go out with generic titles unless you turn on the details.

**Can a family reminder show up in the Home alerts?**
Yes. In Plans → Agenda, tap Reminder (a doctor's appointment, a shopping day, a sale…), choose the date, optionally the time and the repetition, and in «Alert on Home» how many days before it should appear (on the day, 1, 2, 3, 7, 14 or 30 days). From then until the day it shows in the Home alerts, with ✕ to hide it for a while; each person can turn the Reminders alerts off in their alert settings. Reminders sync with the household like the other entries, and with notifications on the phone warns you on the same day you chose.

**What happens to the shopping list when I plan meals?**
When you approve a meal or diet plan, the app adds to the list only what the pantry is missing. If the product was already on the list, your quantity stays and the plan’s is added (2 kg + 550 g = 2.55 kg). If you swap, remove or free a meal, or end the plan, only the part meant for it leaves the list. If meals are already scheduled on those days, the app asks whether to keep or replace them.

**How do I create a meal plan?**
In Plans → Meals, tap “New Meal Plan”. Choose the start, the length, the meals, who eats and where the ingredients come from, then tap “See Proposal”. You see the proposal before anything is scheduled; “Approve and Schedule” schedules it. If those days already have meals, you can “Replace All”, “Keep All” or “Choose One by One”.

**How do I create a diet plan?**
In Plans → Diet, tap “New Diet”. Choose the goal and diet type, the days and who follows it; mark allergies and intolerances in “Allergies and Restrictions”. Check the proposal and approve. Then answer “Did You Follow It?” on the diet card and the app adjusts the next meals.

**How do I change a recipe?**
Tap the meal in the proposal, on the plan card or in the Agenda. The recipe opens with the ingredients you have (✓) and the ones missing (○). Under “Swap for Another”, tap the recipe you prefer; each one says how many ingredients are missing. The shopping list follows.

**What does “Free Day” do in a diet?**
It is for birthdays, guests or eating out. On the diet card tap “Free Day”, pick the day and the whole day or one meal, then “Make It Free”. Those meals leave the diet and the shopping list. To undo, tap the ✕ of that day under “Free Days”.

## Settings

**Where is each setting?**
Settings are grouped by what you want to do, with one tile per group: tap a tile to see only its settings (the ← arrow at the top, or the back gesture, returns to the tiles; search looks in all of them); every function has one place. Household and People: the household and meal times, people, members, ownership, vehicles, other households and sharing. Look and Alerts: language, theme, text size and alerts. Categories and Rules: categories, tags, tithe and IRS. Smart Features: AI and receipts. Security and Access: app lock, confirmation of admin actions and who sees the finances. Sync and Devices: Link a Device (add a phone, tablet or computer) and Sync (destinations, offline mode and exchange by file). Copies and Recovery: whether your data is protected, Back Up Now, Restore a Copy and Lost a Phone. App Updates: version and updates. Advanced: deleting data.

## Expense

**How do I record a tip?**
On a restaurant, hairdresser or barber, wellness, garage or taxi expense, tap Tip and enter the amount you gave (already included in the total paid). That amount counts under Generosity and the rest stays in the expense’s category.

## Delete and Reset

**Can I delete only part of the data?**
Yes. In Settings → Advanced → Reset and Delete Data you choose where (Only on This Phone (Local) or Household Data (Each Section on Its Own)) and then the section (for example only the Pantry or only Expenses). Before deleting, the app keeps a copy; each section shows what ceases to exist and where copies may still exist.

**What's the difference between deleting locally and deleting the household?**
Local only touches this phone (useful if an update goes wrong). Household data is deleted for all members, within what each role allows. Only the administrator can delete the whole household. _(the app has a diagram for this)_

**What is forced deletion?**
For emergencies (lost phone, someone who left the household). The administrator marks the destination and, when each phone syncs, it deletes everything by itself without asking. Phones that are off only delete when they come back online; exported backups are not deleted.

**Who can delete what?**
Appearance, lock and AI: everyone, on their own phone only. Household sections: manager and administrator. Roles, what each person sees, who sees the finances, who uses the app and deleting the household for everyone: administrator only. The app hides what your role does not allow and refuses it anyway.

## Tags

**How do I rename or delete a tag?**
In Settings → Tags (manager and administrator). Renaming changes it in all entries and members. Deleting removes the tag from all entries; internal codes are never reused.

## Shared Lists

**What happens if the other household deletes the list?**
If the household that created the list deletes everything, the other household is notified on the next sync: with normal deletion the list stays only with them; with forced deletion it is removed. The shared folder needs to be reachable.

## Diagnostics

**Something does not work. How do I send the details so it can be fixed?**
At the bottom of this Help is Diagnostics. Tap Copy Report and paste it into a message, or Save File to send it as an attachment. The report has the version, device, space used, startup and sync state and the latest errors. It carries no passwords, keys, PINs, names, amounts or addresses, so it is safe to share. Read it before sending if you like.

## Real Balance

**How is the real balance calculated?**
Bank + physical cash (other currencies at the rate you give; without one, dollars count 1 to 1 and the rest are left out) + what is due this month. Cash places are optional and only count where the money is. _(the app has a diagram for this)_

## Backups and Recovery

**Where are the backups and recovery?**
In Settings → Copies and Recovery, all in one place: the protection status with Back Up Now (file and destinations at once), Restore a Copy (automatic copies, a file, the vault or another member's copy) and Lost a Phone. Deleting data does not delete copies already made.

## SmollSpeak

**What is SmollSpeak?**
It is the language of the app: every screen, card, button and entry has a name that does not change with the language or the version, for example accounts/bank. Use it to tell someone, or an AI, exactly where something is. Paste one of those names in the search of this Help and the app opens the place; you can also type the words, for example “wallet”. Export Skill makes a file that teaches these names to an AI (Claude or another one compatible with Agent Skills). The skill has no household data. After updating the app, export it again so that it knows what is new.

**The sums do not add up: how do I send my data to be checked?**
In Help, under SmollSpeak, tap Save Report and send the file to whoever will check it, for example with the bank statement. The report says the version of the app and explains every field, so it can still be read later. It has people, accounts, cards, rules and entries; keys, PINs, passwords, card numbers, sync, children, meals and health are left out. If whoever gets it does not need the names, tick “Replace Names with Codes” before saving: amounts and dates stay. Only those who manage the settings see this button.

**I was sent an adjustment file: what does it do?**
It brings the corrections that someone, or an AI, worked out from your report. In Help, under SmollSpeak, tap Open Adjustment File. The app shows each correction with what is there now and what it will be, and how the balances change. Nothing is touched until you tap the button to make them, and it is all or nothing: if one no longer fits, because the entry changed after the report, none is made. The same file does not go in twice. Undo stays in the same place until you apply another file, on the phone where you applied it. Only administrators and managers who see the finances have this button.

## Updates

**How do I update the app without connecting to the internet?**
Download the new file (.apk) elsewhere, copy it to the phone and choose it in Offline Mode → Update the App Manually. The app compares versions, tells you whether you can install over it or should back up and restore, and opens the Android installer. Your data stays.

**Can I install an update over the current one, or do I have to back up and restore?**
In Settings → App Updates → Update the App Manually, the app tells you whether the file fits. As a rule you install over it; only when your version is very old, or when jumping several major versions, is backup and restore better. In any case, the app converts old data to the new architecture by itself and saves a backup copy first.

## Getting Started

**Is there a first-time setup wizard?**
Yes. On a new install the app opens a short wizard: language and currency, examples or start empty, your name and the other people in your household, where your data is kept (only on the phone, synced or 100 % offline), a first step and a basic tutorial. You can skip it and review it any time in Help → Setup Wizard. If the app closes midway, the wizard opens again until you finish or skip it.

**What is the First Steps card on Home?**
After the setup wizard, Home shows three steps: log an entry, create the shopping list and add a contract or bill. Each opens the right screen, ticks itself when done and the card disappears when all three are done. Hide removes it earlier. In Simple Mode the contract step is left out.

**What is Simple Mode?**
An optional mode that keeps Home and the bottom bar to Entries, Lists, Pantry and Finances, plus alerts, Settings and Help. Accounts and Cards, Tithes, Contracts, Plans and the extra cards on Home are only tucked away, not deleted: data keeps syncing, forms work, and an alert or a link still opens them. Choose it in the setup wizard or in Settings. Show Everything on Home turns it off.

**Can I use SmollSpenda in a browser?**
Yes. The online version is at ismaelmatoso.github.io/smollspenda-app and complements the phone app: use it to try things out, to send data from a computer to the household server or to show the app to someone. On the first visit you choose the language (the browser's comes preselected) and one of three ways in: First Time (a short tour), Demo Mode (an invented family to practise with) or I Already Use SmollSpenda. Change the language at any time with the 🌐 button. Data stays only in that browser, so keep a backup (Settings, Data). What needs the Android app does not appear online: fingerprint lock, alerts with the app closed, updates, Offline Mode and Google Drive, OneDrive and Dropbox; sync works with WebDAV or S3 servers that allow the site (CORS). It also opens a Read-Only Visitor file someone sent you.

**Can I try the app without my own data?**
Yes, in the online version: Demo Mode. It opens a separate household with an invented family, months of entries, contracts, a savings plan and meal and diet plans. Use it to practise or to show the app to someone. It does not sync, does not use AI and your own household is untouched. Reset Demo makes new data; Leave Demo Mode takes you back to your household. It is also in Settings, Online Version.

## Words Used in the App

**What is a piggy bank?**
An envelope inside an account to set money aside for a goal, such as holidays or taxes. The money stays in the account; the piggy bank only marks it as set aside, so it never counts as income or spending.

**What is the waterline?**
The level your money starts from: what the accounts held before your first entry. The estimate of what is left is the waterline plus the flow since then (income minus spending). Piggy banks and the waterline stay out of income and spending.

**What does Recurring to Post mean?**
Entries that repeat every month, such as rent, subscriptions or a plan's monthly transfer. Each month they wait there so you can adjust the day and amount and then post them as real entries.

## Busy Screen and Hints

**Why does the screen dim, and what does the icon at the top do?**
When an action takes a while (syncing, restoring, reading a receipt or statement), the screen dims and shows a spinner so accidental taps are blocked; it returns to normal by itself when done, or after 45 s with a warning. A second tap on the same button within half a second is ignored. Hold a button to see the name of its function. The icon at the top only appears when there is something to know: ↻ working, ⏸ destination waiting, ! failed; tap it to open the sync settings. When there is a new version, the alert on the Home screen has an Update Now button; while the update downloads, the screen dims and says “Updating…” until Android’s installer opens. Tap the icon to see which destination failed and why; it then opens the sync destinations in Settings.

## Appearance

**How do I pick today’s date quickly?**
Tap any date field: a calendar opens with a “Today” button. Tap it and the date becomes today; “Clear” empties the field and “Cancel” (or the Back button) closes without changing anything. In the entry form, “Today” also switches to the current month.

**Does the text size follow the phone’s?**
Yes, until you pick another. In Settings › Appearance › Text Size, “System” (the default) follows the text size set on the phone; picking one of the sizes fixes it, whatever the phone uses. To follow the phone again, tap “System”. A long title goes onto two lines instead of being cut.

**Can buttons show only icons or only text?**
Mixed shows icon and text. Icons Only hides the text where the icon is enough (hold a button to see its name). Text Only also drops the emoji in front of labels. The icon style follows the theme. Yes. In Settings › Appearance › Icons choose Text Only, Mixed or Icons Only. In Icons Only just the icon shows; the main button of each screen (the one that finishes the task, the most eye-catching), confirmations, tabs and filters, and buttons showing a value keep their text; hold any button to see what it does. Each theme has its own stroke: Cyberpunk thin with a glow, Kawaii thick and round, Fantasy and Clean balanced. The Home cards have their own pictures in each theme (Clean classic, Cyberpunk tech with neon, Kawaii cute in a bubble, Fantasy magical); in Text Only they keep the emoji.

**How do I change the app icon? Can I mix themes and icons?**
In Settings → Appearance, at the end of the theme list, you'll find “App Icon”. Turn on “Change the Icon with the Theme” so the icon follows the theme, or turn it off and pick any icon from the list (mix and match: for example the Cyberpunk theme with the Base icon). Each icon has a light and a dark version: under “Version”, Automatic uses the light one in light mode and the dark one in dark and OLED modes (or forces one of them). The preview shows the app and the home screen. On Android the home-screen icon really changes; on iPhone and in the web version it changes only inside the app and in the browser tab. It is a setting of this phone. Each icon has a light and a dark version: on Automatic, light mode uses the light one and dark and OLED modes use the dark one. You can combine any theme with any icon. On Android the home-screen icon changes too (when you leave the app, so the open screen is never closed); on iPhone and in the web version it changes only inside the app and in the browser tab. _(the app has a diagram for this)_

**Can I read receipts in another language?**
Yes. The built-in reader recognises receipts in Portuguese, English, Spanish, French, German, Italian, Dutch, Ukrainian and Russian, whatever language the app is in. For another language (Chinese, Hindi, Arabic, Polish, Turkish…) the app detects it from the text, warns you and lets you confirm the language; with AI on, it reads the receipt in any language. A photo without AI is not read as text: only PDFs or pasted text.

**How do I teach words from another language?**
While reading a receipt, pick the category of a line: the app keeps the most telling word of that line for the receipt's language and recognises it next time. In Settings → Smart Features → Receipts → "Receipt Words" you can see, add or remove words per language. Your words take priority over the built-in ones and are shared with the household.

**Which languages is the app in and how do I change it?**
Portuguese (Portugal), English (US), Spanish (Spain), French, German, Italian, Ukrainian, Russian and Dutch. On first launch the app uses your phone's language; if it isn't one of these, it uses English. To change: Appearance → Language. The app reloads and your data stays. Names you have already saved (categories, lists, items) are not translated: they are yours.

**What happens to my data and plans if I change the language?**
Nothing is lost: only the screen language changes. What you typed (names of lists, products, plans, accounts, notes) stays exactly as you wrote it. The names the app ships with (categories, recipes, ingredients, meal times) and the texts it generates, such as “Plan: Holiday” on automatic transfers or the default name of a meal or diet plan, appear in the new language. Entries already logged are history and are not rewritten. Amounts, dates and currency do not change, only how they are shown. At home, each person can use their own language on their own phone: nobody changes or translates the other's data.

**How do I change the country used for recipes and the AI?**
In Settings → Appearance → Country. By default it follows the language (English → United States, Portuguese → Portugal, and so on). Pick the country you live in: the app reloads and your data is not touched. You can also go back to “Automatic”.

**How do I change the currency (€, $, £, ¥, ₴, ₽, R$, Kz, CA$, A$, CHF, MX$, AR$, ₲)?**
In Appearance → Currency (or in the setup wizard). It only changes the symbol and formatting; values are not converted. The choice belongs to this phone.

**Is the appearance the same for everyone at home?**
Appearance is per device: each person in the household picks their own. Applies to the whole screen. Saved only on this device. Colors with meaning stay the same in every theme: green for income, red for spending, blue and yellow for piggy banks.

## Project Status

**🐞 Two Key Rotations at the Same Time**
If two administrators rotate the family key at exactly the same time, the member list can differ between phones. It is rare; rotate one at a time and check the member list afterwards.

**🐞 Invitations Are Approved Only on Their Origin Phone**
If that phone is off or lost, another administrator cannot approve the request yet. Create a new invitation from another administrator's phone.

**🛠 Family Reminders for Members with Only Lists**
Planned: members who only use Lists will see the family reminders on their Home, even without the agenda.

**🛠 Beta Update Channel (Optional)**
Planned, after version 1: receive test versions only if you want to.

**🛠 Translations Reviewed by Native Speakers**
Planned: native speakers will review all 9 languages before version 1. If you find a translation mistake, tell us.
