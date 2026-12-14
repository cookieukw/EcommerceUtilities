// ==UserScript==
// @name         Shopee Real Price Highlighter
// @namespace    shopee-real-price-highlighter
// @version      1.0.0
// @description  Emphasizes the standard price and deemphasizes conditional coupon or Pix prices.
// @match        https://shopee.com.br/*
// @run-at       document-idle
// @grant        none
// @license      MIT
// ==/UserScript==

(function () {
    'use strict';

    const STYLES = {
        standardPrice: {
            fontSize: '1.75rem',
            color: '#ee4d2d',
            fontWeight: '600',
            textDecoration: 'none'
        },
        conditionalPrice: {
            fontSize: '1rem',
            color: '#8b8b8b',
            fontWeight: '400',
            textDecoration: 'none'
        }
    };

    // Matches the regular-price wording, including "ou R$18,31" in the
    // product-price layout shown in the project examples.
    const STANDARD_PRICE_REGEX =
        /(?:\b(?:ou|or)\s*R\$\s*[\d.,]+|R\$\s*[\d.,]+.{0,40}(?:outros métodos|other payment methods))/i;

    const CONDITIONAL_PRICE_REGEX =
        /R\$\s*[\d.,]+.{0,60}(?:com\s*cupom|with\s*coupon|no\s*pix|via\s*pix)/i;

    const PLAIN_PRICE_REGEX = /^R\$\s*[\d.,]+$/;

    function findSmallestMatch(root, regex) {
        return Array.from(root.querySelectorAll('p, span, div'))
            .filter(element => regex.test(element.textContent.trim()))
            .sort((a, b) => a.textContent.trim().length - b.textContent.trim().length)[0];
    }

    function findPricePair(standardPrice) {
        let scope = standardPrice.parentElement;

        // Find the closest container holding both the standard and conditional prices.
        for (let depth = 0; scope && scope !== document.body && depth < 12; depth += 1) {
            const conditionalPrice =
                findSmallestMatch(scope, CONDITIONAL_PRICE_REGEX) ||
                findSmallestMatch(scope, PLAIN_PRICE_REGEX);

            if (conditionalPrice && conditionalPrice !== standardPrice) {
                return { standardPrice, conditionalPrice };
            }

            scope = scope.parentElement;
        }

        return null;
    }

    function updatePriceHierarchy() {
        const standardPrices = Array.from(
            document.querySelectorAll('p, span, div')
        ).filter(element => STANDARD_PRICE_REGEX.test(element.textContent.trim()))
            .sort((a, b) => a.textContent.trim().length - b.textContent.trim().length);

        for (const standardPrice of standardPrices) {
            const pair = findPricePair(standardPrice);

            if (!pair) continue;

            Object.assign(pair.standardPrice.style, STYLES.standardPrice);
            Object.assign(pair.conditionalPrice.style, STYLES.conditionalPrice);
            return;
        }
    }

    let scheduled = false;

    function scheduleUpdate() {
        if (scheduled) return;

        scheduled = true;
        requestAnimationFrame(() => {
            scheduled = false;
            updatePriceHierarchy();
        });
    }

    const observer = new MutationObserver(scheduleUpdate);
    observer.observe(document.body, {
        childList: true,
        subtree: true,
        characterData: true
    });

    updatePriceHierarchy();
})();
