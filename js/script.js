// script.js: main CRUD operations & logging out
// check if user is authenticated
async function initializeApp() {
    const authenticated = await checkSession()

    if (!authenticated) return

    await getItems()
}

initializeApp()
document.getElementById('logout-btn').addEventListener('click', logout)

// modal for adding items
const addItemBtn = document.getElementById('add-item-btn')
const addItemModal = document.getElementById('add-item-modal')
const closeModalBtn = document.getElementById('close-add-item-modal-btn')
const addItemForm = document.getElementById('add-item-form')
let listBtns // for clickable items

// modal for updating item quantity
const updateItemModal = document.getElementById('update-item-modal')
const closeUpdateModalBtn = document.getElementById('close-update-item-modal-btn')
const updateItemQuantityContainer = document.querySelector('.update-item-quantity-container')

// buttons for updating item quantity
const lessThanBtn = document.getElementById('less-than')
const greaterThanBtn = document.getElementById('greater-than')
let currentQuantity = document.getElementById('current-quantity')
let currentQuantityValue = currentQuantity.textContent


lessThanBtn.addEventListener('click', () => {
    if (currentQuantityValue === "0" || currentQuantityValue === 0) {
        console.log("Nope!")
        // gray out less than sign here
    } else {
        currentQuantityValue = Number(currentQuantityValue) - 1
        currentQuantity.textContent = String(currentQuantityValue)
    }
})

greaterThanBtn.addEventListener('click', () => {
    currentQuantityValue = Number(currentQuantityValue) + 1
    currentQuantity.textContent = String(currentQuantityValue)
})

// the unordered lists
const kitchenOneList = document.querySelector('.kitchen-1-list')
const kitchenTwoList = document.querySelector('.kitchen-2-list')
const kitchenThreeList = document.querySelector('.kitchen-3-list')
const kitchenFourList = document.querySelector('.kitchen-4-list')
const kitchenFiveList = document.querySelector('.kitchen-5-list')
const kitchenSixList = document.querySelector('.kitchen-6-list')
const kitchenSevenList = document.querySelector('.kitchen-7-list')
const miscellaneousOneList = document.querySelector('.miscellaneous-1-list')
const miscellaneousTwoList = document.querySelector('.miscellaneous-2-list')

// container for h2 and unorderered list
const toteContainerKitchenOne = document.querySelector('.tote-container-1')
const toteContainerKitchenTwo = document.querySelector('.tote-container-2')
const toteContainerKitchenThree = document.querySelector('.tote-container-3')
const toteContainerKitchenFour = document.querySelector('.tote-container-4')
const toteContainerKitchenFive = document.querySelector('.tote-container-5')
const toteContainerKitchenSix = document.querySelector('.tote-container-6')
const toteContainerKitchenSeven = document.querySelector('.tote-container-7')
const toteContainerMiscellaneousOne = document.querySelector('.tote-container-8')
const toteContainerMiscellaneousTwo = document.querySelector('.tote-container-9')

// other html elements that I need
const main = document.querySelector('main')
const footer = document.querySelector('footer')
const searchInput = document.querySelector("[search-input]")

let items = []

