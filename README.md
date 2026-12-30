# Zomato Support Comment Assistant

A Chrome extension that helps support agents turn spoken call notes into a structured support comment.

## Current status
The extension has microphone-based speech transcription and editable notes. The Zomato comment reference guide and strict generation prompt are now documented in `COMMENT_FORMAT_GUIDE.md` and `COMMENT_GENERATION_PROMPT.md`. AI generation still needs to be connected through a secure backend; the current Prepare comment button is only a temporary transcript preview.

## Planned format
`CALL DP//CDO//QR PAYMENT ISSUE//CALL CX//CX SAID PAYMENT ALREADY DONE//READ VERBIAGE//ORDER CANCELLED//INFORMED DP//CC`

## Privacy
Do not enter customer names, phone numbers, payment identifiers, addresses, or other personal data unless your workplace explicitly authorizes this workflow. The extension should not store call transcripts by default.

## Development
Chrome Extension (Manifest V3).