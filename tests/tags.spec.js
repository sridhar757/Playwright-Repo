import {test, expect} from '@playwright/test'

//specify tag name after description (or) can speicy at the first by only adding tag name
//Tag name can be any of the thing - It's user defined

//To run only reg tests - npx playwright test tags.spec.js --project chromium --grep "reg"  

//To run only sanityreg test - npx playwright test tags.spec.js --project chromium --grep @sanity@ reg

//To run only sanity excluding reg - npx playwright test tags.spec.js --project chromium --grep "sanity" --grep-invert "reg"

test('test1@sanity', ()=>{

    console.log('test1')
})

test('test2@reg', ()=>{

    console.log('test2')
})
test('test3@sanity', ()=>{

    console.log('test3')
})
test('test4@sanity@reg', ()=>{

    console.log('test4')
})