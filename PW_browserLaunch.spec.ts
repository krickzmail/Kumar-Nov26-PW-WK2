import { chromium, webkit, test } from '@playwright/test'

// Launch RedBus in Edge browser and print the page title and URL
test('launchEdgeBrowser', async() => {
    const browser = await chromium.launch({ channel: 'msedge', headless: false })
    const context = await browser.newContext()
    const page = await context.newPage()

    await page.goto('https://www.redbus.in')
    console.log('RedBus Title:', await page.title())
    console.log('RedBus URL:', page.url())
    await browser.close()
})

// Launch Flipkart in WebKit browser and print the page title and URL
test('launchWebkitBrowser', async() => {
    const browser = await webkit.launch({ headless: false })
    const context = await browser.newContext()
    const page = await context.newPage()

    await page.goto('https://www.flipkart.com') 
    console.log('Flipkart Title:', await page.title())
    console.log('Flipkart URL:', page.url())
    await browser.close()
})
