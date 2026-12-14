// ==UserScript==
// @name         Shopee - Localized Dates
// @namespace    shopee-localized-dates
// @version      2.1.0
// @description  Automatically localizes Shopee review dates and times based on browser language.
// @include      /^https:\/\/(?:[a-z0-9-]+\.)*shopee\.(?:com(?:\.[a-z]{2})?|co\.[a-z]{2}|[a-z]{2})\/.*/
// @run-at       document-idle
// @grant        none
// @license      MIT
// ==/UserScript==

(function () {
    'use strict';

    const CONFIG = {
        locale: 'auto',
        hideCurrentYear: true,
        monthFormat: 'long',
        showOriginalOnHover: true
    };

    const locale = CONFIG.locale === 'auto'
    ? navigator.languages?.length
    ? navigator.languages
    : navigator.language
    : CONFIG.locale;

    const SELECTOR = [
        '.shopee-product-rating__time',
        '.shopee-product-comment-list .XYk98l',
        '.shopee-product-comment-list .j5ucs4 > div',
        '[data-cmtid] .XYk98l'
    ].join(', ');

    const DATE_REGEX =
    /^(\d{4})[-/](\d{2})[-/](\d{2})(?:[T\s]+(\d{2}):(\d{2})(?::\d{2})?)?(?=\s*(?:\||$))/;

    function createFormatter(includeYear, includeTime) {
        const options = {
            day: 'numeric',
            month: CONFIG.monthFormat
        };

        if (includeYear) {
            options.year = 'numeric';
        }

        if (includeTime) {
            options.hour = 'numeric';
            options.minute = '2-digit';
        }

        return new Intl.DateTimeFormat(locale, options);
    }

    const formatters = {
        dateWithYear: createFormatter(true, false),
        dateWithoutYear: createFormatter(false, false),
        dateTimeWithYear: createFormatter(true, true),
        dateTimeWithoutYear: createFormatter(false, true)
    };

    function formatDate(year, month, day, hour, minute) {
        const hasTime = hour !== undefined && minute !== undefined;
        const hours = hasTime ? Number(hour) : 12;
        const minutes = hasTime ? Number(minute) : 0;

        const date = new Date(
            Number(year),
            Number(month) - 1,
            Number(day),
            hours,
            minutes,
            0
        );

        if (
            date.getFullYear() !== Number(year) ||
            date.getMonth() !== Number(month) - 1 ||
            date.getDate() !== Number(day) ||
            date.getHours() !== hours ||
            date.getMinutes() !== minutes
        ) {
            return null;
        }

        const currentYear = new Date().getFullYear();

        const hideYear =
        CONFIG.hideCurrentYear &&
        Number(year) === currentYear;

        const formatterKey = hasTime
        ? hideYear ? 'dateTimeWithoutYear' : 'dateTimeWithYear'
        : hideYear ? 'dateWithoutYear' : 'dateWithYear';

        return formatters[formatterKey].format(date);
    }

    function processElement(element) {
        const original = element.textContent.trim();

        const match = original.match(DATE_REGEX);

        if (!match) return;

        const [, year, month, day, hour, minute] = match;

        const formatted = formatDate(year, month, day, hour, minute);

        if (!formatted) return;

        const updated = original.replace(DATE_REGEX, formatted);

        if (original === updated) return;

        if (CONFIG.showOriginalOnHover) {
            element.title = original;
        }

        element.textContent = updated;
    }

    function updateDates() {
        document.querySelectorAll(SELECTOR)
        .forEach(processElement);
    }

    let scheduled = false;

    function scheduleUpdate() {
        if (scheduled) return;

        scheduled = true;

        requestAnimationFrame(() => {
            scheduled = false;
            updateDates();
        });
    }

    const observer = new MutationObserver(scheduleUpdate);

    observer.observe(document.body, {
        childList: true,
        subtree: true,
        characterData: true
    });

    updateDates();
})();
