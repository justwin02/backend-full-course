// The address of this server connected to the network is: 
// URL -> http://localhost:8383
const express = require('express')
const app = express()
const PORT = 8383

let data = ['justin']

// Middleware
app.use(express.json())

// HTTPS VERBS && ROUTES


// Type 1 - Website endpoints (these endpoints are for sending back html and typically come 
// when a user enters a url in a browser)

app.get('/', (req, res) => {
    res.send(`
        <body
        style="background:pink;
        color:blue;">
        <h1>DATA<h1>
            <p>${JSON.stringify(data)}<p>
            <a href="/dashboard">Dashboard</a>
            <a href="/api/data">Data</a>
        <body>
        `)
})

app.get('/dashboard', (req, res) => {
    res.send(`
        <body
        style="background:pink;
        color:blue;">
        <h1>dashboard<h1>
            <a href="/">home</a>
        <body>
        `)
})

// Type 2 - API endpoints (non visual)

// CRUD-method - create-post read-get update-put delete-delete

app.get('/api/data', (req, res) => {
    console.log('This one was for data');
    res.status(599).send(`<body style="background:pink; color:blue;">
            <h1>Datadata</h1>
            <p>The data is: ${data}</p> 
            <a href="/">home</a>
        </body>
        `)
})

app.post('/api/data', (req, res) => {
    // someone wants to create a user (sign up button)

    // the user clicks the sign up button after entering credientials, and their browser is
    // wired up to send out a network request to the server to handle that action
    const newEntry = req.body
    console.log(newEntry)
    data.push(newEntry.name)
    res.sendStatus(201)
})

app.delete('/api/data', (req, res) => {
    data.pop()
    console.log('we deleted the element at the end of the array');
    res.sendStatus(203)
})

app.listen(PORT, () => {console.log(`Server is now running on: ${PORT}`)})