import {adminLogin} from "./CypressUtil";

describe('Should be able to use admin functionality', () => {
  it('logs in to admin account', () => {
    adminLogin()
  })
})
