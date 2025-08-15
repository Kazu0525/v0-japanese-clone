import asyncio
from playwright.async_api import async_playwright, expect

async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        page = await browser.new_page()

        await page.goto("http://localhost:3000")

        # Expect the title to be in English
        await expect(page.get_by_role("heading", name="AI Component Builder")).to_be_visible()

        # Take a screenshot of the English version
        await page.screenshot(path="jules-scratch/verification/verification_en.png")

        # Find and click the language toggle button
        language_toggle_button = page.get_by_role("button", name="日本語")
        await language_toggle_button.click()

        # Expect the title to be in Japanese
        await expect(page.get_by_role("heading", name="AIコンポーネントビルダー")).to_be_visible()

        # Take a screenshot of the Japanese version
        await page.screenshot(path="jules-scratch/verification/verification_ja.png")

        await browser.close()

asyncio.run(main())
