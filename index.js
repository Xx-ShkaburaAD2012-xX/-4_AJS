import https from 'node:https'

function request(url, callback) {
    https.get(url, res => {
        let data = ''
        res.on('data', chunk => data += chunk)
        res.on('end', () => {
            callback(null, JSON.parse(data))
        })
    }).on('error', err => {
        callback(err, null)
    })
}


function getPostsWithCallback(callback) {
    request('https://jsonplaceholder.typicode.com/posts', (err, posts) => {
        if (err) return callback(err)

        const sorted = posts.sort((a, b) => b.title.length - a.title.length)
        callback(null, sorted)
    })
}


function getCommentsWithCallback(callback) {
    request('https://jsonplaceholder.typicode.com/comments', (err, comments) => {
        if (err) return callback(err)

        const sorted = comments.sort((a, b) => a.name.localeCompare(b.name))
        callback(null, sorted)
    })
}


function getUsersWithPromise() {
    return fetch('https://jsonplaceholder.typicode.com/users')
        .then(res => res.json())
        .then(users => {
            return users.map(u => ({
                id: u.id,
                name: u.name,
                username: u.username,
                email: u.email,
                phone: u.phone
            }))
        })
}


function getTodosWithPromise() {
    return fetch('https://jsonplaceholder.typicode.com/todos')
        .then(res => res.json())
        .then(todos => {
            return todos.filter(todo => !todo.completed)
        })
}


async function getPostsAsync() {
    const res = await fetch('https://jsonplaceholder.typicode.com/posts')
    const posts = await res.json()
    return posts.sort((a, b) => b.title.length - a.title.length)
}


async function getCommentsAsync() {
    const res = await fetch('https://jsonplaceholder.typicode.com/comments')
    const comments = await res.json()
    return comments.sort((a, b) => a.name.localeCompare(b.name))
}


async function getUsersAsync() {
    const res = await fetch('https://jsonplaceholder.typicode.com/users')
    const users = await res.json()
    return users.map(u => ({
        id: u.id,
        name: u.name,
        username: u.username,
        email: u.email,
        phone: u.phone
    }))
}


async function getTodosAsync() {
    const res = await fetch('https://jsonplaceholder.typicode.com/todos')
    const todos = await res.json()
    return todos.filter(todo => !todo.completed)
}


getPostsWithCallback((err, data) => {
    console.log('Посты через кульбэк:', data[0])
})

getCommentsWithCallback((err, data) => {
    console.log('Комменты через кульбэк:', data[0])
})

getUsersWithPromise().then(data => {
    console.log('Юзеры через нормис:', data[0])
})

getTodosWithPromise().then(data => {
    console.log('Задачи через нормис:', data[0])
})

async function asyncTests() {
    const posts = await getPostsAsync()
    console.log('Посты async:', posts[0])

    const comments = await getCommentsAsync()
    console.log('Комменты async:', comments[0])

    const users = await getUsersAsync()
    console.log('Юзеры async:', users[0])

    const todos = await getTodosAsync()
    console.log('Задачи async:', todos[0])
}

asyncTests()
