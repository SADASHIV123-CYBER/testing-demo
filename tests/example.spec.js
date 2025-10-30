import {test, expect} from '@playwright/experimental-ct-react'
import App from '../src/App'

test('basic test', async ({mount, page}) => {
  const component = await mount(<App />);

  const countSpan = component.getByTestId('count')

  await component.getByRole('button' , {name: '+'}).click();


  await expect(component).toContainText('Learn React');

  await expect(countSpan).toHaveText('1');

  await page.screenshot({path: `screenshot/ss-${page.viewportSize().width}.png`})
})