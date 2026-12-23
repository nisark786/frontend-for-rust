import { chromium } from "playwright"
import { execFileSync } from "node:child_process"
import assert from "node:assert/strict"

const sql = statement => execFileSync("psql", [process.env.ADMIN_URL, "-XAt", "-v", "ON_ERROR_STOP=1", "-c", statement], {encoding:"utf8"}).trim()
const origin = process.env.FRONTEND_ORIGIN
const api = process.env.NEXT_PUBLIC_API_URL
const browser = await chromium.launch({channel:"chrome"})
const context = await browser.newContext({baseURL:origin})
context.setDefaultTimeout(12000)
const page = await context.newPage()
page.on("pageerror", err => console.error(err.message))
page.on("response", r => {
  if (r.url().startsWith(api)) console.log(r.status(),new URL(r.url()).pathname)
})
const click = name => page.getByRole("button",{name,exact:true}).click()
const credentials = async () => {
  await page.locator("#phone_number").fill("9876543210")
  await page.locator("#password").fill("Test account 2026")
}
const user = p => p.getByRole("button",{name:"Test Owner"})
const signOut = async () => {
  await user(page).click()
  await page.getByRole("menuitem",{name:"Sign out"}).click()
  await page.waitForURL("**/login")
}
try {
  const denied = await context.request.post(api+"/auth/logout")
  assert.equal(denied.status(),403)
  assert.equal((await denied.json()).error.request_id,denied.headers()["x-request-id"])
  const bad = await context.request.post(api+"/auth/login",{headers:{Origin:origin},data:{phone_number:"123",password:"example"}})
  assert.equal(bad.status(),422)
  assert.ok((await bad.json()).error.fields.phone_number)

  await page.goto("/signup",{waitUntil:"networkidle"})
  await page.locator("#full_name").fill("Test Owner")
  await credentials()
  await page.locator("#confirm_password").fill("Test account 2026")
  await click("Continue")
  await page.locator("#business_name").fill("First Works")
  await click("Create Account")
  await user(page).waitFor()
  await page.waitForURL("**/dashboard")
  const cookies = await context.cookies()
  for(const name of ["access_token","refresh_token"]){
    const c = cookies.find(x=>x.name===name)
    assert.ok(c?.httpOnly && c.sameSite==="Strict")
    assert.equal(c.path,name==="access_token"?"/":"/auth")
  }
  const me = await (await context.request.get(api+"/auth/me")).json()
  assert.ok(me.is_owner && me.permissions.length > 0)
  const headers = {Origin:origin,"X-Business-Id":me.business_id}
  const same = await context.request.post(api+"/auth/switch-business",{headers,data:{business_id:me.business_id}})
  assert.equal(same.status(),200)
  assert.equal(same.headers()["set-cookie"],undefined)
  const stale = await context.request.post(api+"/auth/switch-business",{
    headers:{...headers,"X-Business-Id":"00000000-0000-4000-8000-000000000000"},
    data:{business_id:me.business_id}
  })
  assert.equal(stale.status(),403)
  await context.clearCookies({name:"access_token"})
  await page.reload()
  await user(page).waitFor()
  assert.ok((await context.cookies()).some(c=>c.name==="access_token"))
  await page.route("**/auth/me",route=>route.abort())
  await page.reload()
  await page.getByRole("button",{name:"Retry",exact:true}).waitFor()
  await page.unroute("**/auth/me")
  await click("Retry")
  await user(page).waitFor()
  sql("WITH b AS (INSERT INTO businesses(name) VALUES ('Second Works') RETURNING id) INSERT INTO business_memberships(user_id,business_id) SELECT users.id,b.id FROM users,b WHERE phone_number='+919876543210'")
  await signOut()
  await page.waitForLoadState("networkidle")
  await credentials()
  await click("Sign In")
  await click("First Works")
  await user(page).waitFor()
  const tab = await context.newPage()
  await tab.goto("/dashboard")
  await user(tab).waitFor()
  await click("First Works")
  await page.getByRole("menuitem",{name:"Second Works"}).click()
  for(const p of [page,tab])await p.getByRole("button",{name:"Second Works"}).waitFor()
  await page.route("**/auth/logout",route=>route.abort())
  await user(page).click()
  await page.getByRole("menuitem",{name:"Sign out"}).click()
  await page.getByRole("button",{name:"Retry sign out"}).waitFor()
  assert.equal(sql("SELECT count(*) FROM refresh_sessions WHERE revoked_at IS NULL"),"1")
  await page.unroute("**/auth/logout")
  await click("Retry sign out")
  await page.waitForURL("**/login")
  await tab.waitForURL("**/login")
  assert.equal(sql("SELECT count(*) FROM refresh_sessions WHERE revoked_at IS NULL"),"0")
  console.log("Browser session checks passed")
} catch(error) {
  console.error(page.url(),(await page.locator("body").innerText()).slice(0,450))
  throw error
} finally {
  await browser.close()
}
