# Transparent Shopping Utilities

**The price you see should be the price you pay.**

Online shopping should be straightforward. You find a product, check its price, and decide whether it is worth buying. Unfortunately, many online marketplaces make this process unnecessarily misleading.

From conditional discounts and payment-exclusive prices to confusing price displays and poorly formatted information, these practices make it harder for consumers to make informed purchasing decisions.

A product advertised for $50 should not unexpectedly become $65 simply because you selected a different payment method.

This repository is a collection of lightweight browser userscripts designed to make online shopping more transparent, consistent, and consumer-friendly.

## Our Philosophy

- **Price transparency:** Clearly distinguish standard prices from conditional discounts.
- **Informed decisions:** Make important information easier to find and understand.
- **Consumer first:** Prioritize the information that matters to buyers rather than the information that maximizes conversions.
- **No unnecessary complexity:** Keep utilities lightweight, independent, and easy to use.
- **International accessibility:** Support different countries, currencies, languages, and regional formats whenever possible.
- **Privacy:** Process information locally without collecting personal data or requiring external services.

## Supported Platforms

| Platform | Status |
|---|---|
| Shopee | Available |
| Other marketplaces | Planned |

Each marketplace has its own directory containing independent utilities.

## Available Utilities

### Shopee

#### Real Price Highlighter

Changes the visual hierarchy of product prices by prioritizing the standard price over promotional prices restricted to specific payment methods.

Conditional discounts remain visible, but they no longer dominate the product's price display.

**Before · extension off**

![Before: the coupon price is emphasized, while the regular price is easy to miss](Shopee/real-price-before.svg)

**After · extension on**

![After: the regular price is prominent and the coupon price is secondary](Shopee/real-price-after.svg)

The lower price may depend on a coupon that is not available to every shopper. The extension makes the no-coupon price the main price and gives conditional offers less emphasis.

#### Localized Dates

Converts review timestamps into readable, localized dates and times based on the browser's language preferences.

The utility keeps the review time, formats it for the browser's locale, and hides the year when it matches the current year, making reviews easier to read and compare.

**Before · extension off**

![Before: the review date is shown as a numeric timestamp](Shopee/localized-dates-before.svg)

**After · extension on**

![After: the date and time are localized, and the current year is hidden](Shopee/localized-dates-after.svg)

## Installation

1. Install [Tampermonkey](https://www.tampermonkey.net/) in your browser.
2. Navigate to the directory of your preferred marketplace.
3. Open the desired userscript.
4. Install and enable it through Tampermonkey.

Each utility can be installed and used independently.

## What This Project Does Not Do

These utilities do not modify actual product prices, bypass payment restrictions, generate discounts, or interfere with transactions.

They only change how existing information is presented in your browser. Shipping costs, taxes, fees, and other checkout conditions may still affect the final purchase price.

## Contributing

Contributions are welcome, especially those addressing:

- Misleading pricing displays.
- Hidden payment conditions.
- Confusing promotional information.
- Unnecessary visual distractions.
- Poor information accessibility.
- Localization issues.
- Support for additional marketplaces.

Online marketplaces frequently update their interfaces, so compatibility fixes and regional improvements are also appreciated.

## Disclaimer

This is an independent, community-driven project. It is not affiliated with, endorsed by, or sponsored by any marketplace supported by its utilities.

Compatibility may vary between regions and website versions.

---

**Shopping should be about choosing products, not deciphering pricing tricks.**
