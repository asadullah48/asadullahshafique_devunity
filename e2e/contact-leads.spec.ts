import { test, expect } from '@playwright/test';
// All values here are synthetic. Requests are intercepted; no database or email is used.
test('synthetic enquiry shows the reference returned by the API', async ({ page }) => {
  await page.route('**/api/contact', async route => {
    const body = route.request().postDataJSON();
    expect(body).toMatchObject({ name: 'Synthetic Visitor', email: 'synthetic@example.invalid', company: 'Synthetic Company', enquiryType: 'freelance project', website: '' });
    await route.fulfill({ status: 201, json: { leadId: 'synthetic-123' } });
  });
  await page.goto('/#contact');
  await expect(page.locator('html')).toHaveAttribute('data-anchor-navigation-ready', 'true');
  await expect(page.locator('#contact')).toContainText('I store your name, email and message only to reply to you. To have them deleted, email asadullahshafique@hotmail.com.');
  await page.locator('#contact-name').fill('Synthetic Visitor');
  await page.locator('#contact-email').fill('synthetic@example.invalid');
  await page.getByLabel('Company (optional)', { exact: true }).fill('Synthetic Company');
  await page.getByLabel('Enquiry type', { exact: true }).selectOption('freelance project');
  await page.locator('#contact-message').fill('Synthetic test enquiry.');
  await page.locator('#contact button[type="submit"]').click();
  await expect(page.locator('#contact [role="status"]')).toContainText('#synthetic-123');
});
test('synthetic rate limit error preserves the enquiry', async ({ page }) => {
  await page.route('**/api/contact', route => route.fulfill({ status: 429, json: { error: 'Please wait 15 minutes before sending another enquiry.' } }));
  await page.goto('/#contact');
  await expect(page.locator('html')).toHaveAttribute('data-anchor-navigation-ready', 'true');
  await page.locator('#contact-name').fill('Synthetic Visitor');
  await page.locator('#contact-email').fill('synthetic@example.invalid');
  await page.locator('#contact-message').fill('Synthetic test enquiry.');
  await page.locator('#contact button[type="submit"]').click();
  await expect(page.locator('#contact [role="alert"]')).toContainText('15 minutes');
  await expect(page.locator('#contact-message')).toHaveValue('Synthetic test enquiry.');
});

test('Arabic contact number reads left to right, in Arabic digits', async ({ page }) => {
  await page.goto('/ar#contact');
  const number = page.locator('#contact').getByText('+٩٢ ٣٢١ ٣٧٧١٤٤٥');
  await number.scrollIntoViewIfNeeded();
  // Painted position of every character: CSS direction alone does not prove the order.
  const xs = await number.evaluate((el) => {
    const node = el.firstChild as Text;
    return [...node.data].map((_, i) => {
      const range = document.createRange();
      range.setStart(node, i);
      range.setEnd(node, i + 1);
      return range.getBoundingClientRect().left;
    });
  });
  expect(xs).toEqual([...xs].sort((a, b) => a - b));
  expect(new Set(xs).size).toBe(xs.length);
  await expect(page.locator('#contact a[href="https://wa.me/923213771445"]').first()).toBeVisible();
});

test('Arabic form shows server errors in Arabic', async ({ page }) => {
  await page.route('**/api/contact', route => route.fulfill({ status: 429, json: { error: 'Please wait 15 minutes before sending another enquiry.' } }));
  await page.goto('/ar#contact');
  await expect(page.locator('html')).toHaveAttribute('data-anchor-navigation-ready', 'true');
  await page.locator('#contact-name').fill('Synthetic Visitor');
  await page.locator('#contact-email').fill('synthetic@example.invalid');
  await page.locator('#contact-message').fill('Synthetic test enquiry.');
  await page.locator('#contact button[type="submit"]').click();
  await expect(page.locator('#contact [role="alert"]')).toContainText('يرجى الانتظار 15 دقيقة');
});

test('Arabic pages translate the toolkit and keep Latin values unmirrored', async ({ page }) => {
  await page.goto('/ar/how-i-build-agents');
  await expect(page.locator('#agent-toolkit h2')).toHaveText('أدواتي لبناء الوكلاء');
  await expect(page.locator('#agent-toolkit')).not.toContainText('source →');
  await expect(page.locator('#agent-trace [role="tab"]')).toHaveText([
    '01الطلب', '02التوجيه', '03التخطيط', '04استدعاء الأداة', '05الملاحظة', '06التحقق', '07القرار', '08النتيجة', '09التدقيق',
  ]);
  for (const tab of await page.locator('#agent-trace [role="tab"]').all()) {
    await tab.click();
    await expect(page.locator('#agent-trace [role="tabpanel"][data-state="active"]')).toHaveCSS('direction', 'rtl');
    await expect(page.locator('#agent-trace [role="tabpanel"][data-state="active"] p').nth(1)).toHaveText(/[\u0600-\u06ff]/);
  }
  await page.goto('/ar/projects');
  const value = page.locator('bdi', { hasText: /^<2ms$/ }).first();
  await value.scrollIntoViewIfNeeded();
  // "<" must be painted left of "2"; mirrored text puts it on the right.
  const [sign, digit] = await value.evaluate((el) => [0, 1].map((i) => {
    const range = document.createRange();
    range.setStart(el.firstChild!, i);
    range.setEnd(el.firstChild!, i + 1);
    return range.getBoundingClientRect().left;
  }));
  expect(sign).toBeLessThan(digit);
});
