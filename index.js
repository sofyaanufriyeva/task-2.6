async function loadResources() {
    const response = await fetch('./resources.json')
    return await response.json()
}

function normalizeQuery(word) {
    return word.trim().toLowerCase()
}

function searchResources(resources, word) {
    const normalizedWord = normalizeQuery(word)

    if (normalizedWord === '') {
        return resources
    }

    return resources.filter(item => {
        return normalizeQuery(item.title).includes(normalizedWord)
    })
}

loadResources().then(resources => {
    const react = searchResources(resources, ' react ')
    const css = searchResources(resources, 'CSS')
    const unknown = searchResources(resources, 'python')
    const empty = searchResources(resources, '   ')

    console.log(' react ', react.length, react)
    console.log('CSS', css.length, css)
    console.log('python', unknown.length, unknown)
    console.log('пустой запрос', empty.length)
    console.log('Исходные названия: ', resources.map(item => item.title))
})