async function getItems() {
    const { data, error } = await supabaseClient
        .from('items')
        .select('*')

    if (error) {
        console.error('Error fetching items:', error)
        return
    }

    items = data.map(item => {
        const btn = document.createElement('button')
        const list = document.createElement('li')
        const spanLeft = document.createElement('span')
        const spanRight = document.createElement('span')

        btn.classList.add('list-btn')

        const itemName = item.item
        const tote = item.tote
        const quantity = item.quantity
        spanLeft.textContent = itemName
        spanRight.textContent = quantity

        btn.dataset.name = itemName
        btn.dataset.tote = tote
        btn.dataset.quantity = quantity

        list.appendChild(spanLeft)
        list.appendChild(spanRight)
        btn.appendChild(list)

        if (quantity > 0) {
            switch (item.tote) {
                case "kitchen #1":
                    kitchenOneList.appendChild(btn)
                    break
                case "kitchen #2":
                    kitchenTwoList.appendChild(btn)
                    break
                case "kitchen #3":
                    kitchenThreeList.appendChild(btn)
                    break
                case "kitchen #4":
                    kitchenFourList.appendChild(btn)
                    break
                case "kitchen #5":
                    kitchenFiveList.appendChild(btn)
                    break
                case "kitchen #6":
                    kitchenSixList.appendChild(btn)
                    break
                case "kitchen #7":
                    kitchenSevenList.appendChild(btn)
                    break
                case "miscellaneous #1":
                    miscellaneousOneList.appendChild(btn)
                    break
                case "miscellaneous #2":
                    miscellaneousTwoList.appendChild(btn)
                    break
                default:
                    console.log('Uh... you should\'t be here!', item.tote)
            }
        }

        return { name: itemName, element: list }
    })

    const btns = document.querySelectorAll('.list-btn')

    btns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const clickedBtn = e.currentTarget
            const item = clickedBtn.dataset.name
            const tote = clickedBtn.dataset.tote
            const qty = clickedBtn.dataset.quantity

            updateItemModal.classList.remove('hide')

            listBtns = document.querySelectorAll('.list-btn')
            listBtns.forEach(btn => btn.disabled = true)

            // generate h2 to place name of item as h2 text content
            const h2 = document.createElement('h2')
            h2.textContent = `Update ${item}'s quantity`
            updateItemModal.prepend(h2) // .prepend(x) appends x as first child

            ////////////////////////////////////////////////////////////
            // generate input to place quantity of item as input value
            const input = document.createElement('input')
            input.setAttribute('type', 'number')
            input.setAttribute('id', 'update-item-quantity')
            input.setAttribute('min', '0')
            input.setAttribute('placeholder', 'Quantity')
            input.setAttribute('required', '')
            input.setAttribute('value', `${qty}`)
            updateItemQuantityContainer.appendChild(input)
            /////////////////////////////////////////////////////////////

            // update item from modal
            updateItemModal.addEventListener('submit', async (e) => {
                e.preventDefault()

                const updatedQty = Number(document.getElementById('update-item-quantity').value)

                // need to add if the user trys to submit less than 0 or the same number logic

                // supabase update
                const { error } = await supabaseClient
                    .from('items')
                    .update({
                        quantity: updatedQty,
                        updated_at: new Date().toISOString()
                    })
                    .eq('item', item)
                    .eq('tote', tote)

                if (error) {
                    console.error('Error updating item, here is the error: \n', error)
                    alert('Could not add item, backend is fu¢ked up!')
                    return
                }

                if (Number(qty) === 1 && updatedQty === 0) {
                    alert(`You removed ${item} from ${tote}!`)
                } else if (Number(qty) >= 1 && Number(qty) < updatedQty) {
                    alert(`You now have ${updatedQty} ${item}s in ${tote}!`)
                } else if (Number(qty) > 1 && updatedQty === 0) {
                    alert(`You removed all of the ${item}s from ${tote}!`)
                } else if (Number(qty) > 1 && updatedQty === 1) {
                    alert(`You now have one ${item} in ${tote}!`)
                } else if (Number(qty) >= 1 && Number(qty) > updatedQty) {
                    alert(`You now have ${updatedQty} ${item}s in ${tote}!`)
                } else {
                    alert(`You now have ${updatedQty} ${item}(s) in ${tote}!`)
                }

                h2.remove()
                input.remove()
                updateItemModal.classList.add('hide')

                window.location.reload()
                listBtns.forEach(btn => btn.disabled = false)
            })

            closeUpdateModalBtn.addEventListener('click', () => {
                h2.remove()
                input.remove()
                updateItemModal.classList.add('hide')
                listBtns.forEach(btn => btn.disabled = false)
            })
        })
    })
}

