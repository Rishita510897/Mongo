use ('ecommerce');

db.contacts.insertMany([
    {
        "name": "Aaliyah Turner",
        "email": "aaliyah.turner@example.com",
        "phone": "555-0101",
        "address": { "street": "221 Oak St", "city": "Springfield", "state": "IL", "zip": "62704" },
        "preferredContactMethod": "email",
        "newsletterSubscribed": true,
        "createdAt": new Date()
    },
    {
        "name": "Benjamin Clark",
        "email": "ben.clark@example.com",
        "phone": "555-0123",
        "address": { "street": "88 Maple Ave", "city": "Madison", "state": "WI", "zip": "53703" },
        "preferredContactMethod": "phone",
        "newsletterSubscribed": false,
        "createdAt": new Date()
    },
    {
        "name": "Camila Rivera",
        "email": "camila.rivera@example.com",
        "phone": "555-0145",
        "address": { "street": "14 Birch Ln", "city": "Austin", "state": "TX", "zip": "78701" },
        "preferredContactMethod": "email",
        "newsletterSubscribed": true,
        "createdAt": new Date()
    },
    {
        "name": "David Patel",
        "email": "david.patel@example.com",
        "phone": "555-0167",
        "address": { "street": "432 Pine St", "city": "Denver", "state": "CO", "zip": "80203" },
        "preferredContactMethod": "phone",
        "newsletterSubscribed": false,
        "createdAt": new Date()
    },
    {
        "name": "Elena Morgan",
        "email": "elena.morgan@example.com",
        "phone": "555-0189",
        "address": { "street": "307 Cherry Blvd", "city": "Portland", "state": "OR", "zip": "97205" },
        "preferredContactMethod": "email",
        "newsletterSubscribed": true,
        "createdAt": new Date()
    },
    {
        "name":"MS Dhoni",
        "email":"ms.dhoni@example.com",
        "phone":"555-0191",
        "address":{"street":"405 verlnn","city":"Noida","state":"VR","zip":"87960"},
        "preferredContactMethod":"email",
        "newsletterSubscribed":false,
        "createdAt":new Date()
    }
]);