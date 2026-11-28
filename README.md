# Stand with the Pirates ($PIRATES)

A self-contained static website built from the approved cinematic pirate mockup and the V3 art inventory. There is no package installation, backend, wallet connection, or framework build step. All artwork is local. The site works as a static deployment on GitHub Pages or any ordinary HTTPS static host.

## Run locally

Extract the ZIP. Open `index.html` in a browser, or use a local server from this folder (recommended):

```sh
python -m http.server 8000
```

Open `http://localhost:8000`. HTTPS hosting is recommended for the native clipboard API. If it is unavailable the site attempts a conventional copy fallback; if both fail, the full address is displayed for manual selection.

## Launch configuration

Edit **config.js**. The pre-launch settings are Ethereum, 1B total supply, 0% tax, and an empty contract address. Confirm these values against the actual deployed token before announcing it. Paste the actual 42-character Ethereum token contract into `contractAddress`. The contract field automatically switches from `Coming Soon` to a shortened display (full address is copied), enables **Copy CA**, and reveals an Etherscan link. The button gives a temporary confirmation. No address is invented or prefilled.

Add the actual HTTPS X and Telegram URLs to `twitterUrl` and `telegramUrl`. They are intentionally disabled until set. Set `tradingUrl` to the verified trading page; the optional Buy button is shown only when the address and trading URL are both configured. No user wallet is connected, and no transaction is initiated by this website.

`originalEssayUrl` points to Vitalik Buterin's original November 28, 2026 essay, linked from the header, hero, origin and community. The essay quotes are attributed; the manifesto copy is a summary, not direct quotes. The token is independent and not endorsed by Vitalik.

## Deploy to GitHub Pages

1. Extract the archive and upload its contents (including `assets/`) to the root of your GitHub repository. Keep the directory names and case unchanged.
2. In repository Settings → Pages, select Deploy from a branch, select your branch (usually `main`) and `/ (root)`, then save. No build workflow is required.
3. For social sharing on X, edit the `og:image` in `index.html` to the absolute HTTPS URL of the deployed banner once your hosting URL is known. Local relative paths are intentional elsewhere so the same site can be hosted at any repository subpath.
4. Check the live site and contract-copy control before public launch.

## Source map

- `index.html`: editable text, structure, direct links, accessible navigation and buttons.
- `styles.css`: full-width responsive scene layout, pinned navigation, gradients, metallic frames, ocean effects, motion and mobile breakpoints.
- `app.js`: safe configuration binding, contract validation and copy, social/trading link activation, scroll-spy and navigation.
- `config.js`: all token and URL configuration.
- `assets/`: complete V3 production inventory, approved brand files, alternatives, promotional banner.
- `reference/`: approved mockup, section crops, V3 documentation and original source URL.
- `tests/`: reproducible static checks and optional browser render/test script.

## Design decisions

The original ship medallion remains in the hero and tokenomics to preserve the approved mockup; the final Captain Vitalik logo is included and used as the favicon. The hero uses the higher-resolution standalone captain in the requested monochrome silver-blue palette, rather than enlarging the softer reference cutout. The exact reference-pose cutout is included in `assets/Alternates/captain_mockup_pose.png`. Desktop tokenomics and roadmap remain side by side; on mobile they stack. Major sections are about 72% of viewport height, hero about 90% including header, footer smaller. The roadmap is proposed community activity, not a promise or statement by Vitalik.

The original image mockup cannot be reproduced pixel-for-pixel: live type, responsive scaling, asset differences and newly requested contract controls alter it. The V3 inventory also has some derived backgrounds and lower-resolution decorative illustrations. The included browser previews are offline renders of the actual HTML/CSS/JS with local assets inlined for testing, not a new generated mockup or a live deployment.