searchInput.addEventListener("input", (e) => {
    const value = e.target.value.toLowerCase() // whatever the user types into the search bar

    items.forEach(item => {
        const isVisible = item.name.toLowerCase().includes(value)
        item.element.classList.toggle('hide', !isVisible)
    })

    // hide tote section if no items match search parameters
    const kitchenOneHasVisibleItem = kitchenOneList.querySelector("li:not(.hide)") !== null
    const kitchenTwoHasVisibleItem = kitchenTwoList.querySelector("li:not(.hide)") !== null
    const kitchenThreeHasVisibleItem = kitchenThreeList.querySelector("li:not(.hide)") !== null
    const kitchenFourHasVisibleItem = kitchenFourList.querySelector("li:not(.hide)") !== null
    const kitchenFiveHasVisibleItem = kitchenFiveList.querySelector("li:not(.hide)") !== null
    const kitchenSixHasVisibleItem = kitchenSixList.querySelector("li:not(.hide)") !== null
    const kitchenSevenHasVisibleItem = kitchenSevenList.querySelector("li:not(.hide)") !== null
    const miscellaneousOneHasVisibleItem = miscellaneousOneList.querySelector("li:not(.hide)") !== null
    const miscellaneousTwoHasVisibleItem = miscellaneousTwoList.querySelector("li:not(.hide)") !== null

    toteContainerKitchenOne.classList.toggle('hide', !kitchenOneHasVisibleItem)
    toteContainerKitchenTwo.classList.toggle('hide', !kitchenTwoHasVisibleItem)
    toteContainerKitchenThree.classList.toggle('hide', !kitchenThreeHasVisibleItem)
    toteContainerKitchenFour.classList.toggle('hide', !kitchenFourHasVisibleItem)
    toteContainerKitchenFive.classList.toggle('hide', !kitchenFiveHasVisibleItem)
    toteContainerKitchenSix.classList.toggle('hide', !kitchenSixHasVisibleItem)
    toteContainerKitchenSeven.classList.toggle('hide', !kitchenSevenHasVisibleItem)
    toteContainerMiscellaneousOne.classList.toggle('hide', !miscellaneousOneHasVisibleItem)
    toteContainerMiscellaneousTwo.classList.toggle('hide', !miscellaneousTwoHasVisibleItem)

    // toggle "no items match that description" 
    const mainHasVisibleDiv = main.querySelector("div:not(.hide)") !== null
    footer.classList.toggle('hide', mainHasVisibleDiv)
})

// open add modal
addItemBtn.addEventListener('click', () => {
    addItemModal.classList.remove('hide')
    listBtns = document.querySelectorAll('.list-btn')

    listBtns.forEach(btn => btn.disabled = true)
})

// close add modal
closeModalBtn.addEventListener('click', () => {
    addItemModal.classList.add('hide')
    addItemForm.reset()

    // reset number in quantity
    listBtns.forEach(btn => btn.disabled = false)
})

// add item from modal
addItemForm.addEventListener('submit', async (e) => {
    e.preventDefault()

    const item = document.getElementById('add-item-name').value.trim()
    const tote = document.getElementById('add-item-tote').value
    const quantity = Number(document.getElementById('current-quantity').textContent)

    const { error } = await supabaseClient
        .from('items')
        .insert({
            item: item,
            tote: tote,
            quantity: quantity
        })

    if (error) {
        console.error('Error adding item, here is the error: \n', error)
        alert('Could not add item, backend is fu¢ked up!')
        return
    }

    console.log('Item successfully added foo!')

    if (quantity === 1 || item.endsWith("s")) {
        alert(`${quantity} ${item} successfully added to ${tote}!`)
    } else {
        alert(`${quantity} ${item}s successfully added to ${tote}!`)
    }

    addItemForm.reset()
    addItemModal.classList.add('hide')

    window.location.reload()
})