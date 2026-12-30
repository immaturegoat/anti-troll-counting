// ==UserScript==
// @name         Anti Troll Counting
// @namespace    anti-troll-counting
// @version      1.1
// @match        https://discord.com/channels/*
// @grant        none
// ==/UserScript==

(() => {
    'use strict';

    // put channel id in here -- check readme if you don't know how
    const CHANNEL_ID = '12345';

    // put the user id of the troll in here -- check readmeif you don't know how
    const USER_ID = '1113912208380932147';
    
    const style = document.createElement('style');
    style.textContent = `
        .highlight-checkmark-user {
            background-color: rgba(255, 70, 70, 0.20) !important;
            box-shadow: inset 4px 0 #ff4545 !important;
        }
    `;
    document.head.appendChild(style);

    function hasCheckmark(message) {
        return [...message.querySelectorAll('[class*="reaction_"]')].some(reaction => {
                    const emoji = reaction.querySelector('img[alt], [data-name]');
                    const label = [reaction.getAttribute('aria-label'), emoji?.getAttribute('alt'), emoji?.getAttribute('data-name')].join(' ');

                    return label.includes('✅')
                });
    }

    function refresh() {
        const active = location.pathname.split('/')[3] === CHANNEL_ID;
        let author = null;

        document.querySelectorAll('li[id^="chat-messages-"]').forEach(message => {
                    const avatar = message.querySelector('img[class*="avatar_"]');
                    const src = avatar?.src ?? '';
                    const match = src.match(/\/avatars\/(\d+)\//) || src.match(/\/users\/(\d+)\/avatars\//);

                    if (match) {
                        author = match[1];
                    } else if (message.querySelector('[class*="username_"]')) {
                        author = null;
                    }

                    message.classList.toggle(
                        'highlight-checkmark-user',
                        active && author === USER_ID && hasCheckmark(message)
                    );
                });
    }

    setInterval(refresh, 1000);
    refresh();
})();