# ML Digital Studio — Real Public Photos Manifest

Collected 31 Dec 2026 IST. Prototype use only, client confirmation pending.
All files verified as real JPEG bytes with dimensions (file command + visual contact sheet).

| File | Category | Dimensions | Size | Source |
|---|---|---|---|---|
| wedding-ritual-detail.jpg | Wedding detail | 800x500 | 123,581 B | https://www.shaadidukaan.com/profile/ml-digital-studio |
| wedding-bridal-hands.jpg | Wedding / bridal | 800x550 | 46,227 B | https://www.shaadidukaan.com/profile/ml-digital-studio |
| function-group-outdoor.jpg | Function / group | 2048x1536 | 955,195 B | Places/GBP gallery (FB photo https://fb.com/photo.php?fbid=664686702335916) |
| function-holi.jpg | Function / Holi reel cover | 640x1136 | 38,358 B | Instagram reel https://www.instagram.com/reel/DVdRpzCEd6S/ via Places gallery thumbnail |
| team-portrait-turban.jpg | Team portrait | 943x960 | 88,638 B | Places/GBP gallery (FB photo https://fb.com/photo.php?fbid=664688122335774) |
| team-photographer-camera.jpg | Team / photographer | 240x240 | 11,391 B | Instagram profile pic @meethalal.meena.9028 via Places |
| brand-visiting-card.jpg | Brand card (shows old numbers, do not publish as contact) | 740x460 | 64,511 B | Places/GBP gallery |

## Blockers — why only 7, not 30-40
- Instagram CLI (@mldigitalstudio, 30 own posts read): returns captions/URLs only, NO media image URLs. media-understanding also returns no image URL.
- Instagram embed page: HTTP 403 blocked. Not bypassed.
- YouTube @MLDIGITALSTUDIO /videos: page fetch returned no video thumbnails/titles.
- GBP/Places gallery: only 4 gallery items total for the listing.
- Justdial profile: 8 images are catalogue text pages, not photos — downloaded, inspected, deleted.
- Facebook connector not connected, so FB page album could not be read.
- WeddingBazaar profile: no gallery images returned.

## Next route to real portfolio
Client WhatsApp/Drive best 30-40 photos, or user opens Instagram in live browser and downloads post images manually, or connect Facebook.

## Second attempt — 31 Dec 2026 (Instagram og:image + YouTube thumbnails)

Route that worked: Instagram CLI post URLs (2 pages, own @mldigitalstudio posts/reels) -> public post page og:image meta. Carousel covers 640x640, reel covers ~360x640/640x360 with play-button overlay baked in. Higher-res variant returned 403, not bypassed. YouTube: channel RSS feed -> maxresdefault thumbnails 1280x720. Deduped by MD5 hash against existing 7. All verified JPEG bytes + dimensions + visual contact sheet.

| File | Dimensions | Size | Source |
|---|---|---|---|
| ig-wedding-01.jpg | 640x640 | 34,019 B | https://www.instagram.com/p/Dhk-uZNmEaM/ |
| ig-wedding-02.jpg | 640x640 | 39,402 B | https://www.instagram.com/p/DWQKI_Uj1Hk/ |
| ig-prewedding-01.jpg | 640x640 | 23,613 B | https://www.instagram.com/p/DVGG3_9kiX8/ |
| ig-wedding-03.jpg | 640x640 | 29,989 B | https://www.instagram.com/p/DTvhMtWEplG/ |
| ig-wedding-04.jpg | 640x640 | 73,159 B | https://www.instagram.com/p/DTr67enEkGB/ |
| ig-wedding-05.jpg | 640x640 | 45,701 B | https://www.instagram.com/p/DTmeJ-sEsPd/ |
| ig-prewedding-02.jpg | 640x640 | 43,325 B | https://www.instagram.com/p/DF5tA5ay8mb/ |
| ig-prewedding-03.jpg | 640x640 | 36,872 B | https://www.instagram.com/p/DFdagKSS8LK/ |
| ig-prewedding-reel-01.jpg | 361x640 | 43,792 B | https://www.instagram.com/reel/DfWLbfXMfO5/ |
| ig-prewedding-reel-02.jpg | 361x640 | 66,296 B | https://www.instagram.com/reel/DfTZZy2slJg/ |
| ig-wedding-reel-01.jpg | 640x360 | 30,458 B | https://www.instagram.com/reel/DfEGdqlMgbG/ |
| ig-wedding-reel-02.jpg | 640x360 | 22,499 B | https://www.instagram.com/reel/DdUFlZ8PQCf/ |
| ig-wedding-reel-03.jpg | 360x640 | 28,996 B | https://www.instagram.com/reel/DcOmlLsvlul/ |
| ig-wedding-06.jpg | 640x640 | 20,224 B | https://www.instagram.com/p/DFSd21ZouyJ/ |
| ig-wedding-07.jpg | 640x640 | 54,745 B | https://www.instagram.com/p/DFDtmARSm0a/ |
| ig-wedding-08.jpg | 640x640 | 50,354 B | https://www.instagram.com/p/DE5GSrgIWFc/ |
| ig-wedding-09.jpg | 640x640 | 80,985 B | https://www.instagram.com/p/DEmQAsPIUAr/ |
| ig-prewedding-04.jpg | 640x640 | 40,583 B | https://www.instagram.com/p/DEhmgeboHzr/ |
| ig-maternity-01.jpg | 640x640 | 61,347 B | https://www.instagram.com/p/DEdA49iSgne/ |
| ig-prewedding-05.jpg | 640x640 | 48,078 B | https://www.instagram.com/p/DETsFRgSQig/ |
| ig-prewedding-06.jpg | 640x640 | 50,655 B | https://www.instagram.com/p/DEKEorqI8tY/ |
| ig-prewedding-07.jpg | 640x640 | 43,277 B | https://www.instagram.com/p/DEAts-6SEUC/ |
| ig-prewedding-08.jpg | 432x431 | 24,980 B | https://www.instagram.com/p/DB6qPmcyIkx/ |
| ig-prewedding-09.jpg | 640x640 | 37,038 B | https://www.instagram.com/p/DBxc4FHvorq/ |
| ig-prewedding-10.jpg | 640x640 | 67,144 B | https://www.instagram.com/p/C9Ugxj2PqnP/ |
| ig-wedding-10.jpg | 640x640 | 42,392 B | https://www.instagram.com/p/C8TwATNv7un/ |
| ig-prewedding-11.jpg | 639x639 | 36,690 B | https://www.instagram.com/p/C6Ger_Mv5JK/ |
| ig-prewedding-12.jpg | 432x431 | 26,256 B | https://www.instagram.com/p/C3R1uSzvPHa/ |
| ig-wedding-11.jpg | 640x640 | 37,318 B | https://www.instagram.com/p/C3N2gZ0tRQT/ |
| ig-prewedding-13.jpg | 640x640 | 24,275 B | https://www.instagram.com/p/C3Fqda-Njqp/ |
| ig-wedding-reel-04.jpg | 360x640 | 52,840 B | https://www.instagram.com/reel/DaraOviv5Wd/ |
| ig-wedding-reel-05.jpg | 360x640 | 29,036 B | https://www.instagram.com/reel/DakNAPuP1RR/ |
| ig-wedding-reel-06.jpg | 361x640 | 37,989 B | https://www.instagram.com/reel/DZR3_kvP0JR/ |
| ig-wedding-reel-07.jpg | 360x640 | 40,323 B | https://www.instagram.com/reel/DYtNLjFPF0W/ |
| ig-haldi-reel-01.jpg | 361x640 | 33,286 B | https://www.instagram.com/reel/DYm7mF8PSc9/ |
| ig-prewedding-reel-03.jpg | 361x640 | 27,198 B | https://www.instagram.com/reel/DXQSS07j2p8/ |
| ig-sangeet-reel-01.jpg | 361x640 | 33,223 B | https://www.instagram.com/reel/DVjHjaBj7FH/ |
| ig-haldi-reel-02.jpg | 361x640 | 38,139 B | https://www.instagram.com/reel/DVYQwhSEkfc/ |
| ig-prewedding-reel-04.jpg | 361x640 | 23,214 B | https://www.instagram.com/reel/DVKjsxhElG5/ |
| yt-wedding-01.jpg | 1280x720 | 96,370 B | https://www.youtube.com/watch?v=Q8qnU1L1Tak |
| yt-wedding-02.jpg | 1280x720 | 120,850 B | https://www.youtube.com/watch?v=P6cx0Ya6jZ4 |
| yt-studio-03.jpg | 1280x720 | 156,519 B | https://www.youtube.com/watch?v=XH_GTDe_5gM |
| yt-prewedding-04.jpg | 1280x720 | 69,833 B | https://www.youtube.com/watch?v=bu28HEOvN70 |
| yt-wedding-05.jpg | 1280x720 | 120,838 B | https://www.youtube.com/watch?v=1lKD3jyN9OI |
| yt-status-06.jpg | 480x360 | 9,660 B | https://www.youtube.com/watch?v=pvUpIJ3A-Ow |

### Quality notes (visual check)
- Best clean photos: ig-prewedding-01..07,09,12,13; ig-wedding-03,06,07,08,09,11; ig-maternity-01; yt-wedding-01,02,05; yt-prewedding-04.
- Graphic/text covers (avoid as gallery photos): ig-wedding-01 (Love story text), ig-prewedding-08/11 (save-the-date graphics), ig-wedding-02 (colour powder crop), ig-wedding-04/05 (collage/fireworks), ig-prewedding-10 (tree crop), ig-wedding-10 (ladder portrait), yt-studio-03 (shop interior), yt-status-06 (status video, unrelated couple graphic — do not use).
- Reel covers have play-button overlay: use only as film/reel cards, not clean gallery.
- Total real photos now: 52 files (7 first attempt + 39 Instagram + 6 YouTube). Usable clean portfolio subset ~25.
- Still blocked: full carousel slides (only cover via og:image), hi-res originals (403 on resized variant), GBP gallery beyond 4 items, Facebook albums (not connected).
