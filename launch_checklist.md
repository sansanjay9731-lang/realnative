# House of Fruits: Pre-Launch Go-Live Checklist

## 1. Compliance & Legal
- [ ] **FSSAI License:** Ensure the 14-digit FSSAI number is displayed prominently in the website footer.
- [ ] **GST Integration:** Ensure GSTIN is configured in the billing/invoicing software for B2B orders.
- [ ] **Policies:** Verify Refund, Privacy, and Shipping policies are live and linked in the footer.

## 2. Analytics & Tracking
- [ ] **Google Analytics 4 (GA4):** Verify the GA4 base tag is firing on all pages.
- [ ] **Meta Pixel:** Ensure the Meta Pixel is firing on page view and `AddToCart` events.
- [ ] **UTM Parameters:** Test that incoming UTM links are preserved through the WhatsApp checkout flow.

## 3. SEO & Technical
- [ ] **Structured Data:** Run a sample product page (e.g., `miyazaki.html`) through the Google Rich Results Test to verify the `Product` and `FAQPage` schemas are error-free.
- [x] **Sitemap:** Generate and submit `sitemap.xml` to Google Search Console.
- [x] **Robots.txt:** Ensure `robots.txt` allows crawling of all `/product/` URLs.
- [ ] **Performance:** Run Lighthouse audit. Aim for 90+ on Mobile Performance.

## 4. UI/QA & Checkout
- [ ] **Mobile Layout:** Verify the 4-image gallery renders correctly on iOS (Safari) and Android (Chrome).
- [ ] **Cart Drawer:** Add 5 items to cart, ensure the subtotal calculates correctly.
- [ ] **WhatsApp Handoff:** Click "Place Order on WhatsApp" on a mobile device and verify it seamlessly opens the WhatsApp app with the correct pre-filled cart text.
- [ ] **Fallback Images:** Verify that products with missing images do not show broken image icons (graceful degradation works).

## 5. Operations
- [ ] **WhatsApp Business:** Ensure the receiving WhatsApp number is upgraded to a WhatsApp Business account with automated welcome messages configured.
- [ ] **Cold-Chain Logistics:** Confirm SLA with the last-mile delivery partner for 24-hour turnaround on perishable items.
