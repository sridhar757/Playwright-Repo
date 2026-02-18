//const {test,expect} = require('@playwright/test')
//        (or)

import {test,expect} from '@playwright/test'

//describe is used to group specific group of tests

test.beforeAll(async()=>{

    console.log('beforeall')
})

test.afterAll(async()=>{

    console.log('afterAll')
})

test.beforeEach(async()=>{

    console.log('beforeEach')
})

test.afterEach(async()=>{

    console.log('afterEach')
})

test.describe.skip('Group1', ()=>{
    test ('Test1', async()=>{

    console.log('test1')
})

test ('Test2', async()=>{

    console.log('test2')
})


})

test.describe.only('Group2', async()=>{
    test ('Test3', async()=>{

    console.log('test3')
})
test ('Test4', async()=>{

    console.log('test4')
})
 

})
