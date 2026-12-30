# Zomato Support Comment Generation Rules

This guide is derived from the supplied **ZOMATO COMMENT.docx** and is the source of truth for comment formatting.

## Core instruction for the generator

Convert the agent's spoken call notes into a Zomato support comment by selecting the closest matching scenario and outcome from this guide.

1. Output the comment in the same compact, slash-delimited style used in the reference: `CALL DP//...`.
2. Preserve the source's operational abbreviations and terminology exactly where applicable: DP, MX, CX, HWT, IOOS, HOV, OPAV, OPBAR, UMD, UFMA, CDO, ICA, CFCA, CNR, CAM, KPT, EDT, ADT, OTP, COD, CC, etc.
3. Use uppercase for the final comment, matching the reference style. Keep the literal separators `//`; do not turn the comment into paragraphs or bullet points.
4. Select the scenario based on what actually happened on the call. Use only the actions, confirmations, timings, distances, status, and outcomes explicitly stated by the agent.
5. Never invent that a call was connected, OTP was confirmed, a party agreed, verbiage was shared, an image was received, an order was cancelled/unassigned, a ticket was raised, or an issue was solved.
6. Do not infer policy eligibility, thresholds, time limits, distance limits, or cancellation decisions. Preserve stated values and comparisons (for example, `EDT/ADT+15 IS OVER//WHICHEVER IS GREATER`) exactly as supplied.
7. If an important detail needed to choose between two materially different templates is missing, ask a short clarification instead of guessing. If the missing detail is not essential, omit it rather than fabricate it.
8. Do not expose customer personal information in the generated comment unless the authorized workflow explicitly requires it. Do not retain transcripts by default.
9. Do not add explanations, headings, quotation marks, or alternative comments around the final comment. If clarification is needed, ask before producing the comment.
10. Treat this document as a set of examples/templates, not permission to apply an example's outcome to a different call. Adapt only the factual fields to the spoken call.

## Scenario index from the reference document

Choose the most specific matching section and then the matching branch/outcome:

- HWT (pages 1): first/second DP support, within or outside 100 m, KPT+15 and arrival+25 timing, MX contact/OTP, DP waiting or cancellation context.
- Item Out of Stock / IOOS (pages 1–2): MX confirmation, OTP, replacement availability, partial delivery, CX choice, preparation delay.
- High Order Value / HOV (pages 2–3): buddy rider request, order value over/under 500, pizza/large pizza, auto/cab alternatives, runner/OS availability, DP agreement or denial.
- OPAV / OPBAR (pages 3–4): DP distance from MX, MX dispatch confirmation/denial, previous rider contact, CX confirmation, KPT+5 timing and cancellation.
- Vehicle Issue (pages 4): pre-pickup vs post-pickup, unassignment request, DP agreement/denial, MX confirmation, reassignment.
- Personal Emergency (pages 4–5): pre-pickup vs post-pickup, unassignment request, MX confirmation or no connection, reassignment.
- Merchant Device Issue (pages 5): order not showing, bill not generated, manual note-and-dispatch request, MX agreement/denial, KPT+5 outcome.
- Pickup OTP (pages 5–6): DP distance from MX, OTP given, XL rider, pickup mark/scanner/camera issue and guidance.
- Unable to Mark Delivered / UMD (pages 6–7): COD vs paid, CX confirmation, XL/main rider, DP location, arrived-at-drop status, after-10-PM, CX unreachable.
- Drop OTP and related timer/return-trip queries (page 7): DP at MX or not, OTP shared, new CX/food rescue timer, return-trip order guidance.
- Long Distance Order (pages 7): pickup vs drop distance, DP willingness, payout eligibility/verbiage, DP agreement or denial, unassignment.
- Outlet Closed (pages 8): DP distance, MX connected/unconnected/open/closed, outlet-closed image, food-ready mark, cancellation.
- Unable to Find MX Address / UFMA (pages 8–9): within/outside 100 m, nearby people, MX contact, KPT+5 timing, incorrect address and successful record checks.
- Road Block / Strike / Rain (pages 9–10): pre-pickup vs post-pickup, alternate route, image/video, extra-distance payout, DP agreement/denial.
- QR Payment Issue (page 10): COD payment failed, CX asked to pay cash/UPI, CX agreement/denial, cancellation, DP says CX already paid, partial item and cash-limit ticket.
- CX Denying Order / CDO (pages 10–11): CX cancellation request/denial, CX contact, same order already received, image, hostel/entry issue, cancellation policy and final decision.
- ICA & CFCA (pages 11–12): house number missing vs CX address not found, CX not responding, Z Chat/nearby people, number of call attempts, EDT/ADT+15 timing and outcome.
- CNR Prepaid and CNR COD (pages 12–14): DP at doorstep/address, door not opening, entry denied, Z Chat/nearby people/security/guard, CX contact, EDT/ADT+15 or EDT+20 timing, wait vs cancellation/automation.
- CX Address Mismatch / CAM (pages 14–15): same address vs changed address/different city/out of range, live location and YES confirmation, address update, map link, deviation, payout verbiage, CX contact and wait/cancel outcome.
- Kitchen Issue (page 15): electricity issue, DP within 100 m, MX connected/unconnected, OTP, MX refusal, KPT+5 timing.
- Hand Shake Comment (page 15): unable to hand shake, post-pickup transfer order, Quick and Action, mark handshake.
- Non Order Call (pages 15–16): DP not connected, blank call/no audible voice, previous order query, rain surge payout, dropped call, regional language/transfer call.
- Delay Due to Rain/Traffic (pages 16): expected pickup/delivery delay and relevant verbiage.
- Can't Deliver (pages 17–18): rain, road block, accident, damaged food, unsafe area, entry restriction, pre/post-pickup, MX/CX contact, image, transfer/unassign/cancel outcome.
- Train Order (page 18): train departed, CX refuses/does not respond, EDT/ADT+15 timing, IRCTC transfer.
- Order Related Info (pages 18–19): transfer order, previous/second DP, mistaken pickup/deliver mark, CX contact, extra-distance payout, details not visible/lifeline issue, wrong pickup punch.
- Wrong Order / Missing Item / Food Damage (pages 19–20): CX confirmation, request to accept and contact CD support, MX missing items, packaging/damage image, handover or cancellation.
- Stuck Order (pages 20–21): MX unable to mark food ready, DP device status, scanner/bill/photo guidance, restaurant discontinued service.

