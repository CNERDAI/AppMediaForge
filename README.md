<h1 align="center">AppMediaForge</h1>

<p align="center"><strong>Turn your app screenshots into a launch kit.</strong></p>

<p align="center">
  <a href="https://cnerd.ai/apps/appmediaforge/"><strong>Open AppMediaForge</strong></a> ·
  <a href="#run-locally">Run locally</a> ·
  <a href="CHANGELOG.md">What’s new</a>
</p>

[![AppMediaForge v1.4.6 showing four App Store screenshot exports for a demo hiking app](docs/images/v1.4.6-screenshots.jpg)](https://cnerd.ai/apps/appmediaforge/)

## Spend less of release day resizing images

You’ve captured the screens that show what your app can do. Drop them into AppMediaForge, pick your target devices, and preview how each export will look before you generate the ZIP. When you replace a source screenshot, you can regenerate the set without rebuilding each size by hand.

**Your images stay in your browser.** You can open the tool and start exporting without an account or API key.

| Tool | What it makes |
| --- | --- |
| **Screenshots** | Portrait or landscape PNGs for iPhone, iPad, and Android. Reorder your screenshots, add captions or callouts, and export a ZIP organized by platform, locale, device, and orientation. |
| **Panorama mode** | Split a wide composition into two, three, or four slides for a continuous store carousel. |
| **Product Page Assets** | Preview the crop and Apple’s safe area, then download an opaque PNG for a product page header, search results, or both. |
| **App Icons** | Turn a square source image into a ZIP of common iOS, Android, and web icon sizes. Start with a 1024 × 1024 image. |

## See it in action

| Product page artwork | App icon bundles |
| --- | --- |
| [![The product page Header tool showing a 3840 by 1646 preview with Apple’s dashed safe-area guide](docs/images/v1.4.6-product-page-assets.jpg)](docs/images/v1.4.6-product-page-assets.jpg) | [![The app icon tool showing a source icon and a grid of output sizes](docs/images/v1.4.6-app-icons.jpg)](docs/images/v1.4.6-app-icons.jpg) |
| Check the crop and see which artwork falls inside the safe area. | Preview the sizes before downloading the ZIP. |

The screenshots use **Trail Notes**, a fictional hiking app.

## Start with your first export

1. [Open AppMediaForge](https://cnerd.ai/apps/appmediaforge/) and drop in your PNG or JPG screenshots.
2. Choose your target devices and orientation. Use **Fit** to keep the whole image or **Fill** to crop it to the output.
3. Check **Output Preview**, then choose **Generate & Zip** and **Download ZIP**.

For artwork or icons, choose the matching tool in the sidebar and upload a source image.

## Apple export sizes

| Screenshot preset | Portrait | Landscape |
| --- | ---: | ---: |
| iPhone 6.1-inch | 1179 × 2556 | 2556 × 1179 |
| iPhone 6.3-inch | 1206 × 2622 | 2622 × 1206 |

Use either size for the 6.1-inch / 6.3-inch slot shown in App Store Connect. Additional iPhone, iPad, and Android presets are available in the tool. [Apple’s screenshot specifications](https://developer.apple.com/help/app-store-connect/reference/app-information/screenshot-specifications/)

| Product page asset | PNG size |
| --- | ---: |
| Header | 3840 × 1646 |
| Search Results | 3840 × 2560 |
| Universal (Header and Search Results) | 5244 × 2950 |

See [Apple’s creative asset specifications](https://developer.apple.com/help/app-store-connect/reference/app-information/creative-assets-specifications) for placement details.

## Run locally

With Node.js and npm installed, run:

```sh
npm ci
npm run dev
```

Open the local address Vite prints. Run `npm run build` to produce the static site in `dist/`, or `npm run preview` to check that build. AppMediaForge uses React, TypeScript, Canvas, and JSZip. Production uses same-origin JavaScript and CSS at [CNERD AI](https://cnerd.ai/apps/appmediaforge/).

## License

[MIT](LICENSE). Built by Michael Kintner at LandWorks Services LLC.
