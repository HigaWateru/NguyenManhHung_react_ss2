class Contact {
    constructor(name, phone, email){
        this.name = name
        this.phone = phone
        this.email = email
    }
}
let phoneBooks = []
const addContact = (name, phone, email) => {
    const contact = new Contact(name, phone, email)
    phoneBooks.push(contact)
}
const displayContacts = () => {
    phoneBooks.forEach(contact => {
        console.log(`Name: ${contact.name}, Phone: ${contact.phone}, Email: ${contact.email}`)
    })
}
addContact("Nguyễn Văn A", "0123456789", "nguyenvana@example.com")
addContact("Trần Thị B", "0987654321", "tranthib@example.com")
displayContacts()