# Sindian restaurant prototype

Clickable prototype for a restaurant system: public website with online ordering, table booking and a QR table menu with a call-waiter button, plus an admin dashboard (orders, floor and waiter calls, bookings, menu and prices, offers and discounts, staff attendance, accounting, table QR codes, and customer notifications for offers and news).

Open index.html or the GitHub Pages link. Demo admin login: `admin` / `sindian2026`. All data is sample data and is saved only in the viewer's browser.

## Customer notifications (demo)

Admin → الإشعارات: write a message or pick a template, then send it now or schedule it. Customers turn notifications on from the bell in the site header, the strip under the menu, or the QR code on that admin page. New offers can also notify customers when they are saved.

In this demo, messages reach other devices through the free public relay ntfy.sh, and only while the site is open on the customer's phone. On iPhone the site must first be added to the Home Screen (iOS 16.4 or later). A production version would use Firebase Cloud Messaging or OneSignal, so messages arrive even when the site is closed.
