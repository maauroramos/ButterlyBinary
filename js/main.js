// ButterlyBinary — Main JavaScript

(function () {
    'use strict';

    // Mobile menu toggle
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileMenu = document.getElementById('mobileMenu');

    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('active');
            mobileMenuBtn.classList.toggle('active');
        });

        // Close on link click
        mobileMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.remove('active');
                mobileMenuBtn.classList.remove('active');
            });
        });
    }

    // Copy Contract Address
    const copyBtn = document.getElementById('copyCA');
    const caDisplay = document.getElementById('caDisplay');
    const copyText = document.getElementById('copyText');

    if (copyBtn && caDisplay) {
        copyBtn.addEventListener('click', () => {
            const ca = caDisplay.textContent.trim();
            navigator.clipboard.writeText(ca).then(() => {
                copyText.textContent = 'Copied!';
                copyBtn.classList.add('copied');
                setTimeout(() => {
                    copyText.textContent = 'Copy';
                    copyBtn.classList.remove('copied');
                }, 2000);
            }).catch(() => {
                // Fallback for older browsers
                const textarea = document.createElement('textarea');
                textarea.value = ca;
                textarea.style.position = 'fixed';
                textarea.style.left = '-9999px';
                document.body.appendChild(textarea);
                textarea.select();
                document.execCommand('copy');
                document.body.removeChild(textarea);
                copyText.textContent = 'Copied!';
                copyBtn.classList.add('copied');
                setTimeout(() => {
                    copyText.textContent = 'Copy';
                    copyBtn.classList.remove('copied');
                }, 2000);
            });
        });
    }

    // FAQ accordion
    document.querySelectorAll('.faq-question').forEach(btn => {
        btn.addEventListener('click', () => {
            const item = btn.closest('.faq-item');
            const isActive = item.classList.contains('active');

            // Close all
            document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('active'));

            // Toggle current
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });

    // Navbar background on scroll
    const navbar = document.getElementById('navbar');
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.style.background = 'hsl(235, 30%, 4% / 0.95)';
                navbar.style.borderBottomColor = 'hsl(235, 15%, 18%)';
            } else {
                navbar.style.background = 'hsl(235, 30%, 4% / 0.85)';
                navbar.style.borderBottomColor = '';
            }
        });
    }

    // Animate stats on load (fake live counter effect)
    function animateValue(el, start, end, duration, suffix) {
        if (!el) return;
        const startTime = performance.now();

        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = Math.floor(start + (end - start) * eased);

            if (suffix === ' BNB') {
                el.textContent = current.toLocaleString() + suffix;
            } else {
                el.textContent = current.toLocaleString();
            }

            if (progress < 1) {
                requestAnimationFrame(update);
            }
        }
        requestAnimationFrame(update);
    }

    // Trigger stat animation when hero is visible
    const heroObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateValue(document.getElementById('activePlayers'), 0, 2847, 2000, '');
                animateValue(document.getElementById('totalVolume'), 0, 1293, 2000, ' BNB');
                animateValue(document.getElementById('biggestWin'), 0, 12, 1500, ' BNB');
                heroObserver.disconnect();
            }
        });
    }, { threshold: 0.3 });

    const heroSection = document.querySelector('.hero');
    if (heroSection) {
        heroObserver.observe(heroSection);
    }

    // Fade-in animation for sections
    const fadeObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.section').forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        fadeObserver.observe(section);
    });

    // Simulated live bet notifications in feed
    const recentBets = [
        { user: '0x7a3...f2d', side: 'YES', amount: '0.15 BNB', market: 'CZ tweet' },
        { user: '0x9e1...a8c', side: 'NO', amount: '0.32 BNB', market: 'Binance listing' },
        { user: '0x2b4...e7f', side: 'YES', amount: '0.08 BNB', market: 'He Yi tweet' },
        { user: '0x5c8...d1a', side: 'YES', amount: '0.50 BNB', market: 'CZ tweet' },
        { user: '0x1f6...b3e', side: 'NO', amount: '0.21 BNB', market: 'Binance listing' },
    ];

    let betIndex = 0;

    function showBetNotification() {
        const bet = recentBets[betIndex % recentBets.length];
        betIndex++;

        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            bottom: 20px;
            right: 20px;
            background: hsl(235, 22%, 8%);
            border: 1px solid hsl(235, 15%, 14%);
            border-radius: 12px;
            padding: 14px 18px;
            font-size: 13px;
            color: hsl(210, 40%, 96%);
            z-index: 1000;
            display: flex;
            align-items: center;
            gap: 10px;
            box-shadow: 0 8px 32px rgba(0,0,0,0.4);
            animation: slideIn 0.3s ease;
            max-width: 320px;
        `;

        const sideColor = bet.side === 'YES' ? 'hsl(175, 100%, 45%)' : 'hsl(0, 85%, 55%)';
        notification.innerHTML = `
            <span style="color: ${sideColor}; font-weight: 700;">${bet.side}</span>
            <span>${bet.user} bet <strong>${bet.amount}</strong> on ${bet.market}</span>
        `;

        document.body.appendChild(notification);

        setTimeout(() => {
            notification.style.opacity = '0';
            notification.style.transition = 'opacity 0.3s';
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }

    // Show bet notifications every 8-15 seconds
    setTimeout(() => {
        showBetNotification();
        setInterval(() => {
            showBetNotification();
        }, Math.random() * 7000 + 8000);
    }, 5000);

    // Add slideIn animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
    `;
    document.head.appendChild(style);

    // Connect wallet button feedback
    document.querySelectorAll('#connectWallet, #connectWalletMobile').forEach(btn => {
        btn.addEventListener('click', () => {
            btn.textContent = 'Connecting...';
            btn.disabled = true;
            setTimeout(() => {
                btn.innerHTML = `
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12V7H5a2 2 0 0 1 0-4h14v4"/><path d="M3 5v14a2 2 0 0 0 2 2h16v-5"/><path d="M18 12a2 2 0 0 0 0 4h4v-4z"/></svg>
                    Connect Wallet
                `;
                btn.disabled = false;
            }, 1500);
        });
    });

})();
