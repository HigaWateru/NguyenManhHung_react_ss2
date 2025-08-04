const user = {
     name: "Anna", age: 30, location: { city: "Da Nang", country: "Vietnam" }
}
const displayUser = user => {
    const {name, age} = user
    const {city, country} = user.location
    const {email = "unknown", phone = "unknown"} = user.contact || {}
    const {title = "unknown", company = "unknown"} = user.job || {}
    return `${name} is ${age} years old, lives in ${city}, ${country}, works as ${title} at ${company}, and can be contacted with ${email} or ${phone}`
}
console.log(displayUser(user))
