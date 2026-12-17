test('Should navigate to Locations and search for a city', async ({ page }) => {
    await page.goto('https://parabank.parasoft.com/parabank/index.htm')

    // 1 - Click on "Forgot login info?" using getByRole()
    await page.getByRole('link', { name: 'Forgot login info?' }).click()
    await expect(page).toHaveTitle('ParaBank | Customer Lookup')

    // 2 - Click on the ParaBank logo using getByAltText()
    await page.getByAltText('ParaBank').click()
    await expect(page).toHaveTitle('ParaBank | Welcome | Online Banking')

    // 3 - Click on "Locations" using getByText()
    await page.getByText('Locations').first().click()

    // 4 - Click on the Search icon using getByRole()
    await page.getByRole('link', { name: 'Search' }).nth(5).click()

    // 5&6 - Click on the Search textbox and enter chennai by using getByPlaceholder()
    const searchBox = page.getByPlaceholder('Search here')
    await expect(searchBox).toBeVisible()
    await searchBox.fill('chennai')
    await expect(searchBox).toHaveValue('chennai')
