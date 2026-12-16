# Birthday Wish Website

An interactive, animated birthday card website featuring floating sunflowers, roses, and hearts, a playful music prompt, a 3D page-turning photo & wish card, a bouquet of sunflowers & roses with a Dairy Milk Bubbly chocolate pop-up, and a black-screen repeat finale.

## How to Customize

1. **Add Your Photos**
   - Create `assets/photos/` and place your photos inside (for example `photo1.jpg`, `photo2.jpg`, `photo3.jpg`, `photo4.jpg`).
   - You can add or remove pages anytime in `config.js` under `pages`.
   - Until photos are added, soft illustrated placeholder frames are displayed automatically.

2. **Add Your "Falak Tak" Song File (Optional)**
   - Place your `"Falak Tak"` MP3 file at `assets/falak-tak.mp3` and set `musicSrc: "assets/falak-tak.mp3"` in `config.js`.
   - `musicStartTime: 52` is pre-configured in `config.js` so playback starts right at `0:52` where the lyrics (*"Falak tak chal saath mere..."*) begin.
   - If no MP3 file is set, a built-in Web Audio piano/music-box rendition of the *"Falak Tak"* chorus melody plays automatically.

3. **Add Your Written Wishes (Optional)**
   - By default, the right side of each card spread is left clean and spacious like lined stationery paper for writing.
   - To add typed wishes in handwritten script, fill in the `writing` field for each entry in `config.js`.

4. **Open the Website**
   - Double-click `index.html` to open it in any browser, or serve the folder with any static server.
