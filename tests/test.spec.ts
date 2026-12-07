import {test} from '@playwright/test'

test ('name', async({page})=>{

await page.goto('https://testautomationpractice.blogspot.com')

// await page.locator('#twotabsearchtextbox').fill('laptop')
// await page.locator('#nav-search-submit-button').click()

await page.getByText('Point Me').hover()
await page.getByRole('textbox',{name : 'Name'}).fill('SreelakshmiBharath')
await page.locator('#email').fill('sreelakshmibharath2508@gmail.com')
await page.locator('#phone').fill('9182424052')
await page.locator('#textarea').fill('dr.no 14-32-109/148, ashoknagar, pedhagantyada, near bapujee vidyalayam, gajuwaka, visakhapatnam, 530044')


await page.locator('#female').click()
await page.locator('#sunday').check()
await page.locator('#monday').check()
await page.locator('#monday').uncheck()
await page.locator('#monday').check()
<<<<<<< HEAD
// await page.locator('#monday').check()
// await page.locator('#wednesday').check()
=======
await page.locator('#monday').check()
await page.locator('#wednesday').check()
>>>>>>> 6186c75 (rebase-test)

await page.locator('#country').selectOption('India')
await page.locator('//*[contains(text(),"Copy Text")]').dblclick()
await page.screenshot({path:'screenshot/testing.png',fullPage:true})


await page.locator('#draggable').dragTo(await page.locator('#droppable'))

//await page.locator('#file-upload').setInputFiles('screenshot/testing.png')


//await page.locator(#)

//await page.locator('#file-submit').click()

})