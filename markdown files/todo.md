## Search 
- add x on right side for a quick delete of text
- Add regex for...
    - "metal/silicone tongs" -> metal tongs | silicone tongs
    - & -> and
    - and -> &
    - digit to spelling of number
    - spelling of number to digit
- add a count for current items available while searching

## Random
- how do web developers test everything with different web browsers before pushing?
- add arrow buttons to jump from tote to tote... do I need this?
    - only on screen when user is not searching
- Do I need a log out button if I create all of the accounts? Sure, why not
- Add QR code to access site
- Add toast
    - adding item
    - removing item
    - updating item
    - error for CRUD
- remove item from UI when total is turned to 0
- sort the tote items alphabetically
- add loading spinner when submitting add an item or updating an item because it does take time
- grey out less than arrow for quantity when value is zero
- if user holds down less than/greater than button for quantity it should keep adding

## Bugs
- Too many words in title will push number down and out of the row, and will affect the next line's quantity. You can still tell what it is, but it looks bad. However, if the word gets pushed down so the title takes up two lines then the number looks good (wtf)
- Styling/CSS
    - the plus sign is not center when in mobile on brave, what could cause this?
    - need to make styling dynamic in JS to prevent border-radius issues -> look at last list item in a div section
    - the login looks smooshed when the screen is small (so close!)
- in adding an item you can submit zero, fix it because you should not be able to do that
- last updated is not working when adding an item
- you can keep clicking outside the modal box and it will keep adding to current modal

## Add and subtract quantity
- make list items clickable (update)
    - edit quantity. If zero then the item should not appear anymore (the app does not delete items)
- add a way to show each item in console when clicked - done
- popup a modal asking to add to list (create)
    - user writes name
    - dropdown for which tote
    - cancel / save btn

## Down the road
- user can add tote
- add images to items
- search by image?
- do I really need the skeleton? No, but would be cool to practice.