const fict_book=document.getElementsByClassName('fictionbook')[0]
const class_book=fict_book.getElementsByClassName('book')
const fict_book_arr=Array.from(class_book)
console.log(fict_book_arr)
const fict_book_txt=fict_book_arr.map((el)=>el.innerHTML)
console.log(fict_book_txt)