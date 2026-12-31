from pathlib import Path
from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
    page = browser.new_page(offline=False)
    page.goto('http://127.0.0.1:7134/')
    page.context.set_offline(True)
    page.set_default_timeout(3000)
    output = page.locator('article')
    assert '"offline": true' in output.inner_text()
    page.fill('textarea','{')
    page.click('#run')
    assert 'Error' in page.inner_text('footer')
    page.click('text=Password')
    assert len(output.inner_text()) == 24
    page.click('text=QR code')
    assert page.eval_on_selector('article img','i=>i.naturalWidth')>0
    page.click('text=Markdown')
    assert page.inner_text('strong')=='Markdown'
    page.fill('textarea','<script>alert(1)</script>')
    assert not page.locator('article script').count()
    page.click('text=URL')
    assert output.inner_text()=='tea%20%26%20coffee'
    page.fill('textarea','%26')
    page.get_by_role('button',name='Decode',exact=True).click()
    assert output.inner_text()=='&'
    page.set_viewport_size(dict(width=360,height=780))
    for button in page.locator('nav button').all():
        button.click()
        assert page.evaluate('document.body.scrollWidth<=360')
    print('Passed')