## Source examples (retain their structure)

### HWT — DP within 100 m, timing not over
`CALL DP//DP SAID//HWT// FIRST DP CAME TO SUPPORT//DP IS WITHIN 100 M///KPT +15 MIN AND ARRIVAL+25 MIN IS NOT OVER//SHARED A LINK TO DP//ASKED DP TO WAIT//SHARE VERBIAGE//DP AGREE TO WAIT//CC`

### IOOS — replacement and partial delivery available
`CALL DP//DP ISSUE//IOOS//CALL MX//MX NOT CONNECTED//ASKED MX TO PASS THE PHONE//MX NOT CONFIRMED OTP//MX SAID IOOS/TURNED OFF///REPLACEMENT IS AVAILABLE///PARTIAL DELIVERY IS AVAILABLE//CALL CX//CALL MERGED//ISSUE SOLVED//CC`

### HOV — buddy rider requested
`CALL DP//DP SAID//HOV//DP NEED BUDDY RIDER //DP DENIED TO DELIVER THE ORDER ON HIS OWN/ORDER VALUE IS MORE THAN 500/ASSIGN BUDDY RIDER//INFORMED DP//CC`

### OPBAR — MX refused dispatch, CX has not received order
`CALL DP//DP ISSUE//OPBAR/NO OTHER DP IS ASSIGN EARLIER////DP WITHIN 100 M///CALLED MX//MX SAID OPAV////CONVINCE MX TO DISPATCH ORDER BY INFORMING THAT ONLY ONE DP IS ASSIGNED ON THIS ORDER//MX DENIED//CALL CX//CX SAID DID NOT RECEIVED ORDER YET//SAID CX TO CANCELLING ORDER//INFORMED DP//CC`

### QR COD payment failed — CX refused payment
`CALL DP//DP SAID//QR COD PAYMENT ISSUE//PAYMENT STATUS - FAILED// CALL CX//INFO ABOUT PAYMENT FAILED//SAID CX TO PAY BY CASH OR UPI//CX DISAGREED//INFO CANCELLATION//INFORM DP TO ORDER CANCELLED//CC`

### CDO — CX asks to cancel
`CALL DP//DP ISSUE CDO//CX WANT TO CANCEL THE ORDER//CALL CX////CX SAID CANCELLED THE ORDER////CX DENIED// INFORMED CANCELLATION SAVING VERBIAGE AND CANCELATION POLICY// CX ASKED TO CANCEL//SO CANCELLED//CC`

### ICA — house number missing, CX not responding, time not over
`CALL DP//DP ISSUE//ICA//HOUSE NO. NOT MENTIONED//CX NOT RESPONDING//ASKED DP TO Z CHAT FEATURE AND NEARBY PEOPLES//CALL CX THRICE//CX NOT CONNECTED//EDT/ADT+15 IS NOT OVER//WHICHEVER IS GREATER//SAID DP TO WAIT TILL//CC`

### CNR prepaid — CX does not open door
`CALL DP//DP ISSUE//CNR// PAID ORDER//DP AT CX DOOR STEP////DP SAID CX IS NOT OPENING THE DOOR//ASKED DP TO Z CHAT FEATURE AND NEARBY PEOPLES//CALL CX//CX NOT CONNECTED//ASKED DP TO LEAVE AT DOOR//DP AGREED//CC`

### CAM — changed address with live location and confirmation
`CALL DP//DP ISSUE CAM//DP SAID CX WANT THIS ORDER IN ANOTHER ADDRESS//CX IS NOT SHARED LIVE LOCATION IN CHAT////CALL CX//CX WANT THIS ORDER IN SAME ADDRESS//REQUESTED CX TO UPDATED ADDRESS OR SHARED LIVE LOCATION IN CHAT AND PRESS ON YES //CX AGREED//DEVIATION//SAID DP TO DELIVER ORDER//SHARED PAYOUT VERBIAGE TO DP//DP AGREED//CC`

### Non-order call — DP not connected
`CALL DP//DP IS NOT CONNECTED//CALL DP AGAIN//NOT CONNECTED BY DP//CC`

### Wrong order — CX confirms
`CALL DP//DP SAID//WRONG ORDER//CALL CX//CX SAID RECEIVED WRONG ORDER//REQUEST CX TO ACCEPT THE ORDER AND REACH OUT TO CD SUPPORT//CX AGREED//SAID DP TO WAIT//CC`

## Important ambiguity checks before drafting

Ask only if the missing detail changes the applicable template or outcome. Common distinctions in the source include:

- Which issue/scenario is it (for example, IOOS vs outlet closed vs OPAV)?
- Is the order pre-pickup or post-pickup?
- Is it COD or paid/prepaid?
- Is DP within 100 m of MX, or what exact distance was stated?
- Did MX/CX connect? Was OTP confirmed?
- Did the party agree or deny?
- Was the relevant KPT / EDT / ADT threshold over or not over?
- Was the order cancelled, unassigned, reassigned, delivered manually, or still waiting?
- Was an image/video shared and verified?

Never ask all of these by default. Ask only the single most important missing question for the current call.
